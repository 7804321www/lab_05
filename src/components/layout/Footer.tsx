import { APP_NAME, AUTHOR } from '@/constants';

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 py-6 text-sm text-gray-600 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400">
      <div className="container mx-auto flex flex-col gap-2 px-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <p>
          © {new Date().getFullYear()} {APP_NAME}. Лабораторна робота №5 з вебпрограмування.
        </p>
        <p>
          Автор: {AUTHOR.name}, {AUTHOR.group} ·{' '}
          <a href={AUTHOR.github} className="text-primary-600 hover:underline">
            GitHub
          </a>
        </p>
      </div>
    </footer>
  );
}
