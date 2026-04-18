import Product from '../models/Product.js';
import AppError from '../utils/AppError.js';
import asyncHandler from '../utils/asyncHandler.js';
import {
  createProductSchema,
  updateProductSchema,
  productQuerySchema,
} from '../validators/product.validator.js';

export const getProducts = asyncHandler(async (req, res) => {
  const query = productQuerySchema.parse(req.query);
  const filter = {};

  if (query.category) {
    filter.category = query.category.toLowerCase();
  }

  if (query.search) {
    filter.$text = { $search: query.search };
  }

  const products = await Product.find(filter).sort({ createdAt: -1 });
  res.json({ data: products });
});

export const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    throw new AppError('Produit introuvable.', 404);
  }

  res.json({ data: product });
});

export const createProduct = asyncHandler(async (req, res) => {
  const payload = createProductSchema.parse(req.body);
  const product = await Product.create(payload);

  res.status(201).json({
    message: 'Produit cree avec succes.',
    data: product,
  });
});

export const updateProduct = asyncHandler(async (req, res) => {
  const payload = updateProductSchema.parse(req.body);
  const product = await Product.findByIdAndUpdate(req.params.id, payload, {
    new: true,
    runValidators: true,
  });

  if (!product) {
    throw new AppError('Produit introuvable.', 404);
  }

  res.json({
    message: 'Produit mis a jour avec succes.',
    data: product,
  });
});

export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) {
    throw new AppError('Produit introuvable.', 404);
  }

  res.json({ message: 'Produit supprime avec succes.' });
});
