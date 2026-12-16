import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router';
import { useAuthStore } from '@/stores/authStore';
import type { Role } from '@/types/api.types';

interface ProtectedRouteProps {
  children: ReactNode;
  /** Якщо задано — сторінка доступна лише цим ролям (інакше повернення на панель). */
  roles?: Role[];
}

export default function ProtectedRoute({ children, roles }: ProtectedRouteProps) {
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.accessToken !== null);
  const location = useLocation();

  if (!isAuthenticated) {
    // state.from дозволяє повернути користувача на потрібну сторінку після входу
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (roles && (!user || !roles.includes(user.role))) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}
