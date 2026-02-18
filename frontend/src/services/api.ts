import axios from 'axios';
import type { Movement, Category, Balance } from '../types';

const api = axios.create({
    baseURL: '/api',
});

export const getMovements = (params?: { category?: string; min_date?: string; max_date?: string }) =>
    api.get<Movement[]>('/movements/', { params });

export const getCategories = () =>
    api.get<Category[]>('/categories/');

export const createCategory = (data: Partial<Category>) =>
    api.post<Category>('/categories/', data);

export const getBalance = () =>
    api.get<Balance>('/balance/');

export const createMovement = (data: Partial<Movement>) =>
    api.post<Movement>('/movements/', data);

export const updateMovement = (id: number, data: Partial<Movement>) =>
    api.put<Movement>(`/movements/${id}/`, data);

export const deleteMovement = (id: number) =>
    api.delete(`/movements/${id}/`);

export default api;

