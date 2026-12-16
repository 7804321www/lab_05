import { Link } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import Badge from '@/components/common/Badge';
import Card from '@/components/common/Card';
import ErrorMessage from '@/components/common/ErrorMessage';
import Skeleton from '@/components/common/Skeleton';
import List from '@/components/data/List';
import { getErrorMessage } from '@/services/api';
import { categoriesService } from '@/services/categories.service';
import { postsService } from '@/services/posts.service';
import { useAuthStore } from '@/stores/authStore';
import { formatDate } from '@/utils/format';

const sections = [
  { to: '/posts', title: 'Статті', text: 'Ваші статті: створення, редагування, видалення' },
  { to: '/posts/create', title: 'Нова стаття', text: 'Написати й опублікувати статтю' },
  { to: '/categories', title: 'Категорії', text: 'Розділи блогу та керування ними' },
];

export default function DashboardPage() {
  const user = useAuthStore((state) => state.user)!;

  // Три незалежні запити виконуються паралельно; кожен кешується під власним ключем
  const mine = useQuery({
    queryKey: ['posts', { authorId: user.id, limit: 5 }],
    queryFn: () => postsService.getAll({ authorId: user.id, limit: 5 }),
  });
  const drafts = useQuery({
    queryKey: ['posts', { authorId: user.id, published: false, limit: 1 }],
    queryFn: () => postsService.getAll({ authorId: user.id, published: false, limit: 1 }),
  });
  const categories = useQuery({
    queryKey: ['categories', { limit: 1 }],
    queryFn: () => categoriesService.getAll({ limit: 1 }),
  });

  const stats = [
    { label: 'Моїх статей', value: mine.data?.meta.total },
    { label: 'З них чернеток', value: drafts.data?.meta.total },
    { label: 'Категорій у блозі', value: categories.data?.meta.total },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-bold">Вітаємо, {user.username}!</h1>
        <Badge variant="primary">{user.role}</Badge>
      </div>

      <ul className="grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <li key={s.label}>
            <Card>
              <p className="text-sm text-gray-500 dark:text-gray-400">{s.label}</p>
              {s.value === undefined ? (
                <Skeleton className="mt-2 h-9 w-16" />
              ) : (
                <p className="mt-1 text-3xl font-bold">{s.value}</p>
              )}
            </Card>
          </li>
        ))}
      </ul>

      <nav aria-label="Розділи" className="grid gap-4 md:grid-cols-3">
        {sections.map((s) => (
          <Link
            key={s.to}
            to={s.to}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-primary-500 hover:shadow-md dark:border-gray-800 dark:bg-gray-900"
          >
            <h2 className="mb-1 text-lg font-semibold">{s.title}</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">{s.text}</p>
          </Link>
        ))}
      </nav>

      <section aria-labelledby="recent-heading" className="space-y-3">
        <h2 id="recent-heading" className="text-xl font-semibold">
          Останні мої статті
        </h2>
        {mine.isPending && <Skeleton className="h-40" />}
        {mine.isError && (
          <ErrorMessage message={getErrorMessage(mine.error)} onRetry={() => mine.refetch()} />
        )}
        {mine.data && (
          <List
            items={mine.data.data}
            getKey={(p) => p.id}
            emptyText="У вас ще немає статей."
            renderItem={(p) => (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Link to={`/posts/${p.id}/edit`} className="font-medium hover:text-primary-600">
                  {p.title}
                </Link>
                <span className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                  <Badge variant={p.published ? 'success' : 'warning'}>
                    {p.published ? 'Опубліковано' : 'Чернетка'}
                  </Badge>
                  {formatDate(p.createdAt)}
                </span>
              </div>
            )}
          />
        )}
      </section>
    </div>
  );
}
