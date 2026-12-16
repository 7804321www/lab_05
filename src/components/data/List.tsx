import type { ReactNode } from 'react';

interface ListProps<T> {
  items: T[];
  getKey: (item: T) => string | number;
  renderItem: (item: T) => ReactNode;
  emptyText?: string;
}

/** Вертикальний список із роздільниками: компактне відображення коротких записів. */
export default function List<T>({
  items,
  getKey,
  renderItem,
  emptyText = 'Немає записів.',
}: ListProps<T>) {
  if (items.length === 0) {
    return <p className="py-4 text-gray-500 dark:text-gray-400">{emptyText}</p>;
  }
  return (
    <ul className="divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white dark:divide-gray-800 dark:border-gray-800 dark:bg-gray-900">
      {items.map((item) => (
        <li key={getKey(item)} className="px-4 py-3">
          {renderItem(item)}
        </li>
      ))}
    </ul>
  );
}
