import type { ComponentProps } from 'react';

export const fieldClasses =
  'w-full rounded-lg border border-gray-300 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 aria-[invalid=true]:border-red-500 dark:border-gray-600 dark:bg-gray-800';

/**
 * Поле введення. У React 19 ref передається як звичайний проп, тому forwardRef не потрібен:
 * React Hook Form отримує ref поля через register().
 */
export default function Input({ className = '', ...props }: ComponentProps<'input'>) {
  return <input className={`${fieldClasses} ${className}`} {...props} />;
}
