import ProductCard from '@/components/ProductCard';
import { Product } from '@/lib/types';

// Sample data - in a real app, this would come from an API
const allProducts: Product[] = [
  {
    id: '1',
    name: 'Classic White T-Shirt',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
    category: 'T-Shirts',
    description: 'A comfortable and versatile white t-shirt perfect for any occasion.',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: '2',
    name: 'Denim Jacket',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop',
    category: 'Jackets',
    description: 'A timeless denim jacket that adds style to any outfit.',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: '3',
    name: 'Black Jeans',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop',
    category: 'Pants',
    description: 'High-quality black jeans with a perfect fit and comfortable stretch.',
    sizes: ['28', '30', '32', '34', '36']
  },
  {
    id: '4',
    name: 'Striped Sweater',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=400&fit=crop',
    category: 'Sweaters',
    description: 'A cozy striped sweater perfect for cooler weather.',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: '5',
    name: 'Leather Boots',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop',
    category: 'Shoes',
    description: 'Stylish leather boots that combine comfort and durability.',
    sizes: ['7', '8', '9', '10', '11', '12']
  },
  {
    id: '6',
    name: 'Cotton Hoodie',
    price: 69.99,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop',
    category: 'Hoodies',
    description: 'A soft and warm cotton hoodie perfect for casual wear.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL']
  },
  {
    id: '7',
    name: 'Summer Dress',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=400&fit=crop',
    category: 'Dresses',
    description: 'A light and breezy summer dress with floral patterns.',
    sizes: ['XS', 'S', 'M', 'L', 'XL']
  },
  {
    id: '8',
    name: 'Wool Coat',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400&h=400&fit=crop',
    category: 'Coats',
    description: 'A luxurious wool coat for cold winter days.',
    sizes: ['S', 'M', 'L', 'XL']
  }
];

export default function Products() {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Our Products
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {allProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}