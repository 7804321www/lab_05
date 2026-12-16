import type { ComponentProps } from 'react';

interface CardProps extends ComponentProps<'article'> {
  /** Додає тінь і підсвічування рамки під курсором (для клікабельних карток). */
  hoverable?: boolean;
}

/** Картка — контейнер із рамкою, відступами та закругленням. */
export default function Card({ hoverable = false, className = '', children, ...props }: CardProps) {
  return (
    <article
      className={`rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900 ${
        hoverable ? 'transition hover:border-primary-500 hover:shadow-md' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </article>
  );
}
