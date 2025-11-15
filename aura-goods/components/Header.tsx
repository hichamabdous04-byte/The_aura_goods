'use client';

import Link from 'next/link';
import { useLanguage } from './LanguageProvider';
import { useCart } from './CartProvider';

export default function Header() {
  const { lang, setLang, t } = useLanguage();
  const { cartCount } = useCart();

  return (
    <header className="border-b border-gray-200 bg-white sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link href="/" className="flex flex-col">
            <h1 className="text-2xl md:text-3xl font-playfair font-bold text-gray-900">
              {t('store_name')}
            </h1>
            <p className="text-xs md:text-sm text-gray-600">{t('tagline')}</p>
          </Link>

          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/" className="text-gray-700 hover:text-gold transition-colors">
              {t('home')}
            </Link>
            <Link
              href="/category/wallets"
              className="text-gray-700 hover:text-gold transition-colors"
            >
              {t('wallets')}
            </Link>
            <Link
              href="/category/watches"
              className="text-gray-700 hover:text-gold transition-colors"
            >
              {t('watches')}
            </Link>
            <Link
              href="/category/accessories"
              className="text-gray-700 hover:text-gold transition-colors"
            >
              {t('accessories')}
            </Link>
            <Link
              href="/cart"
              className="relative text-gray-700 hover:text-gold transition-colors"
            >
              {t('cart')}
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-gold text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link
              href="/admin"
              className="text-gray-500 hover:text-gold transition-colors text-sm"
            >
              {t('admin')}
            </Link>
          </nav>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setLang('fr')}
              className={`px-3 py-1 text-sm border rounded transition-colors ${
                lang === 'fr'
                  ? 'bg-gold text-white border-gold'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-gold'
              }`}
            >
              FR
            </button>
            <button
              onClick={() => setLang('ar')}
              className={`px-3 py-1 text-sm border rounded transition-colors ${
                lang === 'ar'
                  ? 'bg-gold text-white border-gold'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-gold'
              }`}
            >
              AR
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <nav className="md:hidden flex items-center space-x-4 pb-3 overflow-x-auto">
          <Link href="/" className="text-sm text-gray-700 hover:text-gold whitespace-nowrap">
            {t('home')}
          </Link>
          <Link
            href="/category/wallets"
            className="text-sm text-gray-700 hover:text-gold whitespace-nowrap"
          >
            {t('wallets')}
          </Link>
          <Link
            href="/category/watches"
            className="text-sm text-gray-700 hover:text-gold whitespace-nowrap"
          >
            {t('watches')}
          </Link>
          <Link
            href="/category/accessories"
            className="text-sm text-gray-700 hover:text-gold whitespace-nowrap"
          >
            {t('accessories')}
          </Link>
          <Link
            href="/cart"
            className="relative text-sm text-gray-700 hover:text-gold whitespace-nowrap"
          >
            {t('cart')}
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-gold text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}
