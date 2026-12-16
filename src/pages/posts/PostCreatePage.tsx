import { useNavigate } from 'react-router';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import PostForm from '@/components/forms/PostForm';
import PageHeader from '@/components/PageHeader';
import { getErrorMessage } from '@/services/api';
import { postsService } from '@/services/posts.service';

export default function PostCreatePage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const createPost = useMutation({
    mutationFn: postsService.create,
    onSuccess: async () => {
      // Новий запис має одразу з'явитися в усіх списках статей
      await queryClient.invalidateQueries({ queryKey: ['posts'] });
      toast.success('Статтю створено');
      navigate('/posts');
    },
    onError: (error) => toast.error(getErrorMessage(error, 'Помилка створення')),
  });

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title="Нова стаття" back={{ to: '/posts', label: 'До списку статей' }} />
      <PostForm
        submitLabel="Створити"
        isSubmitting={createPost.isPending}
        onSubmit={(data) => createPost.mutate(data)}
        onCancel={() => navigate('/posts')}
      />
    </div>
  );
}
