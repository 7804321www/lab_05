interface LoadingProps {
  text?: string;
}

/** Індикатор завантаження: анімоване коло й текст, озвучуваний допоміжними технологіями. */
export default function Loading({ text = 'Завантаження...' }: LoadingProps) {
  return (
    <div role="status" className="flex items-center justify-center gap-3 py-10 text-gray-500">
      <span
        aria-hidden="true"
        className="size-6 animate-spin rounded-full border-2 border-gray-300 border-t-primary-600"
      />
      <span>{text}</span>
    </div>
  );
}
