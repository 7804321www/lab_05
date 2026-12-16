import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, Navigate, useLocation, useNavigate } from 'react-router';
import toast from 'react-hot-toast';
import { loginSchema, type LoginFormData } from '@/schemas/auth.schema';
import { useAuthStore } from '@/stores/authStore';
import { authService } from '@/services/auth.service';
import { getErrorMessage } from '@/services/api';
import Button from '@/components/common/Button';
import Input from '@/components/common/Input';
import FormField from '@/components/common/FormField';
import AuthCard from '@/components/layout/AuthCard';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const login = useAuthStore((state) => state.login);
  const isAuthenticated = useAuthStore((state) => state.accessToken !== null);
  // Куди повернути користувача після входу (його зберіг ProtectedRoute)
  const from =
    (location.state as { from?: { pathname: string } } | null)?.from?.pathname ?? '/dashboard';

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({ resolver: zodResolver(loginSchema) });

  if (isAuthenticated && !isSubmitting) return <Navigate to={from} replace />;

  const onSubmit = async (data: LoginFormData) => {
    try {
      const res = await authService.login(data);
      login(res.user, res.tokens);
      toast.success(`Вітаємо, ${res.user.username}!`);
      navigate(from, { replace: true });
    } catch (error) {
      // Помилку сервера (наприклад, «Невірний email або пароль») показуємо над кнопкою
      setError('root', { message: getErrorMessage(error, 'Помилка входу') });
    }
  };

  return (
    <AuthCard title="Вхід">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <FormField label="Email" error={errors.email?.message}>
          <Input
            type="email"
            autoComplete="email"
            placeholder="your@email.com"
            {...register('email')}
          />
        </FormField>
        <FormField label="Пароль" error={errors.password?.message}>
          <Input
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            {...register('password')}
          />
        </FormField>

        {errors.root && (
          <p role="alert" className="text-sm text-red-600 dark:text-red-400">
            {errors.root.message}
          </p>
        )}

        <Button type="submit" className="w-full" isLoading={isSubmitting}>
          Увійти
        </Button>
      </form>

      <p className="mt-4 text-center text-sm">
        Немає акаунта?{' '}
        <Link to="/register" className="text-primary-600 hover:underline">
          Зареєструватися
        </Link>
      </p>
    </AuthCard>
  );
}
