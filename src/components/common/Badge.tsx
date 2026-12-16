import type { ReactNode } from 'react';

interface BadgeProps {
  variant?: 'primary' | 'neutral' | 'success' | 'warning';
  children: ReactNode;
}

const variantClasses = {
  primary: 'bg-primary-100 text-primary-700 dark:bg-primary-900 dark:text-primary-100',
  neutral: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
  success: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100',
  warning: 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-100',
};

/** Невелика мітка: категорія, тег, статус. */
export default function Badge({ variant = 'neutral', children }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${variantClasses[variant]}`}
    >
      {children}
    </span>
  );
}
