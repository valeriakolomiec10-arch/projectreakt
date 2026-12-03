import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../api';

export function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const data = await login({ username, password });
      localStorage.setItem('access_token', data.access_token);
      navigate('/profile');
    } catch {
      setError('Неверный логин или пароль');
    }
  };

  return (
    <form onSubmit={handleLogin} className="max-w-sm mx-auto bg-white p-6 rounded-xl shadow-sm flex flex-col gap-4 mt-10">
      <h1 className="text-2xl font-bold text-center">Вход</h1>
      {error && <div className="text-red-500 text-sm text-center">{error}</div>}
      <input type="text" placeholder="Логин (admin)" value={username} onChange={(e) => setUsername(e.target.value)} className="px-3 py-2 border rounded-lg" required />
      <input type="password" placeholder="Пароль (admin123)" value={password} onChange={(e) => setPassword(e.target.value)} className="px-3 py-2 border rounded-lg" required />
      <button type="submit" className="bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700">Войти</button>
    </form>
  );
}