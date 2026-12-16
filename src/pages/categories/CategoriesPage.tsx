import { useState } from 'react';
import { Link } from 'react-router';
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import Button from '@/components/common/Button';
import Card from '@/components/common/Card';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import ErrorMessage from '@/components/common/ErrorMessage';
import Input from '@/components/common/Input';
import Pagination from '@/components/common/Pagination';
import { GridSkeleton } from '@/components/common/Skeleton';
import Grid from '@/components/data/Grid';
import PageHeader from '@/components/PageHeader';
import { useDebounce } from '@/hooks/useDebounce';
import { getErrorMessage } from '@/services/api';
import { categoriesService } from '@/services/categories.service';
import { isStaff, useAuthStore } from '@/stores/authStore';
import type { Category } from '@/types/api.types';

const PAGE_SIZE = 9; // сітка 3×3

export default function CategoriesPage() {
  const user = useAuthStore((state) => state.user)!;
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [toDelete, setToDelete] = useState<Category | null>(null);
  const debouncedSearch = useDebounce(search.trim());
  const queryClient = useQueryClient();

  // Створення й редагування дозволені ADMIN і MODERATOR, видалення — лише ADMIN (як на сервері)
  const canManage = isStaff(user);
  const canDelete = user.role === 'ADMIN';

  const params = { page, limit: PAGE_SIZE, search: debouncedSearch || undefined };
  const { data, isPending, isError, error, isFetching, refetch } = useQuery({
    queryKey: ['categories', params],
    queryFn: () => categoriesService.getAll(params),
    placeholderData: keepPreviousData,
  });

  const deleteCategory = useMutation({
    mutationFn: categoriesService.remove,
    onSuccess: async () => {
      toast.success('Категорію видалено');
      setToDelete(null);
      // Статті цієї категорії стають «без категорії», тому оновлюємо і їх
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['categories'] }),
        queryClient.invalidateQueries({ queryKey: ['posts'] }),
      ]);
    },
    onError: (err) => toast.error(getErrorMessage(err, 'Не вдалося видалити категорію')),
  });

  return (
    <div>
      <PageHeader
        title="Категорії"
        actions={
          canManage && (
            <Link
              to="/categories/create"
              className="rounded-lg bg-primary-600 px-4 py-2 font-medium text-white hover:bg-primary-700"
            >
              + Нова категорія
            </Link>
          )
        }
      />

      {!canManage && (
        <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
          Керувати категоріями можуть модератори та адміністратори.
        </p>
      )}

      <Input
        type="search"
        aria-label="Пошук категорій"
        placeholder="Пошук за назвою..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
        className="mb-4"
      />

      {isPending && <GridSkeleton />}
      {isError && <ErrorMessage message={getErrorMessage(error)} onRetry={() => refetch()} />}

      {data && (
        <div className={isFetching ? 'opacity-60 transition-opacity' : ''}>
          <Grid
            items={data.data}
            getKey={(c) => c.id}
            emptyText={debouncedSearch ? 'Нічого не знайдено.' : 'Категорій поки немає.'}
            renderItem={(c) => (
              <Card className="flex h-full flex-col gap-2">
                <h2 className="text-lg font-semibold">{c.name}</h2>
                <p className="flex-grow text-sm text-gray-600 dark:text-gray-400">
                  {c.description || 'Без опису'}
                </p>
                {canManage && (
                  <div className="flex gap-2 pt-2">
                    <Link
                      to={`/categories/${c.id}/edit`}
                      className="rounded-lg bg-gray-200 px-3 py-1.5 text-sm font-medium hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600"
                    >
                      Редагувати
                    </Link>
                    {canDelete && (
                      <Button size="sm" variant="danger" onClick={() => setToDelete(c)}>
                        Видалити
                      </Button>
                    )}
                  </div>
                )}
              </Card>
            )}
          />
          <Pagination meta={data.meta} onPageChange={setPage} disabled={isFetching} />
        </div>
      )}

      <ConfirmDialog
        open={toDelete !== null}
        title="Видалити категорію?"
        message={`Категорію «${toDelete?.name ?? ''}» буде видалено, а її статті залишаться без категорії.`}
        isLoading={deleteCategory.isPending}
        onConfirm={() => toDelete && deleteCategory.mutate(toDelete.id)}
        onCancel={() => setToDelete(null)}
      />
    </div>
  );
}
