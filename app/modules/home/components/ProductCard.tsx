import { Product } from '../../../data/products';
import FallbackImage from '../../../components/ui/FallbackImage';

interface ProductCardProps {
  product: Product;
  viewMode?: 'grid' | 'list';
}

export default function ProductCard({ product, viewMode = 'grid' }: ProductCardProps) {
  if (viewMode === 'list') {
    return (
      <div className="bg-white w-[215px] h-[350px] rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200 group flex">
        <div className="relative flex-shrink-0 w-48 h-48">
          <div className="w-full h-full bg-gray-100 flex items-center justify-center">
            <FallbackImage
              src={product.image}
              alt={product.name}
              width={192}
              height={192}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
              category={product.category}
            />
          </div>
          {product.discount > 0 && (
            <div className="absolute top-2 left-2">
              <span className="bg-black text-white text-xs font-bold px-2 py-1 rounded-full">
                -{product.discount}%
              </span>
            </div>
          )}
        </div>
        
        <div className="p-6 flex flex-col flex-grow">
          <div className="mb-2">
            <span className="text-xs text-gray-500 uppercase tracking-wide">{product.category}</span>
          </div>
          
          <h3 className="font-semibold text-gray-900 mb-3 group-hover:text-black transition-colors text-lg">
            {product.name}
          </h3>
          
          <p className="text-sm text-gray-600 mb-4 line-clamp-3 flex-grow">
            {product.description}
          </p>
          
          <div className="flex items-center justify-between mt-auto">
            <div className="flex items-center space-x-3">
              <span className="text-xl font-bold text-black">${product.price}</span>
              <span className="text-sm text-gray-500 line-through">${product.originalPrice}</span>
            </div>
            <a 
              href={product.source}
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-black text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors duration-200 flex items-center space-x-2"
            >
              <span>Visit Store</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white px-2 rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200 group w-[100%] h-full flex flex-col">
      <div className="relative flex-shrink-0">
        <div className="w-full h-[180px] bg-gray-100 flex items-center justify-center">
          <FallbackImage
            src={product.image}
            alt={product.name}
            width={180}
            height={180}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
            category={product.category}
          />
        </div>
        {product.discount > 0 && (
          <div className="absolute top-2 left-2">
            <span className="bg-black text-white text-xs font-bold px-2 py-1 rounded-full">
              -{product.discount}%
            </span>
          </div>
        )}
      </div>
      
      <div className="p-2 flex flex-col flex-grow">
        <div className="mb-2">
          <span className="text-xs text-gray-500 uppercase tracking-wide">{product.category}</span>
        </div>
        
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-black transition-colors text-sm">
          {product.name}
        </h3>
        
        <p className="text-xs text-gray-600 mb-3 line-clamp-2 flex-grow">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-center space-x-2">
            <span className="text-md font-bold text-black">${product.price}</span>
            <span className="text-sm text-gray-500 line-through">${product.originalPrice}</span>
          </div>
          {/* <a 
            href={product.source}
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-black text-white px-3 py-2 rounded-lg text-xs font-medium hover:bg-gray-800 transition-colors duration-200 flex items-center space-x-1"
          >
            <span>Visit</span>
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a> */}
        </div>
      </div>
    </div>
  );
}
