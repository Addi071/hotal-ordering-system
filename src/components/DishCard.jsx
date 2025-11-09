import { Plus, Minus } from 'lucide-react';
import { useCart } from '../state/CartContext';
import { formatCurrency } from '../utils/formatCurrency';

export default function DishCard({ dish }) {
  const { addItem, increment, decrement, getItemQty } = useCart();
  const qty = getItemQty(dish.id);

  const handleAdd = () => {
    if (qty === 0) {
      addItem(dish);
    } else {
      increment(dish.id);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
      <div className="relative">
        <img
          src={dish.img}
          alt={dish.name}
          className="w-full h-48 object-cover"
          loading="lazy"
        />
        <div className="absolute top-2 right-2">
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              dish.veg
                ? 'bg-green-500 text-white'
                : 'bg-red-500 text-white'
            }`}
          >
            {dish.veg ? 'VEG' : 'NON-VEG'}
          </span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-xl font-semibold text-dark mb-2">{dish.name}</h3>
        <p className="text-gray-600 text-sm mb-3">{dish.desc}</p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-primary">
            {formatCurrency(dish.price)}
          </span>
          {qty === 0 ? (
            <button
              onClick={handleAdd}
              className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
              aria-label={`Add ${dish.name} to cart`}
            >
              <Plus className="w-4 h-4" />
              Add
            </button>
          ) : (
            <div className="flex items-center gap-3 bg-primary/10 px-3 py-2 rounded-lg">
              <button
                onClick={() => decrement(dish.id)}
                className="text-primary hover:text-primary/80"
                aria-label="Decrease quantity"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="font-semibold text-dark w-8 text-center">{qty}</span>
              <button
                onClick={() => increment(dish.id)}
                className="text-primary hover:text-primary/80"
                aria-label="Increase quantity"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

