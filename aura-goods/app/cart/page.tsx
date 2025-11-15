'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/components/LanguageProvider';
import { useCart } from '@/components/CartProvider';

export default function CartPage() {
  const { t } = useLanguage();
  const { cart, removeFromCart, updateQty, cartTotal } = useCart();

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h1 className="text-3xl font-playfair font-bold text-gray-900 mb-4">
            {t('your_cart')}
          </h1>
          <p className="text-gray-600 mb-8">{t('empty_cart')}</p>
          <Link
            href="/"
            className="inline-block bg-gold hover:bg-gold-dark text-white px-8 py-3 rounded-md font-medium transition-colors duration-200"
          >
            {t('continue_shopping')}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-playfair font-bold text-gray-900 mb-8">
        {t('your_cart')}
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 bg-white border border-gray-200 rounded-lg p-4"
            >
              <div className="relative w-24 h-24 flex-shrink-0 rounded-md overflow-hidden bg-gray-100">
                <Image
                  src={item.img}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 mb-1">{item.name}</h3>
                <p className="text-gold font-bold mb-2">{item.price} MAD</p>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQty(item.id, item.qty - 1)}
                    className="w-8 h-8 border border-gray-300 rounded hover:bg-gray-50 flex items-center justify-center"
                  >
                    -
                  </button>
                  <span className="w-12 text-center">{item.qty}</span>
                  <button
                    onClick={() => updateQty(item.id, item.qty + 1)}
                    className="w-8 h-8 border border-gray-300 rounded hover:bg-gray-50 flex items-center justify-center"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex flex-col items-end justify-between">
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 hover:text-red-700 text-sm"
                >
                  {t('remove')}
                </button>
                <p className="font-bold text-gray-900">
                  {item.price * item.qty} MAD
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-gray-200 rounded-lg p-6 sticky top-24">
            <h2 className="text-xl font-playfair font-bold text-gray-900 mb-4">
              {t('total')}
            </h2>

            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>{cartTotal} MAD</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Livraison</span>
                <span>Gratuite</span>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-4 mb-6">
              <div className="flex justify-between text-lg font-bold text-gray-900">
                <span>{t('total')}</span>
                <span>{cartTotal} MAD</span>
              </div>
            </div>

            <Link
              href="/checkout"
              className="block w-full bg-gold hover:bg-gold-dark text-white text-center py-3 px-6 rounded-md font-medium transition-colors duration-200 mb-3"
            >
              {t('checkout')}
            </Link>

            <Link
              href="/"
              className="block w-full text-center text-gold hover:underline"
            >
              {t('continue_shopping')}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
