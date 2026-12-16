import Badge from '@/components/common/Badge';
import Card from '@/components/common/Card';
import { AUTHOR } from '@/constants';

const STACK = [
  'React 19',
  'TypeScript',
  'Vite',
  'Tailwind CSS 4',
  'React Router',
  'Axios',
  'React Hook Form',
  'Zod 4',
  'Zustand',
  'TanStack Query',
  'React Hot Toast',
  'ESLint',
  'Prettier',
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <h1 className="text-3xl font-bold">Про проєкт</h1>
      <p className="text-gray-700 dark:text-gray-300">
        Це клієнтська частина блог-платформи. Вона звертається до REST API, створеного в
        лабораторних роботах 1–3 (Node.js, Express, PostgreSQL, Prisma), і показує опубліковані
        статті з категоріями, тегами та кількістю коментарів.
      </p>

      <Card>
        <h2 className="mb-3 text-xl font-semibold">Технології</h2>
        <ul className="flex flex-wrap gap-2">
          {STACK.map((item) => (
            <li key={item}>
              <Badge variant="primary">{item}</Badge>
            </li>
          ))}
        </ul>
      </Card>

      <Card>
        <h2 className="mb-3 text-xl font-semibold">Що реалізовано</h2>
        <ul className="list-disc space-y-1 pl-5 text-gray-700 dark:text-gray-300">
          <li>реєстрація, вхід і вихід (JWT), захищені маршрути;</li>
          <li>панель керування зі статистикою та останніми статтями;</li>
          <li>створення, перегляд, редагування й видалення статей і категорій;</li>
          <li>валідація форм через React Hook Form і Zod;</li>
          <li>пошук і пагінація у списках, скелетні індикатори та сповіщення;</li>
          <li>адаптивний макет, світла й темна тема.</li>
        </ul>
      </Card>

      <p className="text-sm text-gray-500 dark:text-gray-400">
        Автор: {AUTHOR.name}, група {AUTHOR.group}.
      </p>
    </div>
  );
}
