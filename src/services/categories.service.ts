import api from './api';
import type { Category, PaginatedResponse } from '@/types/api.types';
import type { CategoryFormData } from '@/schemas/category.schema';

export interface CategoriesQuery {
  page?: number;
  limit?: number;
  search?: string;
}

/** Запити до /api/categories (створення й зміна — ADMIN/MODERATOR, видалення — ADMIN). */
export const categoriesService = {
  getAll: async (params: CategoriesQuery = {}) => {
    const { data } = await api.get<PaginatedResponse<Category>>('/categories', { params });
    return data;
  },

  getById: async (id: number) => {
    const { data } = await api.get<Category>(`/categories/${id}`);
    return data;
  },

  create: async (payload: CategoryFormData) => {
    const { data } = await api.post<Category>('/categories', payload);
    return data;
  },

  update: async (id: number, payload: CategoryFormData) => {
    const { data } = await api.put<Category>(`/categories/${id}`, payload);
    return data;
  },

  remove: async (id: number) => {
    await api.delete(`/categories/${id}`);
  },
};
