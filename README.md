# Блог-платформа — клієнтська частина (лабораторна робота №5)

## Опис проєкту

Клієнтська частина блог-платформи на React і TypeScript для REST API з лабораторних робіт 1–3 ([7804321www/lab_03](https://github.com/7804321www/lab_03)). Продовжує проєкт лабораторної роботи 4 ([7804321www/lab_04](https://github.com/7804321www/lab_04)): додано реєстрацію та вхід, захищені маршрути, панель керування, CRUD-інтерфейси для статей і категорій, валідацію форм, пагінацію та пошук.

Виконано рівні 1 і 2 завдання.

## Функціональність

- ✅ Реєстрація, вхід і вихід (JWT); після реєстрації вхід виконується одразу
- ✅ Автоматичне оновлення токена доступу через `/auth/refresh` (токен живе 15 хвилин)
- ✅ Захищені маршрути (Protected Routes) з поверненням на потрібну сторінку після входу та перевіркою ролей
- ✅ Панель керування: статистика, розділи, останні статті користувача
- ✅ Статті: список (таблиця), створення, редагування, видалення з підтвердженням
- ✅ Категорії: список (сітка карток), створення й редагування (ADMIN, MODERATOR), видалення (ADMIN)
- ✅ Валідація форм (React Hook Form + Zod 4) і показ помилок сервера
- ✅ Клієнтський стан (Zustand) і дані сервера (TanStack Query) з інвалідацією кешу після змін
- ✅ Пагінація, пошук із затримкою (debounce), фільтр «Мої / Усі доступні»
- ✅ Індикатори завантаження (скелети), повідомлення про помилки з повтором, сповіщення (toast)
- ✅ Адаптивний макет, світла й темна тема

## Технології

- React 19 + TypeScript
- Vite
- Tailwind CSS 4
- React Router 8
- Axios
- React Hook Form + Zod 4
- Zustand
- TanStack Query
- React Hot Toast

## API-ендпоїнти

| Метод і шлях | Призначення | Доступ |
|--------------|-------------|--------|
| `POST /api/auth/register` | Реєстрація, повертає користувача й токени | усі |
| `POST /api/auth/login` | Вхід | усі |
| `POST /api/auth/refresh` | Нова пара токенів за refresh-токеном | усі |
| `POST /api/auth/logout` | Відкликання refresh-токена | усі |
| `GET /api/posts` | Список статей: `page`, `limit`, `search`, `authorId`, `published` | усі (чернетки — лише автору й модераторам) |
| `GET /api/posts/:id` | Одна стаття | усі |
| `POST /api/posts` | Створення статті | користувач |
| `PUT /api/posts/:id` | Редагування | автор, MODERATOR, ADMIN |
| `DELETE /api/posts/:id` | Видалення | автор, ADMIN |
| `GET /api/categories` | Список категорій: `page`, `limit`, `search` | усі |
| `GET /api/categories/:id` | Одна категорія | усі |
| `POST /api/categories`, `PUT /api/categories/:id` | Створення, редагування | MODERATOR, ADMIN |
| `DELETE /api/categories/:id` | Видалення | ADMIN |

Списки повертаються у форматі `{ data: T[], meta: { page, limit, total, totalPages, hasMore } }`.

## Встановлення та запуск

### Вимоги

- Node.js 24 LTS (працює й на Node.js 22)
- серверна частина з лабораторної роботи 3: локально на `localhost:3000` або розгорнута на Render

### Інструкції

```bash
# Клонування репозиторію
git clone https://github.com/7804321www/lab_05.git
cd lab_05

# Встановлення залежностей
npm install

# Налаштування .env
cp .env.example .env          # у PowerShell: Copy-Item .env.example .env
# VITE_API_URL=http://localhost:3000/api
# або VITE_API_URL=https://lab-03-blog-api-stukan.onrender.com/api

# Запуск у режимі розробки (http://localhost:5173)
npm run dev
```

| Команда | Дія |
|---------|-----|
| `npm run build` | Перевірка типів і збирання у `dist/` |
| `npm run preview` | Перегляд зібраної версії |
| `npm run lint` | Перевірка коду ESLint |
| `npm run format` | Форматування коду Prettier |

Серверна частина дозволяє запити (CORS) з `http://localhost:5173`. Безкоштовний сервер Render після простою «прокидається» до хвилини.

## Структура проєкту

```
src/
├── components/
│   ├── common/        # Button, Input, Textarea, Select, FormField, Card, Badge,
│   │                  # Skeleton, ErrorMessage, Pagination, ConfirmDialog, Loading
│   ├── data/          # Table, Grid, List — повторно використовувані відображення даних
│   ├── forms/         # PostForm, CategoryForm — спільні форми створення й редагування
│   ├── layout/        # Header, Footer, Layout, AuthCard
│   ├── posts/         # PostCard
│   ├── PageHeader.tsx
│   ├── ProtectedRoute.tsx
│   └── ErrorBoundary.tsx
├── pages/             # Home, About, Login, Register, Dashboard, NotFound
│   ├── posts/         # PostsListPage, PostCreatePage, PostEditPage
│   └── categories/    # CategoriesPage, CategoryCreatePage, CategoryEditPage
├── services/          # api.ts (Axios, перехоплювачі, оновлення токена), *.service.ts
├── stores/            # authStore.ts — сесія користувача (Zustand + persist)
├── schemas/           # схеми Zod: auth, post, category
├── types/             # типи відповідей API
├── hooks/             # useTheme, useDebounce
├── utils/             # форматування дат і тексту
└── constants/         # назва, автор, пункти меню, розмір сторінки
```

## Основні рішення

- **Сесія** зберігається лише в Zustand (`persist`, ключ `auth-storage`). Токен доступу в `localStorage` — свідомо простий навчальний варіант: він доступний JavaScript на сторінці, тому важливі відсутність XSS і короткий термін дії токена.
- **Оновлення токена.** Коли сервер повертає 401, перехоплювач Axios один раз викликає `/auth/refresh` і повторює запит. Паралельні запити чекають на один спільний виклик, бо сервер відкликає використаний refresh-токен. Якщо оновити не вдалося, сесія завершується, а `ProtectedRoute` переводить на `/login`.
- **Дані сервера** кешує TanStack Query за ключами `['posts', параметри]`, `['post', id]`, `['categories', параметри]`. Після створення, зміни чи видалення відповідні ключі позначаються застарілими (`invalidateQueries`), і списки перезавантажуються.
- **Права в інтерфейсі** (кнопки редагування, видалення, сторінки категорій) дублюють перевірки сервера лише для зручності: остаточно доступ перевіряє API.
- **Форми.** Одна схема Zod задає правила й типи. Для полів, які змінюються під час перевірки (категорія з `<select>`, теги через кому), використано окремі вхідний і вихідний типи (`z.input` / `z.output`).

## Скріншоти

| Вхід | Панель керування |
|------|------------------|
| ![Вхід](docs/screenshots/login.png) | ![Панель](docs/screenshots/dashboard.png) |

| Список статей | Форма статті |
|---------------|--------------|
| ![Статті](docs/screenshots/posts.png) | ![Форма](docs/screenshots/post-form.png) |

## Використання

### Тестові облікові записи

Облікові записи з `prisma/seed.js` серверної частини:

| Роль | Email | Пароль |
|------|-------|--------|
| ADMIN | `admin@blog.local` | `admin12345` |
| MODERATOR | `moder@blog.local` | `moder12345` |
| USER | `user@blog.local` | `user12345` |

## Автор

Стукан Владислав, група ІПЗ-42 — [GitHub](https://github.com/7804321www)
