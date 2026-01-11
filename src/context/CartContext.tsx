import React, { createContext, useContext, useState, useCallback } from 'react';
import { CartItem, Product } from '@/types/product';

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, options?: Partial<CartItem>) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  generateWhatsAppMessage: () => string;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = useCallback((product: Product, options?: Partial<CartItem>) => {
    setItems(prev => {
      const existingIndex = prev.findIndex(
        item => 
          item.id === product.id && 
          item.selectedColor === options?.selectedColor &&
          item.selectedSize === options?.selectedSize
      );
      
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        return updated;
      }
      
      return [...prev, { ...product, quantity: 1, ...options }];
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    if (quantity < 1) return;
    setItems(prev => 
      prev.map(item => 
        item.id === id ? { ...item, quantity } : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const generateWhatsAppMessage = useCallback(() => {
    const header = `🛍️ *Order from Mens Fashion*\n\n`;
    const itemsList = items.map((item, index) => 
      `${index + 1}. *${item.name}*
   - Qty: ${item.quantity}
   - Size: ${item.selectedSize || 'Not selected'}
   - Color: ${item.selectedColor || 'Not selected'}
   - Stitching: ${item.stitchingOption || 'Ready-made'}
   ${item.customMeasurements ? `- Measurements: ${item.customMeasurements}` : ''}
   - Price: ₹${item.price.toLocaleString('en-IN')}`
    ).join('\n\n');
    
    const footer = `\n\n💰 *Total: ₹${totalPrice.toLocaleString('en-IN')}*\n\n📍 Pickup/Delivery details to follow`;
    
    return encodeURIComponent(header + itemsList + footer);
  }, [items, totalPrice]);

  return (
    <CartContext.Provider value={{
      items,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      totalItems,
      totalPrice,
      generateWhatsAppMessage
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};
