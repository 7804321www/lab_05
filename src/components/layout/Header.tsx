import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import { useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import Button from '@/components/common/Button';
import { useTheme } from '@/hooks/useTheme';
import { authService } from '@/services/auth.service';
import { useAuthStore } from '@/stores/authStore';
import { APP_NAME, PRIVATE_LINKS, PUBLIC_LINKS } from '@/constants';

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `block rounded-md px-3 py-2 transition-colors hover:text-primary-600 ${
    isActive ? 'font-semibold text-primary-600' : ''
  }`;

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const user = useAuthStore((state) => state.user);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const links = user ? [...PUBLIC_LINKS, ...PRIVATE_LINKS] : PUBLIC_LINKS;

  const handleLogout = async () => {
    const { refreshToken, logout } = useAuthStore.getState();
    setMenuOpen(false);
    logout();
    queryClient.clear(); // дані попереднього користувача не мають залишитися в кеші
    await authService.logout(refreshToken);
    toast.success('Ви вийшли з системи');
    navigate('/login');
  };

  return (
    <header className="border-b border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
      <nav className="container mx-auto flex flex-wrap items-center justify-between gap-2 px-4 py-3">
        <Link
          to="/"
          className="text-xl font-bold text-primary-600 sm:text-2xl dark:text-primary-500"
        >
          {APP_NAME}
        </Link>

        <div className="flex items-center gap-1 lg:order-last">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Увімкнути світлу тему' : 'Увімкнути темну тему'}
            className="rounded-md p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          {/* Кнопка меню видима лише на вузьких екранах */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="main-menu"
            aria-label="Меню"
            className="rounded-md p-2 hover:bg-gray-100 lg:hidden dark:hover:bg-gray-800"
          >
            ☰
          </button>
        </div>

        <div
          id="main-menu"
          className={`${menuOpen ? 'flex' : 'hidden'} w-full flex-col gap-2 lg:ml-auto lg:flex lg:w-auto lg:flex-row lg:items-center`}
        >
          <ul className="flex flex-col gap-1 lg:flex-row">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={linkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {user ? (
            <div className="flex items-center gap-3 border-t border-gray-200 px-3 pt-2 lg:border-0 lg:pt-0 dark:border-gray-800">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {user.username}
                {user.role !== 'USER' && ` (${user.role.toLowerCase()})`}
              </span>
              <Button size="sm" variant="secondary" onClick={handleLogout}>
                Вийти
              </Button>
            </div>
          ) : (
            <div className="flex gap-2 px-3 lg:px-0">
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-1.5 text-sm font-medium hover:text-primary-600"
              >
                Увійти
              </Link>
              <Link
                to="/register"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg bg-primary-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-primary-700"
              >
                Реєстрація
              </Link>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
