import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
    },
    name: { type: String, required: true, trim: true },
    imageUrl: { type: String, trim: true, default: '' },
    unitPriceFCFA: { type: Number, required: true, min: 0 },
    quantity: { type: Number, required: true, min: 1 },
    lineTotalFCFA: { type: Number, required: true, min: 0 },
  },
  { _id: false },
);

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    items: {
      type: [orderItemSchema],
      required: true,
      validate: {
        validator: (items) => items.length > 0,
        message: 'Une commande doit contenir au moins un article.',
      },
    },
    customer: {
      fullName: { type: String, required: true, trim: true },
      phone: { type: String, required: true, trim: true },
      city: { type: String, required: true, trim: true },
      district: { type: String, required: true, trim: true },
      addressLine: { type: String, required: true, trim: true },
    },
    deliveryZone: {
      type: String,
      enum: ['douala', 'yaounde', 'autres'],
      required: true,
    },
    paymentMethod: {
      type: String,
      enum: ['cash_on_delivery', 'mobile_money'],
      required: true,
    },
    mobileMoneyReference: { type: String, trim: true, default: '' },
    subtotalFCFA: { type: Number, required: true, min: 0 },
    deliveryFeeFCFA: { type: Number, required: true, min: 0 },
    totalFCFA: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      enum: ['en_attente', 'confirmee', 'expediee', 'livree', 'annulee'],
      default: 'en_attente',
    },
  },
  { timestamps: true },
);

orderSchema.index({ user: 1, createdAt: -1 });
orderSchema.index({ status: 1, createdAt: -1 });

const Order = mongoose.model('Order', orderSchema);

export default Order;
