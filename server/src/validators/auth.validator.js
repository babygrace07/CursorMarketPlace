import { z } from 'zod';

export const registerSchema = z.object({
  fullName: z.string().trim().min(2, 'Le nom complet est requis.'),
  email: z.string().trim().email('Email invalide.'),
  phone: z.string().trim().min(8, 'Le telephone est requis.'),
  password: z.string().min(6, 'Le mot de passe doit contenir au moins 6 caracteres.'),
});

export const loginSchema = z.object({
  email: z.string().trim().email('Email invalide.'),
  password: z.string().min(1, 'Le mot de passe est requis.'),
});
