import mongoose from 'mongoose';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import AppError from '../utils/AppError.js';
import asyncHandler from '../utils/asyncHandler.js';
import { createOrderSchema, updateOrderStatusSchema } from '../validators/order.validator.js';

const SHIPPING_BY_ZONE = {
  douala: 1500,
  yaounde: 2000,
  autres: 3000,
};

const createMobileMoneyReference = () => `MOMO-${Math.random().toString(36).slice(2, 10).toUpperCase()}`;

const buildOrderItems = async (items) => {
  const productIds = items.map((item) => item.productId);
  const products = await Product.find({ _id: { $in: productIds } });

  if (products.length !== productIds.length) {
    throw new AppError('Un ou plusieurs produits sont introuvables.', 400);
  }

  const productMap = new Map(products.map((product) => [product.id, product]));
  const orderItems = [];
  let subtotalFCFA = 0;

  for (const item of items) {
    const product = productMap.get(item.productId);
    if (!product) {
      throw new AppError('Produit invalide dans le panier.', 400);
    }

    if (product.stock < item.quantity) {
      throw new AppError(`Stock insuffisant pour "${product.name}".`, 400);
    }

    const lineTotalFCFA = product.prixFCFA * item.quantity;
    subtotalFCFA += lineTotalFCFA;
    orderItems.push({
      product: product.id,
      name: product.name,
      imageUrl: product.imageUrl,
      unitPriceFCFA: product.prixFCFA,
      quantity: item.quantity,
      lineTotalFCFA,
    });
  }

  return { orderItems, products, subtotalFCFA };
};

export const createOrder = asyncHandler(async (req, res) => {
  const payload = createOrderSchema.parse(req.body);
  const { orderItems, products, subtotalFCFA } = await buildOrderItems(payload.items);
  const deliveryFeeFCFA = SHIPPING_BY_ZONE[payload.deliveryZone];
  const totalFCFA = subtotalFCFA + deliveryFeeFCFA;

  const order = await Order.create({
    user: req.user._id,
    items: orderItems,
    customer: payload.customer,
    deliveryZone: payload.deliveryZone,
    paymentMethod: payload.paymentMethod,
    mobileMoneyReference:
      payload.paymentMethod === 'mobile_money' ? createMobileMoneyReference() : '',
    subtotalFCFA,
    deliveryFeeFCFA,
    totalFCFA,
  });

  await Promise.all(
    products.map((product) => {
      const orderedItem = orderItems.find((item) => item.product.toString() === product.id);
      product.stock -= orderedItem.quantity;
      return product.save();
    }),
  );

  res.status(201).json({
    success: true,
    message: 'Commande creee avec succes.',
    data: order,
  });
});

export const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ success: true, data: orders });
});

export const getOrderById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError('Identifiant de commande invalide.', 400);
  }

  const order = await Order.findById(id).populate('items.product', 'name imageUrl');
  if (!order) {
    throw new AppError('Commande introuvable.', 404);
  }

  if (
    req.user.role !== 'admin' &&
    order.user &&
    order.user.toString() !== req.user._id.toString()
  ) {
    throw new AppError('Acces refuse a cette commande.', 403);
  }

  res.json({ success: true, data: order });
});

export const adminGetOrders = asyncHandler(async (_req, res) => {
  const orders = await Order.find()
    .sort({ createdAt: -1 })
    .populate('user', 'fullName email')
    .populate('items.product', 'name');

  res.json({ success: true, data: orders });
});

export const adminUpdateOrderStatus = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError('Identifiant de commande invalide.', 400);
  }

  const payload = updateOrderStatusSchema.parse(req.body);
  const order = await Order.findByIdAndUpdate(
    id,
    { status: payload.status },
    { new: true, runValidators: true },
  );

  if (!order) {
    throw new AppError('Commande introuvable.', 404);
  }

  res.json({
    success: true,
    message: 'Statut de commande mis a jour.',
    data: order,
  });
});
