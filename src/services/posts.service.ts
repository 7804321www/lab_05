import api from './api';
import type { PaginatedResponse, Post } from '@/types/api.types';
import type { PostFormData } from '@/schemas/post.schema';

export interface PostsQuery {
  page?: number;
  limit?: number;
  search?: string;
  authorId?: number;
  published?: boolean;
  sortBy?: 'createdAt' | 'updatedAt' | 'title';
  order?: 'asc' | 'desc';
}

/** Запити до /api/posts. Кешуванням і станом завантаження займається TanStack Query. */
export const postsService = {
  getAll: async (params: PostsQuery = {}, signal?: AbortSignal) => {
    const { data } = await api.get<PaginatedResponse<Post>>('/posts', { params, signal });
    return data;
  },

  getById: async (id: number) => {
    const { data } = await api.get<Post>(`/posts/${id}`);
    return data;
  },

  create: async (payload: PostFormData) => {
    const { data } = await api.post<Post>('/posts', payload);
    return data;
  },

  update: async (id: number, payload: Partial<PostFormData>) => {
    const { data } = await api.put<Post>(`/posts/${id}`, payload);
    return data;
  },

  remove: async (id: number) => {
    await api.delete(`/posts/${id}`);
  },
};
