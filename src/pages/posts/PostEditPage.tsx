import { useNavigate, useParams } from 'react-router';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import ErrorMessage from '@/components/common/ErrorMessage';
import Skeleton from '@/components/common/Skeleton';
import PostForm from '@/components/forms/PostForm';
import PageHeader from '@/components/PageHeader';
import { getErrorMessage } from '@/services/api';
import { postsService } from '@/services/posts.service';
import type { PostFormData } from '@/schemas/post.schema';

export default function PostEditPage() {
  const id = Number(useParams().id);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const validId = Number.isInteger(id) && id > 0;

  const post = useQuery({
    queryKey: ['post', id],
    queryFn: () => postsService.getById(id),
    enabled: validId,
  });

  const updatePost = useMutation({
    mutationFn: (data: PostFormData) => postsService.update(id, data),
    onSuccess: async (updated) => {
      queryClient.setQueryData(['post', id], updated);
      await queryClient.invalidateQueries({ queryKey: ['posts'] });
      toast.success('Зміни збережено');
      navigate('/posts');
    },
    onError: (error) => toast.error(getErrorMessage(error, 'Помилка збереження')),
  });

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title="Редагування статті" back={{ to: '/posts', label: 'До списку статей' }} />

      {!validId && <ErrorMessage message="Некоректна адреса статті." />}
      {validId && post.isPending && <Skeleton className="h-96" />}
      {post.isError && <ErrorMessage message={getErrorMessage(post.error, 'Статтю не знайдено')} />}
      {post.data && (
        // key: форма створюється заново з актуальними defaultValues, коли дані завантажились
        <PostForm
          key={post.data.id}
          defaultValues={{
            title: post.data.title,
            content: post.data.content,
            published: post.data.published,
            categoryId: post.data.categoryId ?? '',
            tags: post.data.tags.map((t) => t.name).join(', '),
          }}
          categoryRequired={post.data.categoryId !== null}
          submitLabel="Зберегти зміни"
          isSubmitting={updatePost.isPending}
          onSubmit={(data) => updatePost.mutate(data)}
          onCancel={() => navigate('/posts')}
        />
      )}
    </div>
  );
}
