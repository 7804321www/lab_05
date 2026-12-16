import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center gap-4 py-16 text-center">
      <p className="text-6xl font-bold text-primary-600">404</p>
      <h1 className="text-2xl font-semibold">Сторінку не знайдено</h1>
      <p className="text-gray-600 dark:text-gray-400">
        Можливо, адресу введено з помилкою або сторінку видалено.
      </p>
      <Link
        to="/"
        className="rounded-lg bg-primary-600 px-4 py-2 font-medium text-white hover:bg-primary-700"
      >
        На головну
      </Link>
    </div>
  );
}
