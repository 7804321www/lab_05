import { BrowserRouter, Route, Routes } from 'react-router';
import Layout from '@/components/layout/Layout';
import ProtectedRoute from '@/components/ProtectedRoute';
import HomePage from '@/pages/HomePage';
import AboutPage from '@/pages/AboutPage';
import NotFoundPage from '@/pages/NotFoundPage';
import LoginPage from '@/pages/LoginPage';
import RegisterPage from '@/pages/RegisterPage';
import DashboardPage from '@/pages/DashboardPage';
import PostsListPage from '@/pages/posts/PostsListPage';
import PostCreatePage from '@/pages/posts/PostCreatePage';
import PostEditPage from '@/pages/posts/PostEditPage';
import CategoriesPage from '@/pages/categories/CategoriesPage';
import CategoryCreatePage from '@/pages/categories/CategoryCreatePage';
import CategoryEditPage from '@/pages/categories/CategoryEditPage';
import { STAFF_ROLES } from '@/stores/authStore';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />

          {/* Захищені маршрути: без входу — перенаправлення на /login */}
          <Route
            path="dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="posts"
            element={
              <ProtectedRoute>
                <PostsListPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="posts/create"
            element={
              <ProtectedRoute>
                <PostCreatePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="posts/:id/edit"
            element={
              <ProtectedRoute>
                <PostEditPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="categories"
            element={
              <ProtectedRoute>
                <CategoriesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="categories/create"
            element={
              <ProtectedRoute roles={STAFF_ROLES}>
                <CategoryCreatePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="categories/:id/edit"
            element={
              <ProtectedRoute roles={STAFF_ROLES}>
                <CategoryEditPage />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
