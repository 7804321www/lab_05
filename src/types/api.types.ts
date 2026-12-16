// Типи відповідей серверної частини (лабораторні роботи 1–3)

export type Role = 'USER' | 'ADMIN' | 'MODERATOR';

export interface User {
  id: number;
  username: string;
  email: string;
  role: Role;
  lastSeenAt?: string | null;
  createdAt: string;
  updatedAt?: string;
}

/** Автор статті у відповіді API: лише id та ім'я користувача. */
export type Author = Pick<User, 'id' | 'username'>;

export interface Category {
  id: number;
  name: string;
  description: string | null;
}

export interface Tag {
  id: number;
  name: string;
}

export interface Post {
  id: number;
  title: string;
  content: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
  authorId: number;
  categoryId: number | null;
  author: Author;
  category: Category | null;
  tags: Tag[];
  _count: { comments: number; files: number };
}

/** Метадані пагінації (поле meta у відповідях зі списками). */
export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasMore: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

export interface Tokens {
  accessToken: string;
  refreshToken: string;
}

/** Відповідь POST /api/auth/login і /api/auth/register. */
export interface AuthResponse {
  message: string;
  user: User;
  tokens: Tokens;
}

export interface ApiError {
  error: string;
  details?: string[];
}
