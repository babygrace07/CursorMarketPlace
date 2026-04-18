import { z } from 'zod';

export const createProductSchema = z.object({
  name: z.string().trim().min(2, 'Le nom est obligatoire.'),
  description: z.string().trim().min(10, 'La description est trop courte.'),
  prixFCFA: z
    .number({ invalid_type_error: 'Le prix doit etre numerique.' })
    .positive('Le prix doit etre positif.'),
  stock: z
    .number({ invalid_type_error: 'Le stock doit etre numerique.' })
    .int('Le stock doit etre un entier.')
    .nonnegative('Le stock ne peut pas etre negatif.'),
  imageUrl: z.string().url('URL image invalide.'),
  category: z.string().trim().min(2, 'La categorie est obligatoire.'),
});

export const updateProductSchema = createProductSchema.partial().refine(
  (value) => Object.keys(value).length > 0,
  { message: 'Aucune donnee a mettre a jour.' }
);

export const productQuerySchema = z.object({
  category: z.string().trim().optional(),
  search: z.string().trim().optional(),
});
