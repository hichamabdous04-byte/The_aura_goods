'use client';

import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useLanguage } from '@/components/LanguageProvider';
import { useCart } from '@/components/CartProvider';
import { products } from '@/lib/products';

export default function ProductPage() {
  const params = useParams();
  const { t } = useLanguage();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [showNotification, setShowNotification] = useState(false);

  const product = products.find((p) => p.id === params.id);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Product not found</h1>
        <Link href="/" className="text-gold hover:underline">
          Return to home
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      img: product.img,
      qty: quantity,
    });
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Product Image */}
        <div className="relative h-96 md:h-[600px] rounded-lg overflow-hidden bg-gray-100">
          <Image
            src={product.img}
            alt={product.name}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <h1 className="text-3xl md:text-4xl font-playfair font-bold text-gray-900 mb-4">
            {product.name}
          </h1>
          
          <p className="text-3xl font-bold text-gold mb-6">{product.price} MAD</p>
          
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{t('description')}</h3>
            <p className="text-gray-700 leading-relaxed">{product.desc}</p>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('quantity')}
            </label>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 border border-gray-300 rounded-md hover:bg-gray-50 flex items-center justify-center"
              >
                -
              </button>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-20 text-center border border-gray-300 rounded-md py-2"
              />
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 border border-gray-300 rounded-md hover:bg-gray-50 flex items-center justify-center"
              >
                +
              </button>
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            className="w-full bg-gold hover:bg-gold-dark text-white py-4 px-6 rounded-md font-medium text-lg transition-colors duration-200 mb-4"
          >
            {t('add_to_cart')}
          </button>

          <Link
            href={`/category/${product.category}`}
            className="text-center text-gold hover:underline"
          >
            ← {t('continue_shopping')}
          </Link>

          {showNotification && (
            <div className="fixed top-20 right-4 bg-green-500 text-white px-6 py-3 rounded-md shadow-lg animate-fade-in z-50">
              ✓ {t('add_to_cart')} - {quantity} {t('items')}
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-16">
        <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-6">
          {t('browse_cat')}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {products
            .filter((p) => p.category === product.category && p.id !== product.id)
            .slice(0, 4)
            .map((relatedProduct) => (
              <Link
                key={relatedProduct.id}
                href={`/product/${relatedProduct.id}`}
                className="group"
              >
                <div className="relative h-40 rounded-lg overflow-hidden bg-gray-100 mb-2">
                  <Image
                    src={relatedProduct.img}
                    alt={relatedProduct.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-sm font-medium text-gray-900 group-hover:text-gold">
                  {relatedProduct.name}
                </h3>
                <p className="text-sm font-bold text-gold">{relatedProduct.price} MAD</p>
              </Link>
            ))}
        </div>
      </div>
    </div>
  );
}
