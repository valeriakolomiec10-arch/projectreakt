import { Link } from 'react-router-dom';
import { useCartStore } from '../store';

export function CartPage() {
  const { items, removeFromCart, increaseQuantity, decreaseQuantity, getTotalPrice } = useCartStore();
  const totalPrice = getTotalPrice();

  if (items.length === 0) {
    return (
      <div className="text-center py-16">
        <h1 className="text-2xl font-bold mb-4">Корзина пуста</h1>
        <Link to="/items" className="text-indigo-600 hover:underline">Перейти в каталог</Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold">Корзина</h1>
      <div className="flex flex-col gap-4">
        {items.map((item) => (
          <div key={item.id} className="bg-white rounded-xl shadow-sm p-4 flex justify-between items-center">
            <div>
              <h2 className="font-semibold text-lg">{item.name}</h2>
              <p className="text-slate-500 text-sm">{item.price} ₽ за шт.</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-slate-100 rounded-lg px-2">
                <button onClick={() => decreaseQuantity(item.id)}>−</button>
                <span>{item.quantity}</span>
                <button onClick={() => increaseQuantity(item.id)}>+</button>
              </div>
              <span className="font-bold">{item.price * item.quantity} ₽</span>
              <button onClick={() => removeFromCart(item.id)} className="text-red-500">✕</button>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-xl shadow-sm p-4 flex justify-between items-center">
        <span className="text-xl font-bold">Итого:</span>
        <span className="text-2xl font-bold text-indigo-600">{totalPrice} ₽</span>
      </div>
    </div>
  );
}