import type { ReactNode } from 'react';

interface GridProps<T> {
  items: T[];
  getKey: (item: T) => string | number;
  renderItem: (item: T) => ReactNode;
  emptyText?: string;
}

/** Адаптивна сітка карток: одна колонка на телефоні, дві на планшеті, три на ширших екранах. */
export default function Grid<T>({
  items,
  getKey,
  renderItem,
  emptyText = 'Немає записів.',
}: GridProps<T>) {
  if (items.length === 0) {
    return <p className="py-8 text-center text-gray-500 dark:text-gray-400">{emptyText}</p>;
  }
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li key={getKey(item)}>{renderItem(item)}</li>
      ))}
    </ul>
  );
}
