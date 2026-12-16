import { useNavigate, useParams } from 'react-router';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import ErrorMessage from '@/components/common/ErrorMessage';
import Skeleton from '@/components/common/Skeleton';
import CategoryForm from '@/components/forms/CategoryForm';
import PageHeader from '@/components/PageHeader';
import { getErrorMessage } from '@/services/api';
import { categoriesService } from '@/services/categories.service';
import type { CategoryFormData } from '@/schemas/category.schema';

export default function CategoryEditPage() {
  const id = Number(useParams().id);
  const validId = Number.isInteger(id) && id > 0;
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const category = useQuery({
    queryKey: ['category', id],
    queryFn: () => categoriesService.getById(id),
    enabled: validId,
  });

  const updateCategory = useMutation({
    mutationFn: (data: CategoryFormData) => categoriesService.update(id, data),
    onSuccess: async (updated) => {
      queryClient.setQueryData(['category', id], updated);
      // Назва категорії показується і в статтях
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['categories'] }),
        queryClient.invalidateQueries({ queryKey: ['posts'] }),
      ]);
      toast.success('Зміни збережено');
      navigate('/categories');
    },
    onError: (error) => toast.error(getErrorMessage(error, 'Помилка збереження')),
  });

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader
        title="Редагування категорії"
        back={{ to: '/categories', label: 'До категорій' }}
      />

      {!validId && <ErrorMessage message="Некоректна адреса категорії." />}
      {validId && category.isPending && <Skeleton className="h-64" />}
      {category.isError && (
        <ErrorMessage message={getErrorMessage(category.error, 'Категорію не знайдено')} />
      )}
      {category.data && (
        <CategoryForm
          key={category.data.id}
          defaultValues={{ name: category.data.name, description: category.data.description ?? '' }}
          submitLabel="Зберегти зміни"
          isSubmitting={updateCategory.isPending}
          onSubmit={(data) => updateCategory.mutate(data)}
          onCancel={() => navigate('/categories')}
        />
      )}
    </div>
  );
}
