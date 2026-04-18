import { createContext, useContext, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { DELIVERY_FEES } from '../utils/constants.js';

const CartContext = createContext(null);

const sanitizeQty = (qty) => {
  const value = Number(qty);
  if (Number.isNaN(value) || value < 1) return 1;
  return Math.floor(value);
};

export function CartProvider({ children }) {
  const [items, setItems] = useLocalStorage('cm_cart_items', []);

  const addItem = (product, quantity = 1) => {
    const qty = sanitizeQty(quantity);
    setItems((prev) => {
      const index = prev.findIndex((item) => item.productId === product._id);
      if (index === -1) {
        return [
          ...prev,
          {
            productId: product._id,
            name: product.name,
            prixFCFA: product.prixFCFA,
            imageUrl: product.imageUrl,
            stock: product.stock,
            quantity: Math.min(qty, product.stock),
          },
        ];
      }

      return prev.map((item, currentIndex) =>
        currentIndex === index
          ? {
              ...item,
              quantity: Math.min(item.quantity + qty, item.stock),
            }
          : item,
      );
    });
  };

  const addToCart = addItem;

  const updateQuantity = (productId, quantity) => {
    const qty = sanitizeQty(quantity);
    setItems((prev) =>
      prev.map((item) =>
        item.productId === productId
          ? {
              ...item,
              quantity: Math.min(qty, item.stock),
            }
          : item,
      ),
    );
  };

  const setQuantity = updateQuantity;

  const removeItem = (productId) => {
    setItems((prev) => prev.filter((item) => item.productId !== productId));
  };

  const removeFromCart = removeItem;

  const clearCart = () => setItems([]);

  const getTotals = (zone = 'douala') => {
    const subtotal = items.reduce((sum, item) => sum + item.prixFCFA * item.quantity, 0);
    const deliveryFee = DELIVERY_FEES[zone] ?? DELIVERY_FEES.autres;
    return {
      subtotal,
      deliveryFee,
      total: subtotal + deliveryFee,
    };
  };

  const totals = getTotals('douala');

  const value = useMemo(
    () => ({
      items,
      itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
      addItem,
      addToCart,
      updateQuantity,
      setQuantity,
      removeItem,
      removeFromCart,
      clearCart,
      getTotals,
      subtotalFCFA: totals.subtotal,
      deliveryFeeFCFA: totals.deliveryFee,
      totalFCFA: totals.total,
      totals,
    }),
    [items, totals.subtotal, totals.deliveryFee, totals.total],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
}
