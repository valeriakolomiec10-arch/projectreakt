import { Link } from 'react-router-dom';
//стили

export function HomePage() {
  return (
    <div className="text-center py-16">
      <h1 className="text-4xl font-bold mb-4">Добро пожаловать</h1>
      <p className="text-slate-600 mb-8">Каталог товаров с авторизацией и корзиной.</p>
      <Link to="/items" className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700">Перейти в каталог</Link>
    </div>
  );
}