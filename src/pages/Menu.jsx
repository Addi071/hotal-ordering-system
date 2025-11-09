import { useState, useMemo } from 'react';
import { Search, Filter } from 'lucide-react';
import CategoryTabs from '../components/CategoryTabs';
import DishCard from '../components/DishCard';
import Footer from '../components/Footer';
import { MENU } from '../data/menu';
import { useCart } from '../state/CartContext';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { formatCurrency } from '../utils/formatCurrency';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const { cart } = useCart();

  const categories = [{ id: 'all', name: 'All' }, ...MENU];

  const filteredDishes = useMemo(() => {
    let dishes = MENU.flatMap((cat) =>
      cat.items.map((item) => ({ ...item, categoryId: cat.id }))
    );

    if (activeCategory !== 'all') {
      dishes = dishes.filter((dish) => dish.categoryId === activeCategory);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      dishes = dishes.filter(
        (dish) =>
          dish.name.toLowerCase().includes(query) ||
          dish.desc.toLowerCase().includes(query)
      );
    }

    if (vegOnly) {
      dishes = dishes.filter((dish) => dish.veg);
    }

    return dishes;
  }, [activeCategory, searchQuery, vegOnly]);

  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-r from-primary to-primary/80 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">
            Our Menu
          </h1>
          <p className="text-white/90 text-center text-lg">
            Explore our delicious selection of authentic Indian dishes
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filter */}
        <div className="mb-6 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search dishes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setVegOnly(!vegOnly)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                vegOnly
                  ? 'bg-green-500 text-white'
                  : 'bg-white text-dark border border-gray-300'
              }`}
            >
              <Filter className="w-4 h-4" />
              Veg Only
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <CategoryTabs
          categories={categories}
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
        />

        {/* Dishes Grid */}
        {filteredDishes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {filteredDishes.map((dish) => (
              <DishCard key={dish.id} dish={dish} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No dishes found. Try adjusting your filters.</p>
          </div>
        )}
      </div>

      {/* Mobile Sticky Cart Summary */}
      {cart.items.length > 0 && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-40">
          <Link
            to="/cart"
            className="flex items-center justify-between p-4"
          >
            <div>
              <p className="text-sm text-gray-600">Cart Total</p>
              <p className="text-xl font-bold text-primary">
                {formatCurrency(cart.subtotal)}
              </p>
            </div>
            <div className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg">
              <ShoppingCart className="w-5 h-5" />
              <span>View Cart</span>
            </div>
          </Link>
        </div>
      )}

      <Footer />
    </div>
  );
}

