import type { ReactNode } from 'react';
import type { AsyncState } from '../types/async';

interface Props<T> {
  state: AsyncState<T>;
  children: (data: T) => ReactNode;
}

export function AsyncBoundary<T>({ state, children }: Props<T>) {
  if (state.status === 'idle' || state.status === 'loading') {
    return <div className="p-8 text-center text-slate-500">Загрузка…</div>;
  }
  if (state.status === 'error') {
    return <div className="p-8 text-center text-red-600">Ошибка: {state.error}</div>;
  }
  return <>{children(state.data)}</>;
}