import { useEffect, useState } from 'react';
import { getMe } from '../api';
import type { User } from '../types';

export function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [status, setStatus] = useState<'loading' | 'error' | 'success'>('loading');

  useEffect(() => {
    getMe()
      .then((data) => { setUser(data); setStatus('success'); })
      .catch(() => setStatus('error'));
  }, []);

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">Профиль</h1>
      {status === 'loading' && <div className="p-8 text-center text-slate-500">Загрузка…</div>}
      {status === 'error' && <div className="p-8 text-center text-red-600">Ошибка загрузки</div>}
      {status === 'success' && user && (
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <p><span className="text-slate-500">Логин:</span> {user.username}</p>
          <p><span className="text-slate-500">Админ:</span> {user.is_admin ? 'Да' : 'Нет'}</p>
        </div>
      )}
    </div>
  );
}