import { z } from 'zod';

const orderItemSchema = z.object({
  productId: z.string().min(1, 'Produit invalide.'),
  quantity: z.number().int().min(1, 'Quantite invalide.'),
});

export const createOrderSchema = z.object({
  customer: z.object({
    fullName: z.string().trim().min(2, 'Le nom est requis.'),
    phone: z.string().trim().min(8, 'Le telephone est requis.'),
    city: z.string().trim().min(2, 'La ville est requise.'),
    district: z.string().trim().min(2, 'Le quartier est requis.'),
    addressLine: z.string().trim().min(5, "L'adresse est requise."),
  }),
  deliveryZone: z.enum(['douala', 'yaounde', 'autres']),
  paymentMethod: z.enum(['cash_on_delivery', 'mobile_money']),
  mobileMoneyReference: z.string().trim().optional(),
  items: z.array(orderItemSchema).min(1, 'Le panier est vide.'),
});

export const updateOrderStatusSchema = z.object({
  status: z.enum(['en_attente', 'confirmee', 'expediee', 'livree', 'annulee']),
});
