import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="text-center py-16">
      <h1 className="text-6xl font-bold text-indigo-600">404</h1>
      <p className="text-slate-600 mt-4 mb-8">Страница не найдена</p>
      <Link to="/" className="text-indigo-600 hover:underline">На главную</Link>
    </div>
  );
}