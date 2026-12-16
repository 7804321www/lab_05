import type { ReactNode } from 'react';

/** Картка по центру сторінки для форм входу та реєстрації. */
export default function AuthCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex justify-center py-6">
      <div className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-8 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h1 className="mb-6 text-center text-3xl font-bold">{title}</h1>
        {children}
      </div>
    </div>
  );
}
