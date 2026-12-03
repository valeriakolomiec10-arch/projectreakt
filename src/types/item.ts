export interface Item {
  id: number;
  title: string;
  description: string | null;
  price: number;
  owner_id: number;
  created_at: string;
}

export interface ItemCreate {
  title: string;
  description?: string;
  price: number;
}