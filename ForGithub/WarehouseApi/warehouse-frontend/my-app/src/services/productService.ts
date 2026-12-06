import { api } from './api';
import type { CreateProductPayload, Product } from '../types/product';

export const productService = {
  async getById(id: number): Promise<Product> {
    const { data } = await api.get<Product>(`/Products/${id}`);
    return data;
  },
  async create(payload: CreateProductPayload): Promise<Product> {
    const { data } = await api.post<Product>('/Products', payload);
    return data;
  },
};
