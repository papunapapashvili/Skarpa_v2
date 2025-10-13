'use client';

import { Product } from '../../../data/products';
import ProductCard from './ProductCard';
import { ChevronRight } from 'lucide-react';

interface ProductSectionProps {
  title: string;
  products: Product[];
  viewAllLink?: string;
}

export default function ProductSection({ title, products, viewAllLink = '/explore' }: ProductSectionProps) {
  const displayProducts = products.slice(0, 8);

  return (
    <div className="bg-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
          <a
            href={viewAllLink}
            className="flex items-center text-blue-600 hover:text-blue-700 font-medium text-sm"
          >
            View All
            <ChevronRight className="w-4 h-4 ml-1" />
          </a>
        </div>
        
        <div className="w-full grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-5 gap-4">
          {displayProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}

