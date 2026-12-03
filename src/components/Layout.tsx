import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

export function Layout() {
  const navigate = useNavigate();
  const token = localStorage.getItem('access_token');
  
  useEffect(() => {
    const handler = () => navigate('/login');
    window.addEventListener('auth:logout', handler);
    return () => window.removeEventListener('auth:logout', handler);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    navigate('/login');
  };

  return (
    <div className="min-h-screen">
      <header className="bg-white shadow-sm">
        <nav className="max-w-5xl mx-auto flex items-center justify-between p-4">
          <div className="flex gap-4">
            <Link to="/" className="font-semibold hover:text-indigo-600">Главная</Link>
            <Link to="/items" className="text-slate-600 hover:text-indigo-600">Каталог</Link>
            {token && <Link to="/profile" className="text-slate-600 hover:text-indigo-600">Профиль</Link>}
          </div>
          <div className="flex items-center gap-4">
            <Link to="/cart" className="relative text-slate-600 hover:text-indigo-600">
              <Link to="/cart" className="relative text-slate-600 hover:text-indigo-600">
  <span className="relative text-slate-600 hover:text-indigo-600">корзина</span>
</Link>
            </Link>
            {token ? (
              <button onClick={handleLogout} className="bg-slate-200 px-4 py-2 rounded-lg hover:bg-slate-300">Выйти</button>
            ) : (
              <button onClick={() => navigate('/login')} className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">Войти</button>
            )}
          </div>
        </nav>
      </header>
      <main className="max-w-5xl mx-auto p-4"><Outlet /></main>
    </div>
  );
}