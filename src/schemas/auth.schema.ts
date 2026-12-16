import { z } from 'zod';

// Обмеження збігаються з перевірками на сервері (лабораторна робота 2)
export const loginSchema = z.object({
  email: z.email({ error: 'Невірний формат email' }),
  password: z.string().min(1, { error: 'Введіть пароль' }),
});

export const registerSchema = z
  .object({
    username: z
      .string()
      .trim()
      .min(3, { error: "Ім'я користувача має містити мінімум 3 символи" })
      .max(50, { error: "Ім'я користувача має містити максимум 50 символів" }),
    email: z.email({ error: 'Невірний формат email' }),
    password: z
      .string()
      .min(8, { error: 'Пароль має містити мінімум 8 символів' })
      .max(100, { error: 'Пароль має містити максимум 100 символів' }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: 'Паролі не збігаються',
    path: ['confirmPassword'],
  });

export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
