import { useNavigate } from 'react-router';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import CategoryForm from '@/components/forms/CategoryForm';
import PageHeader from '@/components/PageHeader';
import { getErrorMessage } from '@/services/api';
import { categoriesService } from '@/services/categories.service';

export default function CategoryCreatePage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const createCategory = useMutation({
    mutationFn: categoriesService.create,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['categories'] });
      toast.success('Категорію створено');
      navigate('/categories');
    },
    // Наприклад, 409 «Запис із таким значенням уже існує» для повторної назви
    onError: (error) => toast.error(getErrorMessage(error, 'Помилка створення')),
  });

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader title="Нова категорія" back={{ to: '/categories', label: 'До категорій' }} />
      <CategoryForm
        submitLabel="Створити"
        isSubmitting={createCategory.isPending}
        onSubmit={(data) => createCategory.mutate(data)}
        onCancel={() => navigate('/categories')}
      />
    </div>
  );
}
