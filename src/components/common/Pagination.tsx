import Button from './Button';
import type { PaginationMeta } from '@/types/api.types';

interface PaginationProps {
  meta: PaginationMeta;
  onPageChange: (page: number) => void;
  disabled?: boolean;
}

/** Перемикання сторінок списку; приховується, якщо сторінка одна. */
export default function Pagination({ meta, onPageChange, disabled = false }: PaginationProps) {
  if (meta.totalPages <= 1) return null;

  return (
    <nav aria-label="Сторінки" className="mt-4 flex items-center justify-center gap-4">
      <Button
        variant="secondary"
        size="sm"
        disabled={disabled || meta.page <= 1}
        onClick={() => onPageChange(meta.page - 1)}
      >
        ← Назад
      </Button>
      <span className="text-sm" aria-live="polite">
        Сторінка {meta.page} з {meta.totalPages}
      </span>
      <Button
        variant="secondary"
        size="sm"
        disabled={disabled || !meta.hasMore}
        onClick={() => onPageChange(meta.page + 1)}
      >
        Далі →
      </Button>
    </nav>
  );
}
