import { Link } from 'react-router-dom';
import type { Item } from '../types/item';
import { useItemsStore } from '../store/itemsStore';
import { useCartStore } from '../store/cartStore';

export function ItemCard({ item }: { item: Item }) {
  const { toggleFavorite, isFavorite } = useItemsStore();
  const { addToCart } = useCartStore();
  const fav = isFavorite(item.id);

  return (
    <div className="bg-white rounded-xl shadow-sm p-4 flex flex-col gap-2">
      <Link to={`/items/${item.id}`} className="text-lg font-semibold text-indigo-700 hover:underline">
        {item.title}
      </Link>
      <p className="text-sm text-slate-500 line-clamp-2">{item.description}</p>
      <div className="flex justify-between items-center mt-auto pt-2">
        <span className="font-bold">{item.price} ₽</span>
        <div className="flex gap-2 items-center">
          <button onClick={() => addToCart(item)} className="text-sm bg-indigo-100 text-indigo-700 px-3 py-1 rounded-lg hover:bg-indigo-200">
            В корзину
          </button>
          <button onClick={() => toggleFavorite(item.id)} className={`text-xl ${fav ? 'text-red-500' : 'text-slate-300'}`}>
            
          </button>
        </div>
      </div>
    </div>
  );
}