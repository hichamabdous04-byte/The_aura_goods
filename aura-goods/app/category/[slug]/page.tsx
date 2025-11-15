'use client';

import { useParams, useSearchParams } from 'next/navigation';
import { useState, useMemo } from 'react';
import { useLanguage } from '@/components/LanguageProvider';
import ProductCard from '@/components/ProductCard';
import { products } from '@/lib/products';
import { Category } from '@/lib/types';
import Link from 'next/link';

export default function CategoryPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const { t } = useLanguage();
  
  const category = params.slug as Category;
  const currentPage = parseInt(searchParams.get('page') || '1');
  const [sortBy, setSortBy] = useState('default');
  
  const itemsPerPage = 20;

  const categoryProducts = useMemo(() => {
    let filtered = products.filter((p) => p.category === category);

    // Sort
    if (sortBy === 'price_asc') {
      filtered = [...filtered].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price_desc') {
      filtered = [...filtered].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name') {
      filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    }

    return filtered;
  }, [category, sortBy]);

  const totalPages = Math.ceil(categoryProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = categoryProducts.slice(startIndex, startIndex + itemsPerPage);

  const categoryTitle = t(category);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-playfair font-bold text-gray-900 mb-4">
          {categoryTitle}
        </h1>
        
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="text-gray-600">
            {categoryProducts.length} {t('all_products')}
          </p>
          
          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-700">{t('sort')}:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold"
            >
              <option value="default">{t('sort_default')}</option>
              <option value="price_asc">{t('sort_price_asc')}</option>
              <option value="price_desc">{t('sort_price_desc')}</option>
              <option value="name">{t('sort_name')}</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {paginatedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-8">
          {currentPage > 1 && (
            <Link
              href={`/category/${category}?page=${currentPage - 1}`}
              className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
            >
              ←
            </Link>
          )}
          
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <Link
              key={page}
              href={`/category/${category}?page=${page}`}
              className={`px-4 py-2 border rounded-md ${
                page === currentPage
                  ? 'bg-gold text-white border-gold'
                  : 'border-gray-300 hover:bg-gray-50'
              }`}
            >
              {page}
            </Link>
          ))}
          
          {currentPage < totalPages && (
            <Link
              href={`/category/${category}?page=${currentPage + 1}`}
              className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
            >
              →
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
