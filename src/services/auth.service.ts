import api from './api';
import type { AuthResponse } from '@/types/api.types';

export const authService = {
  login: async (payload: { email: string; password: string }) => {
    const { data } = await api.post<AuthResponse>('/auth/login', payload);
    return data;
  },

  register: async (payload: { username: string; email: string; password: string }) => {
    const { data } = await api.post<AuthResponse>('/auth/register', payload);
    return data;
  },

  /** Відкликає refresh-токен на сервері; помилку ігноруємо — локальна сесія все одно завершується. */
  logout: async (refreshToken: string | null) => {
    if (!refreshToken) return;
    await api.post('/auth/logout', { refreshToken }).catch(() => undefined);
  },
};
