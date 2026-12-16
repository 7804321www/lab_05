import { z } from 'zod';

export const categorySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { error: 'Назва має містити мінімум 2 символи' })
    .max(100, { error: 'Назва має містити максимум 100 символів' }),
  description: z.string().trim().max(500, { error: 'Опис має містити максимум 500 символів' }),
});

export type CategoryFormData = z.infer<typeof categorySchema>;
