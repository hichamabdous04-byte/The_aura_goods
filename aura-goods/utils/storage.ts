import { CartItem, Order } from '@/lib/types';

export const storage = {
  getCart: (): CartItem[] => {
    if (typeof window === 'undefined') return [];
    const cart = localStorage.getItem('aura_cart');
    return cart ? JSON.parse(cart) : [];
  },

  setCart: (cart: CartItem[]): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem('aura_cart', JSON.stringify(cart));
  },

  addToCart: (item: CartItem): void => {
    const cart = storage.getCart();
    const existingIndex = cart.findIndex(i => i.id === item.id);
    
    if (existingIndex >= 0) {
      cart[existingIndex].qty += item.qty;
    } else {
      cart.push(item);
    }
    
    storage.setCart(cart);
  },

  removeFromCart: (id: string): void => {
    const cart = storage.getCart();
    storage.setCart(cart.filter(item => item.id !== id));
  },

  updateCartItemQty: (id: string, qty: number): void => {
    const cart = storage.getCart();
    const item = cart.find(i => i.id === id);
    if (item) {
      item.qty = qty;
      storage.setCart(cart);
    }
  },

  clearCart: (): void => {
    if (typeof window === 'undefined') return;
    localStorage.removeItem('aura_cart');
  },

  getOrders: (): Order[] => {
    if (typeof window === 'undefined') return [];
    const orders = localStorage.getItem('aura_orders');
    return orders ? JSON.parse(orders) : [];
  },

  addOrder: (order: Order): void => {
    if (typeof window === 'undefined') return;
    const orders = storage.getOrders();
    orders.push(order);
    localStorage.setItem('aura_orders', JSON.stringify(orders));
  },

  clearOrders: (): void => {
    if (typeof window === 'undefined') return;
    localStorage.removeItem('aura_orders');
  },

  getLang: (): 'fr' | 'ar' => {
    if (typeof window === 'undefined') return 'fr';
    return (localStorage.getItem('aura_lang') as 'fr' | 'ar') || 'fr';
  },

  setLang: (lang: 'fr' | 'ar'): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem('aura_lang', lang);
  },
};
