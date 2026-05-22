import { createContext, useContext, useState, ReactNode } from 'react';

export interface CartItem {
  cartItemId: string;
  product: any;
  variant: any;
  color: any;
  quantity: number;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: any, variant: any, color: any) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, delta: number) => void;
  clearCart: () => void;
  cartTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

// Helper to extract number from price string (e.g. "29.590.000đ" -> 29590000)
const parsePrice = (priceStr: string) => {
  if (!priceStr) return 0;
  const numStr = priceStr.replace(/\D/g, '');
  return parseInt(numStr, 10) || 0;
};

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const addToCart = (product: any, variant: any, color: any) => {
    // Generate a unique ID based on product ID, variant and color
    // Use JSON.stringify for complex objects or simple index if it's string
    const colorId = typeof color === 'string' ? color : color?.name || color?.hex || JSON.stringify(color);
    const variantId = typeof variant === 'string' ? variant : variant?.label || JSON.stringify(variant);
    
    const cartItemId = `${product.id}-${variantId}-${colorId}`;

    setCartItems(prev => {
      const existing = prev.find(item => item.cartItemId === cartItemId);
      if (existing) {
        return prev.map(item => 
          item.cartItemId === cartItemId 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { cartItemId, product, variant, color, quantity: 1 }];
    });
  };

  const removeFromCart = (cartItemId: string) => {
    setCartItems(prev => prev.filter(item => item.cartItemId !== cartItemId));
  };

  const updateQuantity = (cartItemId: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.cartItemId === cartItemId) {
        const newQuantity = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQuantity };
      }
      return item;
    }));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartTotal = cartItems.reduce((total, item) => {
    // Determine the price to use: variant price or product base price
    const priceStr = item.variant?.price || item.product.price;
    const priceNum = parsePrice(priceStr);
    return total + (priceNum * item.quantity);
  }, 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};
