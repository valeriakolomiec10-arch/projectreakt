 import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProduct } from '../api';
import type { Product } from '../types';

export function ItemDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [status, setStatus] = useState<'loading' | 'error' | 'success'>('loading');

  useEffect(() => {
    if (!id) return;
    getProduct(Number(id))
      .then((data) => { setProduct(data); setStatus('success'); })
      .catch(() => setStatus('error'));
  }, [id]);

  return (
    <div className="flex flex-col gap-4">
      <Link to="/items" className="text-indigo-600 hover:underline">← Назад</Link>
      {status === 'loading' && <div className="p-8 text-center">Загрузка…</div>}
      {status === 'error' && <div className="p-8 text-center text-red-600">Товар не найден</div>}
      {status === 'success' && product && (
        <article className="bg-white rounded-xl p-6 shadow-sm">
          <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
          <p className="text-slate-600 mb-4">{product.description}</p>
          <p className="text-2xl font-bold">{product.price} ₽</p>
          <p className="text-sm text-slate-500 mt-2">В наличии: {product.stock} шт.</p>
        </article>
      )}
    </div>
  );
}