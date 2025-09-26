import Link from 'next/link';
import { Product } from '../../../data/products';
import ProductCard from './ProductCard';
import ProductCarousel from './ProductCarousel';

interface ProductGridProps {
  products: Product[];
  searchTerm: string;
  selectedCategory: string;
}

export default function ProductGrid({ products, searchTerm, selectedCategory }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🔍</div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
        <p className="text-gray-600">Try adjusting your search or filter criteria</p>
      </div>
    );
  }

  return (
    <>
      {/* Results Count */}
      <div className="mb-6 flex justify-between items-center">
        <p className="text-gray-600 text-sm">
          Showing {products.length} product{products.length !== 1 ? 's' : ''}
          {selectedCategory !== 'All' && ` in ${selectedCategory}`}
          {searchTerm && ` matching "${searchTerm}"`}
        </p>
        <div className="text-center flex justify-center items-center"> {/* Removed mt-8 to align with product count */}
          <Link href="/explore" className="inline-flex items-center text-black font-medium hover:text-gray-800 transition-colors group">
            <span className='font-semibold font-bold text-lg'>Explore all products</span>
            <svg className="w-5 h-5 ml-2 transform transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Mobile/Tablet Carousel */}
      <div className="block lg:hidden">
        <ProductCarousel products={products} />
      </div>

      {/* Desktop Grid */}
      <div className="hidden lg:grid lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-5 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))} {/* Explore More Link */}
        <div className="mt-8 text-center flex justify-center items-center">
          <Link href="/explore" className="inline-flex items-center text-black font-medium hover:text-gray-800 transition-colors group">
            <span className='font-semibold font-bold text-lg'>See more</span>
            <svg className="w-5 h-5 ml-2 transform transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      </div>
    </>
  );
}
