import { createContext, useContext, useState, useCallback, useMemo } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addItem = useCallback((product, selectedSize, quantity = 1) => {
    setItems(prev => {
      const key = `${product.id}-${selectedSize || 'default'}`;
      const existing = prev.find(item => item.key === key);
      if (existing) {
        return prev.map(item =>
          item.key === key
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, {
        key,
        id: product.id,
        title: product.title,
        price: product.priceRaw,
        priceFormatted: product.price,
        size: selectedSize,
        image: product.images[0]?.src,
        quantity,
        available: product.available,
      }];
    });
  }, []);

  const removeItem = useCallback((key) => {
    setItems(prev => prev.filter(item => item.key !== key));
  }, []);

  const updateQuantity = useCallback((key, quantity) => {
    if (quantity <= 0) {
      setItems(prev => prev.filter(item => item.key !== key));
      return;
    }
    setItems(prev =>
      prev.map(item => item.key === key ? { ...item, quantity } : item)
    );
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const generateWhatsAppLink = useCallback(() => {
    const phone = '923041241111';
    const lines = items.map(item => {
      const sizeStr = item.size ? ` (${item.size})` : '';
      return `${item.quantity}x ${item.title}${sizeStr} - Rs. ${(item.price * item.quantity).toLocaleString()}`;
    });
    const text = encodeURIComponent(
      `Hi, I want to order:\n${lines.join('\n')}\n\nTotal: Rs. ${subtotal.toLocaleString()}`
    );
    return `https://wa.me/${phone}?text=${text}`;
  }, [items, subtotal]);

  const value = useMemo(() => ({
    items, addItem, removeItem, updateQuantity, clearCart,
    totalItems, subtotal, isCartOpen, setIsCartOpen, generateWhatsAppLink,
  }), [items, addItem, removeItem, updateQuantity, clearCart,
    totalItems, subtotal, isCartOpen, setIsCartOpen, generateWhatsAppLink]);

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
