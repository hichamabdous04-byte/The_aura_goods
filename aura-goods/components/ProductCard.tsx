'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/lib/types';
import { useLanguage } from './LanguageProvider';
import { useCart } from './CartProvider';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { t } = useLanguage();
  const { addToCart } = useCart();
  const [showNotification, setShowNotification] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      img: product.img,
      qty: 1,
    });
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 2000);
  };

  return (
    <div className="group relative bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <Link href={`/product/${product.id}`}>
        <div className="relative h-48 overflow-hidden bg-gray-100">
          <Image
            src={product.img}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      </Link>
      
      <div className="p-4">
        <Link href={`/product/${product.id}`}>
          <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-gold transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-gray-600 mb-2 line-clamp-2">{product.desc}</p>
        <p className="text-lg font-bold text-gold mb-3">{product.price} MAD</p>
        
        <button
          onClick={handleAddToCart}
          className="w-full bg-gold hover:bg-gold-dark text-white py-2 px-4 rounded-md transition-colors duration-200 text-sm font-medium"
        >
          {t('add_to_cart')}
        </button>
      </div>

      {showNotification && (
        <div className="absolute top-2 right-2 bg-green-500 text-white px-3 py-1 rounded-md text-sm shadow-lg animate-fade-in">
          ✓ {t('add_to_cart')}
        </div>
      )}
    </div>
  );
}
