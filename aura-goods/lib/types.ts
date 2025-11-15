export interface Product {
  id: string;
  category: 'wallets' | 'watches' | 'accessories';
  name: string;
  price: number;
  desc: string;
  img: string;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  img: string;
  qty: number;
}

export interface BuyerInfo {
  name: string;
  phone: string;
  address: string;
  city: string;
  notes?: string;
}

export interface Order {
  id: string;
  createdAt: string;
  buyer: BuyerInfo;
  items: CartItem[];
  total: number;
}

export type Category = 'wallets' | 'watches' | 'accessories';
