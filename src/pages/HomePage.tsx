import { useState, type FormEvent } from 'react';
import { Link } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import Button from '@/components/common/Button';
import ErrorMessage from '@/components/common/ErrorMessage';
import FormField from '@/components/common/FormField';
import Input from '@/components/common/Input';
import { GridSkeleton } from '@/components/common/Skeleton';
import Grid from '@/components/data/Grid';
import PostCard from '@/components/posts/PostCard';
import { APP_NAME, LATEST_POSTS_LIMIT } from '@/constants';
import { getErrorMessage } from '@/services/api';
import { postsService } from '@/services/posts.service';
import { useAuthStore } from '@/stores/authStore';

export default function HomePage() {
  const user = useAuthStore((state) => state.user);
  const [query, setQuery] = useState('');
  const [search, setSearch] = useState('');

  const params = { published: true, limit: LATEST_POSTS_LIMIT, search: search || undefined };
  const { data, isPending, isError, error, isFetching, refetch } = useQuery({
    queryKey: ['posts', params],
    queryFn: ({ signal }) => postsService.getAll(params, signal),
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSearch(query.trim());
  };

  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-primary-600 px-6 py-10 text-white sm:px-10">
        <h1 className="text-3xl font-bold sm:text-4xl">{APP_NAME}</h1>
        <p className="mt-3 max-w-2xl text-primary-100">
          Статті, категорії та обговорення. Клієнтська частина на React для REST API, розробленого в
          лабораторних роботах 1–3.
        </p>
        <Link
          to={user ? '/posts/create' : '/register'}
          className="mt-6 inline-block rounded-lg bg-white px-5 py-2.5 font-medium text-primary-700 hover:bg-primary-50"
        >
          {user ? 'Написати статтю' : 'Приєднатися'}
        </Link>
      </section>

      <form
        onSubmit={handleSubmit}
        role="search"
        className="flex flex-col gap-3 sm:flex-row sm:items-end"
      >
        <div className="flex-grow">
          <FormField label="Пошук статей">
            <Input
              type="search"
              placeholder="Наприклад, express"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </FormField>
        </div>
        <Button type="submit" isLoading={isFetching}>
          Знайти
        </Button>
      </form>

      <section aria-labelledby="latest-heading" className="space-y-4">
        <h2 id="latest-heading" className="text-2xl font-semibold">
          {search ? `Результати пошуку «${search}»` : 'Останні статті'}
        </h2>

        {isPending && <GridSkeleton items={3} />}
        {isError && <ErrorMessage message={getErrorMessage(error)} onRetry={() => refetch()} />}
        {data && (
          <>
            <Grid
              items={data.data}
              getKey={(p) => p.id}
              emptyText="Статей не знайдено."
              renderItem={(p) => <PostCard post={p} />}
            />
            {data.data.length > 0 && (
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Показано {data.data.length} з {data.meta.total}.
              </p>
            )}
          </>
        )}
      </section>
    </div>
  );
}
