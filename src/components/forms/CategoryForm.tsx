import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Button from '@/components/common/Button';
import FormField from '@/components/common/FormField';
import Input from '@/components/common/Input';
import Textarea from '@/components/common/Textarea';
import { categorySchema, type CategoryFormData } from '@/schemas/category.schema';

interface CategoryFormProps {
  defaultValues?: CategoryFormData;
  submitLabel: string;
  isSubmitting: boolean;
  onSubmit: (data: CategoryFormData) => void;
  onCancel: () => void;
}

/** Спільна форма створення й редагування категорії. */
export default function CategoryForm({
  defaultValues = { name: '', description: '' },
  submitLabel,
  isSubmitting,
  onSubmit,
  onCancel,
}: CategoryFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CategoryFormData>({ resolver: zodResolver(categorySchema), defaultValues });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900"
      noValidate
    >
      <FormField label="Назва" error={errors.name?.message}>
        <Input placeholder="Наприклад, Технології" {...register('name')} />
      </FormField>
      <FormField
        label="Опис (необов'язково)"
        hint="До 500 символів"
        error={errors.description?.message}
      >
        <Textarea rows={4} {...register('description')} />
      </FormField>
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
