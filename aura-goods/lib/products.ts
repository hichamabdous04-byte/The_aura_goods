import { Product } from './types';

export function generateProducts(): Product[] {
  const products: Product[] = [];
  const categories: Array<{ cat: 'wallets' | 'watches' | 'accessories'; seed: string }> = [
    { cat: 'wallets', seed: 'wallets' },
    { cat: 'watches', seed: 'watches' },
    { cat: 'accessories', seed: 'accessories' },
  ];

  categories.forEach(({ cat, seed }) => {
    for (let i = 1; i <= 60; i++) {
      products.push({
        id: `${cat}-${i}`,
        category: cat,
        name: `${cat.charAt(0).toUpperCase() + cat.slice(1)} ${i}`,
        price: Math.floor(Math.random() * 300) + 50,
        desc: `Description du produit ${i} / وصف المنتج ${i}`,
        img: `https://picsum.photos/seed/${seed}${i}/600/400`,
      });
    }
  });

  return products;
}

export const products = generateProducts();
