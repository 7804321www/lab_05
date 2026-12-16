import { z } from 'zod';

// Порожнє поле форми — це '', а не undefined: перетворюємо його перед перевіркою
const emptyToUndefined = (v: unknown) => (v === '' || v === null ? undefined : v);

export const postSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, { error: 'Заголовок має містити мінімум 3 символи' })
    .max(200, { error: 'Заголовок має містити максимум 200 символів' }),
  content: z.string().trim().min(1, { error: 'Текст статті не може бути порожнім' }),
  published: z.boolean(),
  // <select> повертає рядок: '' — «без категорії», інакше id категорії
  categoryId: z.preprocess(emptyToUndefined, z.coerce.number().int().positive().optional()),
  // Теги вводяться через кому: «react, typescript» → ['react', 'typescript']
  tags: z
    .string()
    .transform((s) => [
      ...new Set(
        s
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean)
      ),
    ])
    .pipe(
      z
        .array(z.string().max(30, { error: 'Тег має містити максимум 30 символів' }))
        .max(10, { error: 'Не більше 10 тегів' })
    ),
});

// Тип входу форми (рядки з полів) і тип виходу (після перетворень) відрізняються
export type PostFormInput = z.input<typeof postSchema>;
export type PostFormData = z.output<typeof postSchema>;
