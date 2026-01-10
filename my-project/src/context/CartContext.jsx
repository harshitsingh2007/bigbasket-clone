import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  addItemToCart,
  calculateSubtotal,
  countCartItems,
  removeFromCart,
  updateCartQuantity,
} from '../utils/cartHelpers';

const STORAGE_KEY = 'fruitables:cart:v1';
const CartContext = createContext(null);

function readStoredCart() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => readStoredCart());
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota restrictions.
    }
  }, [items]);

  const addItem = useCallback((product, qty = 1) => {
    setItems((prev) => addItemToCart(prev, product, qty));
  }, []);

  const setQuantity = useCallback((productId, qty) => {
    setItems((prev) => updateCartQuantity(prev, productId, qty));
  }, []);

  const removeItem = useCallback((productId) => {
    setItems((prev) => removeFromCart(prev, productId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const value = useMemo(
    () => ({
      items,
      itemCount: countCartItems(items),
      subtotal: calculateSubtotal(items),
      isDrawerOpen,
      setIsDrawerOpen,
      searchQuery,
      setSearchQuery,
      addItem,
      setQuantity,
      removeItem,
      clearCart,
    }),
    [items, isDrawerOpen, searchQuery, addItem, setQuantity, removeItem, clearCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
