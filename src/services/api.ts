import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { useAuthStore } from '@/stores/authStore';
import type { ApiError, Tokens } from '@/types/api.types';

const baseURL: string = import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api';

const api = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 60_000, // безкоштовний сервер на Render «прокидається» до хвилини
});

// Interceptor запиту: додає токен доступу зі сховища Zustand
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Оновлення токена доступу (живе 15 хвилин). Один спільний запит на всі паралельні 401:
// сервер відкликає використаний refresh-токен, тому повторне його пред'явлення завершило б усі сесії.
let refreshing: Promise<string | null> | null = null;

function refreshAccessToken(): Promise<string | null> {
  const { refreshToken, setTokens } = useAuthStore.getState();
  if (!refreshToken) return Promise.resolve(null);

  refreshing ??= axios
    .post<{ tokens: Tokens }>(`${baseURL}/auth/refresh`, { refreshToken })
    .then(({ data }) => {
      setTokens(data.tokens);
      return data.tokens.accessToken;
    })
    .catch(() => null)
    .finally(() => {
      refreshing = null;
    });
  return refreshing;
}

type RetryConfig = InternalAxiosRequestConfig & { _retry?: boolean };

// Interceptor відповіді: при 401 пробує оновити токен і повторити запит, інакше завершує сесію.
// ProtectedRoute побачить порожній токен і сам перенаправить на /login.
api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const original = error.config as RetryConfig | undefined;
    const isAuthCall = original?.url?.startsWith('/auth/');

    if (error.response?.status === 401 && original && !original._retry && !isAuthCall) {
      original._retry = true;
      const token = await refreshAccessToken();
      if (token) {
        original.headers.Authorization = `Bearer ${token}`;
        return api(original);
      }
      useAuthStore.getState().logout();
    }
    return Promise.reject(error);
  }
);

/** Текст помилки для користувача: повідомлення сервера або загальне. */
export function getErrorMessage(error: unknown, fallback = 'Сталася невідома помилка.'): string {
  if (axios.isAxiosError<ApiError>(error)) {
    const data = error.response?.data;
    if (data?.details?.length) return data.details.join('; ');
    if (data?.error) return data.error;
    if (error.code === 'ECONNABORTED') return 'Сервер не відповів вчасно. Спробуйте ще раз.';
    if (!error.response) return 'Не вдалося з’єднатися з сервером.';
  }
  return fallback;
}

export default api;
