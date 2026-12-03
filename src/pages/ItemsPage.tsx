import { useEffect, useState } from 'react';
import { getProducts, createProduct } from '../api';
import type { Product } from '../types';
import { ProductCard } from '../components/ProductCard';
import { useItemsStore } from '../store';

export function ItemsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [status, setStatus] = useState<'loading' | 'error' | 'success'>('loading');
  const { search, setSearch } = useItemsStore();
  const token = localStorage.getItem('access_token');

  const [isAdding, setIsAdding] = useState(false);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [desc, setDesc] = useState('');
  const [stock, setStock] = useState('1');

  const loadProducts = () => {
    setStatus('loading');
    getProducts()
      .then((data) => { setProducts(data); setStatus('success'); })
      .catch(() => setStatus('error'));
  };

  useEffect(() => { loadProducts(); }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createProduct({ name, description: desc, price: Number(price), stock: Number(stock) });
      setName(''); setPrice(''); setDesc(''); setStock('1'); setIsAdding(false);
      loadProducts();
    } catch {
      alert('Ошибка добавления. Вы авторизованы?');
    }
  };

  const filtered = products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Каталог товаров</h1>
        {token && (
          <button onClick={() => setIsAdding(!isAdding)} className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
            {isAdding ? 'Отмена' : '+ Добавить товар'}
          </button>
        )}
      </div>

      {isAdding && (
        <form onSubmit={handleAdd} className="bg-white p-4 rounded-xl shadow-sm flex flex-col gap-3">
          <input type="text" placeholder="Название" value={name} onChange={(e) => setName(e.target.value)} className="px-3 py-2 border rounded-lg" required />
          <input type="number" placeholder="Цена" value={price} onChange={(e) => setPrice(e.target.value)} className="px-3 py-2 border rounded-lg" required />
          <input type="number" placeholder="На складе" value={stock} onChange={(e) => setStock(e.target.value)} className="px-3 py-2 border rounded-lg" required />
          <input type="text" placeholder="Описание" value={desc} onChange={(e) => setDesc(e.target.value)} className="px-3 py-2 border rounded-lg" />
          <button type="submit" className="bg-green-600 text-white py-2 rounded-lg hover:bg-green-700">Сохранить</button>
        </form>
      )}

      <input type="text" placeholder="Поиск..." value={search} onChange={(e) => setSearch(e.target.value)} className="px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-400" />

      {status === 'loading' && <div className="p-8 text-center text-slate-500">Загрузка…</div>}
      {status === 'error' && <div className="p-8 text-center text-red-600">Ошибка загрузки данных</div>}
      {status === 'success' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
          {filtered.length === 0 && <p className="text-slate-500">Ничего не найдено</p>}
        </div>
      )}
    </div>
  );
}