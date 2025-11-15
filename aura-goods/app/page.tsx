'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/components/LanguageProvider';
import ProductCard from '@/components/ProductCard';
import { products } from '@/lib/products';

export default function Home() {
  const { t } = useLanguage();
  const featuredProducts = products.slice(0, 6);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/hero/1920/1080')] opacity-20 bg-cover bg-center"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="text-center">
            <h2 className="text-4xl md:text-6xl font-playfair font-bold mb-4">
              {t('hero_title')}
            </h2>
            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              {t('hero_sub')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/category/wallets"
                className="bg-gold hover:bg-gold-dark text-white px-8 py-3 rounded-md font-medium transition-colors duration-200"
              >
                {t('shop_wallets')}
              </Link>
              <Link
                href="/category/watches"
                className="bg-white hover:bg-gray-100 text-gray-900 px-8 py-3 rounded-md font-medium transition-colors duration-200"
              >
                {t('shop_watches')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h3 className="text-3xl font-playfair font-bold text-gray-900 mb-8 text-center">
          {t('featured')}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h3 className="text-3xl font-playfair font-bold text-gray-900 mb-8 text-center">
          {t('browse_cat')}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            href="/category/wallets"
            className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
          >
            <div className="relative h-64">
              <Image
                src="https://picsum.photos/seed/wallets/600/400"
                alt={t('wallets')}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-30 transition-all duration-300"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <h4 className="text-2xl font-playfair font-bold text-white">
                  {t('wallets')}
                </h4>
              </div>
            </div>
          </Link>

          <Link
            href="/category/watches"
            className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
          >
            <div className="relative h-64">
              <Image
                src="https://picsum.photos/seed/watches/600/400"
                alt={t('watches')}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-30 transition-all duration-300"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <h4 className="text-2xl font-playfair font-bold text-white">
                  {t('watches')}
                </h4>
              </div>
            </div>
          </Link>

          <Link
            href="/category/accessories"
            className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
          >
            <div className="relative h-64">
              <Image
                src="https://picsum.photos/seed/accessories/600/400"
                alt={t('accessories')}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-30 transition-all duration-300"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <h4 className="text-2xl font-playfair font-bold text-white">
                  {t('accessories')}
                </h4>
              </div>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
