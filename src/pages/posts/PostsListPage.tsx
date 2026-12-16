import { useState } from 'react';
import { Link } from 'react-router';
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import Badge from '@/components/common/Badge';
import Button from '@/components/common/Button';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import ErrorMessage from '@/components/common/ErrorMessage';
import Input from '@/components/common/Input';
import Pagination from '@/components/common/Pagination';
import { TableSkeleton } from '@/components/common/Skeleton';
import Table, { type Column } from '@/components/data/Table';
import PageHeader from '@/components/PageHeader';
import { PAGE_SIZE } from '@/constants';
import { useDebounce } from '@/hooks/useDebounce';
import { getErrorMessage } from '@/services/api';
import { postsService } from '@/services/posts.service';
import { isStaff, useAuthStore } from '@/stores/authStore';
import type { Post } from '@/types/api.types';
import { formatDate } from '@/utils/format';

type Scope = 'mine' | 'all';

export default function PostsListPage() {
  const user = useAuthStore((state) => state.user)!;
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [scope, setScope] = useState<Scope>('mine');
  const [toDelete, setToDelete] = useState<Post | null>(null);
  const debouncedSearch = useDebounce(search.trim());
  const queryClient = useQueryClient();

  const params = {
    page,
    limit: PAGE_SIZE,
    search: debouncedSearch || undefined,
    authorId: scope === 'mine' ? user.id : undefined,
  };

  // Ключ запиту містить параметри: зміна сторінки, пошуку чи фільтра автоматично запускає новий запит
  const { data, isPending, isError, error, isFetching, refetch } = useQuery({
    queryKey: ['posts', params],
    queryFn: ({ signal }) => postsService.getAll(params, signal),
    placeholderData: keepPreviousData, // під час завантаження сторінки лишається попередня
  });

  const deletePost = useMutation({
    mutationFn: postsService.remove,
    onSuccess: async () => {
      toast.success('Статтю видалено');
      setToDelete(null);
      // Сервер — джерело істини: позначаємо всі списки статей застарілими й перезавантажуємо
      await queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
    onError: (err) => toast.error(getErrorMessage(err, 'Не вдалося видалити статтю')),
  });

  // Права дублюють перевірки сервера лише для зручності інтерфейсу
  const canEdit = (p: Post) => p.authorId === user.id || isStaff(user);
  const canDelete = (p: Post) => p.authorId === user.id || user.role === 'ADMIN';

  const columns: Column<Post>[] = [
    {
      key: 'title',
      header: 'Заголовок',
      render: (p) => (
        <div>
          <p className="font-medium">{p.title}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {p.category?.name ?? 'Без категорії'}
            {scope === 'all' && ` · ${p.author.username}`}
          </p>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Статус',
      render: (p) => (
        <Badge variant={p.published ? 'success' : 'warning'}>
          {p.published ? 'Опубліковано' : 'Чернетка'}
        </Badge>
      ),
    },
    {
      key: 'date',
      header: 'Створено',
      className: 'hidden md:table-cell whitespace-nowrap',
      render: (p) => formatDate(p.createdAt),
    },
    {
      key: 'actions',
      header: 'Дії',
      className: 'text-right whitespace-nowrap',
      render: (p) => (
        <div className="flex flex-col items-end gap-2 sm:flex-row sm:justify-end">
          {canEdit(p) && (
            <Link
              to={`/posts/${p.id}/edit`}
              className="rounded-lg bg-gray-200 px-3 py-1.5 text-sm font-medium hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600"
            >
              Редагувати
            </Link>
          )}
          {canDelete(p) && (
            <Button size="sm" variant="danger" onClick={() => setToDelete(p)}>
              Видалити
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Статті"
        actions={
          <Link
            to="/posts/create"
            className="rounded-lg bg-primary-600 px-4 py-2 font-medium text-white hover:bg-primary-700"
          >
            + Нова стаття
          </Link>
        }
      />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Input
          type="search"
          aria-label="Пошук статей"
          placeholder="Пошук у заголовку й тексті..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1); // новий пошук завжди починається з першої сторінки
          }}
        />
        <div role="group" aria-label="Які статті показувати" className="flex shrink-0 gap-2">
          {(['mine', 'all'] as const).map((s) => (
            <Button
              key={s}
              size="sm"
              variant={scope === s ? 'primary' : 'secondary'}
              aria-pressed={scope === s}
              onClick={() => {
                setScope(s);
                setPage(1);
              }}
            >
              {s === 'mine' ? 'Мої' : 'Усі доступні'}
            </Button>
          ))}
        </div>
      </div>

      {isPending && <TableSkeleton />}
      {isError && <ErrorMessage message={getErrorMessage(error)} onRetry={() => refetch()} />}

      {data && (
        <div className={isFetching ? 'opacity-60 transition-opacity' : ''}>
          <Table
            caption="Список статей"
            columns={columns}
            rows={data.data}
            getRowKey={(p) => p.id}
            emptyText={debouncedSearch ? 'Нічого не знайдено.' : 'Статей поки немає.'}
          />
          <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">Усього: {data.meta.total}</p>
          <Pagination meta={data.meta} onPageChange={setPage} disabled={isFetching} />
        </div>
      )}

      <ConfirmDialog
        open={toDelete !== null}
        title="Видалити статтю?"
        message={`Стаття «${toDelete?.title ?? ''}» і всі коментарі до неї будуть видалені без можливості відновлення.`}
        isLoading={deletePost.isPending}
        onConfirm={() => toDelete && deletePost.mutate(toDelete.id)}
        onCancel={() => setToDelete(null)}
      />
    </div>
  );
}
