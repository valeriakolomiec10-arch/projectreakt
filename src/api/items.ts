import { api } from './client';
import type { Item, ItemCreate } from '../types/item';

export const getItems = async (): Promise<Item[]> => {
  const res = await api.get<Item[]>('/items');
  return res.data;
};

export const getItem = async (id: number): Promise<Item> => {
  const res = await api.get<Item>(`/items/${id}`);
  return res.data;
};

export const createItem = async (data: ItemCreate): Promise<Item> => {
  const res = await api.post<Item>('/items', data);
  return res.data;
};