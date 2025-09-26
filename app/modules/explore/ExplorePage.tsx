'use client';

import { useState, useEffect, useCallback } from 'react';
import { Product } from '../../data/products';
import { 
  fetchAllProducts, 
  filterProducts, 
  sortProducts, 
  paginateProducts,
  getUniqueSources,
  getPriceRange
} from '../../lib/dataService';
import FilterSidebar from './components/FilterSidebar';
import LazyProductGrid from './components/LazyProductGrid';
import { Footer } from '../../components/ui/Footer';

type SortOption = 'price-asc' | 'price-desc' | 'rating-desc' | 'discount-desc' | 'newest';

export default function ExplorePage() {
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [displayedProducts, setDisplayedProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  
  const [filters, setFilters] = useState({
    category: 'All',
    minPrice: 0,
    maxPrice: 0,
    minRating: 0,
    sources: [] as string[],
    searchTerm: ''
  });

  const [availableSources, setAvailableSources] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 0 });

  // Load initial data
  useEffect(() => {
    const loadProducts = async () => {
      setIsLoading(true);
      try {
        const products = await fetchAllProducts();
        setAllProducts(products);
        
        // Set available sources and price range
        setAvailableSources(getUniqueSources(products));
        setPriceRange(getPriceRange(products));
        
        // Set initial max price
        setFilters(prev => ({ ...prev, maxPrice: getPriceRange(products).max }));
      } catch (error) {
        console.error('Error loading products:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadProducts();
  }, []);

  // Apply filters and sorting
  useEffect(() => {
    if (allProducts.length === 0) return;

    let filtered = filterProducts(allProducts, filters);
    filtered = sortProducts(filtered, sortBy);
    
    setFilteredProducts(filtered);
    setCurrentPage(1);
    setDisplayedProducts([]);
    setHasMore(filtered.length > 0);
  }, [allProducts, filters, sortBy]);

  // Load more products for current page
  useEffect(() => {
    if (filteredProducts.length === 0) return;

    const { products: pageProducts, hasMore: hasMorePages } = paginateProducts(
      filteredProducts,
      currentPage,
      20
    );

    setDisplayedProducts(prev => 
      currentPage === 1 ? pageProducts : [...prev, ...pageProducts]
    );
    setHasMore(hasMorePages);
  }, [filteredProducts, currentPage]);

  const handleLoadMore = useCallback(() => {
    if (hasMore && !isLoading) {
      setCurrentPage(prev => prev + 1);
    }
  }, [hasMore, isLoading]);

  const handleFiltersChange = (newFilters: typeof filters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({
      category: 'All',
      minPrice: 0,
      maxPrice: priceRange.max,
      minRating: 0,
      sources: [],
      searchTerm: ''
    });
  };

  const handleSortChange = (newSortBy: SortOption) => {
    setSortBy(newSortBy);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Explore Products</h1>
              <p className="mt-2 text-gray-600">
                Discover products from all our trusted sources
              </p>
            </div>
            
            {/* Sort Options */}
            <div className="mt-4 lg:mt-0">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sort by
              </label>
              <select
                value={sortBy}
                onChange={(e) => handleSortChange(e.target.value as SortOption)}
                className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              >
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating-desc">Highest Rated</option>
                <option value="discount-desc">Best Discounts</option>
              </select>
            </div>
          </div>
          
          {/* Results Count */}
          <div className="mt-4">
            <p className="text-sm text-gray-600">
              Showing {displayedProducts.length} of {filteredProducts.length} products
              {filters.category !== 'All' && ` in ${filters.category}`}
              {filters.searchTerm && ` matching "${filters.searchTerm}"`}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filter Sidebar */}
          <div className="lg:w-80 flex-shrink-0">
            <div className="lg:sticky lg:top-8">
              <FilterSidebar
                filters={filters}
                onFiltersChange={handleFiltersChange}
                availableSources={availableSources}
                priceRange={priceRange}
                onClearFilters={handleClearFilters}
              />
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            <LazyProductGrid
              products={displayedProducts}
              isLoading={isLoading}
              hasMore={hasMore}
              onLoadMore={handleLoadMore}
            />
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}
