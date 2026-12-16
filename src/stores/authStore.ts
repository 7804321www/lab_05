import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Role, Tokens, User } from '@/types/api.types';

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  login: (user: User, tokens: Tokens) => void;
  setTokens: (tokens: Tokens) => void;
  logout: () => void;
}

// Єдине джерело правди про сесію: persist сам зберігає стан у localStorage (ключ auth-storage)
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      login: (user, tokens) => set({ user, ...tokens }),
      setTokens: (tokens) => set(tokens),
      logout: () => set({ user: null, accessToken: null, refreshToken: null }),
    }),
    { name: 'auth-storage' }
  )
);

/** Ролі, яким сервер дозволяє керувати чужим контентом і категоріями. */
export const STAFF_ROLES: Role[] = ['ADMIN', 'MODERATOR'];

export const isStaff = (user: User | null) => !!user && STAFF_ROLES.includes(user.role);
