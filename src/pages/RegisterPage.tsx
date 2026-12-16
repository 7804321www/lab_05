import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, Navigate, useNavigate } from 'react-router';
import toast from 'react-hot-toast';
import { registerSchema, type RegisterFormData } from '@/schemas/auth.schema';
import { useAuthStore } from '@/stores/authStore';
import { authService } from '@/services/auth.service';
import { getErrorMessage } from '@/services/api';
import Button from '@/components/common/Button';
import Input from '@/components/common/Input';
import FormField from '@/components/common/FormField';
import AuthCard from '@/components/layout/AuthCard';

export default function RegisterPage() {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const isAuthenticated = useAuthStore((state) => state.accessToken !== null);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({ resolver: zodResolver(registerSchema) });

  if (isAuthenticated && !isSubmitting) return <Navigate to="/dashboard" replace />;

  const onSubmit = async ({ username, email, password }: RegisterFormData) => {
    try {
      // confirmPassword на сервер не надсилаємо; сервер одразу видає токени — входимо без повторного логіну
      const res = await authService.register({ username, email, password });
      login(res.user, res.tokens);
      toast.success('Обліковий запис створено');
      navigate('/dashboard', { replace: true });
    } catch (error) {
      setError('root', { message: getErrorMessage(error, 'Помилка реєстрації') });
    }
  };

  return (
    <AuthCard title="Реєстрація">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <FormField label="Ім'я користувача" error={errors.username?.message}>
          <Input autoComplete="username" {...register('username')} />
        </FormField>
        <FormField label="Email" error={errors.email?.message}>
          <Input type="email" autoComplete="email" {...register('email')} />
        </FormField>
        <FormField label="Пароль" hint="Щонайменше 8 символів" error={errors.password?.message}>
          <Input type="password" autoComplete="new-password" {...register('password')} />
        </FormField>
        <FormField label="Підтвердження пароля" error={errors.confirmPassword?.message}>
          <Input type="password" autoComplete="new-password" {...register('confirmPassword')} />
        </FormField>

        {errors.root && (
          <p role="alert" className="text-sm text-red-600 dark:text-red-400">
            {errors.root.message}
          </p>
        )}

        <Button type="submit" className="w-full" isLoading={isSubmitting}>
          Зареєструватися
        </Button>
      </form>

      <p className="mt-4 text-center text-sm">
        Вже є акаунт?{' '}
        <Link to="/login" className="text-primary-600 hover:underline">
          Увійти
        </Link>
      </p>
    </AuthCard>
  );
}
