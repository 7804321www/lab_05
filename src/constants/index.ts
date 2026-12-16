export const APP_NAME: string = import.meta.env.VITE_APP_NAME ?? 'Блог-платформа';

export const AUTHOR = {
  name: 'Стукан Владислав',
  group: 'ІПЗ-42',
  github: 'https://github.com/7804321www',
};

/** Скільки останніх статей показувати на головній сторінці. */
export const LATEST_POSTS_LIMIT = 6;

/** Розмір сторінки у списках панелі керування. */
export const PAGE_SIZE = 10;

export const PUBLIC_LINKS = [
  { to: '/', label: 'Головна' },
  { to: '/about', label: 'Про проєкт' },
] as const;

export const PRIVATE_LINKS = [
  { to: '/dashboard', label: 'Панель' },
  { to: '/posts', label: 'Статті' },
  { to: '/categories', label: 'Категорії' },
] as const;
