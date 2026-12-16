import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQuery } from '@tanstack/react-query';
import Button from '@/components/common/Button';
import FormField from '@/components/common/FormField';
import Input from '@/components/common/Input';
import Select from '@/components/common/Select';
import Textarea from '@/components/common/Textarea';
import { categoriesService } from '@/services/categories.service';
import { postSchema, type PostFormData, type PostFormInput } from '@/schemas/post.schema';

interface PostFormProps {
  defaultValues?: Partial<PostFormInput>;
  submitLabel: string;
  isSubmitting: boolean;
  /** Під час редагування категорію не можна прибрати: сервер приймає лише id категорії. */
  categoryRequired?: boolean;
  onSubmit: (data: PostFormData) => void;
  onCancel: () => void;
}

const EMPTY: PostFormInput = { title: '', content: '', published: false, categoryId: '', tags: '' };

/** Спільна форма створення й редагування статті. */
export default function PostForm({
  defaultValues,
  submitLabel,
  isSubmitting,
  categoryRequired = false,
  onSubmit,
  onCancel,
}: PostFormProps) {
  // Три типи: вхід форми, контекст (не використовується) і вихід після перетворень Zod
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PostFormInput, unknown, PostFormData>({
    resolver: zodResolver(postSchema),
    defaultValues: { ...EMPTY, ...defaultValues },
  });

  const categories = useQuery({
    queryKey: ['categories', { limit: 100 }],
    queryFn: () => categoriesService.getAll({ limit: 100 }),
  });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900"
      noValidate
    >
      <FormField label="Заголовок" error={errors.title?.message}>
        <Input placeholder="Наприклад, Вступ до React" {...register('title')} />
      </FormField>

      <FormField label="Текст статті" error={errors.content?.message}>
        <Textarea rows={8} {...register('content')} />
      </FormField>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Категорія" error={errors.categoryId?.message}>
          <Select disabled={categories.isPending} {...register('categoryId')}>
            {!categoryRequired && <option value="">Без категорії</option>}
            {categories.data?.data.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </Select>
        </FormField>

        <FormField
          label="Теги"
          hint="Через кому, до 10 тегів: react, typescript"
          error={errors.tags?.message}
        >
          <Input placeholder="react, typescript" {...register('tags')} />
        </FormField>
      </div>

      <label className="flex items-center gap-2">
        <input type="checkbox" className="size-4 accent-primary-600" {...register('published')} />
        <span>Опублікувати (інакше стаття збережеться як чернетка)</span>
      </label>

      <div className="flex flex-wrap gap-3 pt-2">
        <Button type="submit" isLoading={isSubmitting}>
          {submitLabel}
        </Button>
        <Button variant="secondary" onClick={onCancel} disabled={isSubmitting}>
          Скасувати
        </Button>
      </div>
    </form>
  );
}
