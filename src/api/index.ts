import { api } from './client';
import type { LoginRequest, TokenResponse, User, Product } from '../types';

export const login = async (data: LoginRequest): Promise<TokenResponse> => {
  const res = await api.post<TokenResponse>('/auth/login', data);
  return res.data;
};
export const getMe = async (): Promise<User> => {
  const res = await api.get<User>('/auth/me'); 
  return res.data;
};


export const getProducts = async (): Promise<Product[]> => {
  const res = await api.get<Product[]>('/products');
  return res.data;
};

export const getProduct = async (id: number): Promise<Product> => {
  const res = await api.get<Product>(`/products/${id}`);
  return res.data;
};

export const createProduct = async (data: Omit<Product, 'id'>): Promise<Product> => {
  const res = await api.post<Product>('/products', data);
  return res.data;
};