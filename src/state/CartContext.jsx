import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('hotelNavrangCart');
    return saved ? JSON.parse(saved) : { items: [], subtotal: 0 };
  });

  useEffect(() => {
    localStorage.setItem('hotelNavrangCart', JSON.stringify(cart));
  }, [cart]);

  const addItem = (item) => {
    setCart((prev) => {
      const existing = prev.items.find((i) => i.id === item.id);
      if (existing) {
        const updated = prev.items.map((i) =>
          i.id === item.id ? { ...i, qty: i.qty + 1 } : i
        );
        const subtotal = updated.reduce((sum, i) => sum + i.price * i.qty, 0);
        return { items: updated, subtotal };
      } else {
        const updated = [...prev.items, { ...item, qty: 1 }];
        const subtotal = updated.reduce((sum, i) => sum + i.price * i.qty, 0);
        return { items: updated, subtotal };
      }
    });
  };

  const removeItem = (id) => {
    setCart((prev) => {
      const updated = prev.items.filter((i) => i.id !== id);
      const subtotal = updated.reduce((sum, i) => sum + i.price * i.qty, 0);
      return { items: updated, subtotal };
    });
  };

  const increment = (id) => {
    setCart((prev) => {
      const updated = prev.items.map((i) =>
        i.id === id ? { ...i, qty: i.qty + 1 } : i
      );
      const subtotal = updated.reduce((sum, i) => sum + i.price * i.qty, 0);
      return { items: updated, subtotal };
    });
  };

  const decrement = (id) => {
    setCart((prev) => {
      const updated = prev.items
        .map((i) => (i.id === id ? { ...i, qty: Math.max(1, i.qty - 1) } : i))
        .filter((i) => i.qty > 0);
      const subtotal = updated.reduce((sum, i) => sum + i.price * i.qty, 0);
      return { items: updated, subtotal };
    });
  };

  const clearCart = () => {
    setCart({ items: [], subtotal: 0 });
  };

  const getItemQty = (id) => {
    const item = cart.items.find((i) => i.id === id);
    return item ? item.qty : 0;
  };

  const getTotalItems = () => {
    return cart.items.reduce((sum, i) => sum + i.qty, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addItem,
        removeItem,
        increment,
        decrement,
        clearCart,
        getItemQty,
        getTotalItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
}

