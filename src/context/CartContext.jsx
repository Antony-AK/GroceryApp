import { createContext, useContext, useMemo, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState({});
  const [toast, setToast] = useState("");

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => setToast(""), 2200);
  };

  const addItem = (product) => {
    setItems((current) => {
      const existing = current[product.id];
      return {
        ...current,
        [product.id]: {
          ...product,
          quantity: existing ? existing.quantity + 1 : 1
        }
      };
    });
    showToast(`${product.name} added`);
  };

  const decreaseItem = (productId) => {
    setItems((current) => {
      const existing = current[productId];
      if (!existing) return current;
      if (existing.quantity === 1) {
        const next = { ...current };
        delete next[productId];
        return next;
      }

      return {
        ...current,
        [productId]: { ...existing, quantity: existing.quantity - 1 }
      };
    });
  };

  const removeItem = (productId) => {
    setItems((current) => {
      const next = { ...current };
      delete next[productId];
      return next;
    });
  };

  const clearCart = () => setItems({});

  const cartItems = useMemo(() => Object.values(items), [items]);
  const itemCount = useMemo(() => cartItems.reduce((sum, item) => sum + item.quantity, 0), [cartItems]);
  const subtotal = useMemo(() => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0), [cartItems]);

  const value = {
    items,
    cartItems,
    itemCount,
    subtotal,
    toast,
    addItem,
    decreaseItem,
    removeItem,
    clearCart
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
