import type { ReactNode } from 'react';
import { Link } from 'react-router';

interface PageHeaderProps {
  title: string;
  back?: { to: string; label: string };
  actions?: ReactNode;
}

/** Заголовок сторінки панелі: посилання «назад», назва та кнопки дій праворуч. */
export default function PageHeader({ title, back, actions }: PageHeaderProps) {
  return (
    <div className="mb-6 space-y-2">
      {back && (
        <Link to={back.to} className="text-sm text-primary-600 hover:underline">
          ← {back.label}
        </Link>
      )}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">{title}</h1>
        {actions}
      </div>
    </div>
  );
}
