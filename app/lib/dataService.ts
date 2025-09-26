import { Product } from '../data/products';

// Interface for the merged data structure
// interface MergedData {
//   metadata: {
//     totalProducts: number;
//     source: string;
//     version: string;
//     createdAt: string;
//   };
//   products: Product[];
// }

// Function to fetch all product data from different sources
export async function fetchAllProducts(): Promise<Product[]> {
  try {
    // Fetch all JSON data files from the data folder
    const [
      dressupData,
      icrshopData,
      mihouseData,
      ronikoData,
      superstoreData
    ] = await Promise.all([
      import('../data/dressup_products.json'),
      import('../data/icrshop_products.json'),
      import('../data/mihouse_products.json'),
      import('../data/roniko_products.json'),
      import('../data/superstore_products.json')
    ]);

    // Merge all products from different sources
    const allProducts: Product[] = [
      ...dressupData.products,
      ...icrshopData.products,
      ...mihouseData.products,
      ...ronikoData.products,
      ...superstoreData.products
    ].map(product => ({
      ...product,
      stock: product.stock === null ? undefined : product.stock
    }));

    console.log(`Loaded ${allProducts.length} products from all sources:`, {
      dressup: dressupData.products.length,
      icrshop: icrshopData.products.length,
      mihouse: mihouseData.products.length,
      roniko: ronikoData.products.length,
      superstore: superstoreData.products.length
    });

    return allProducts;
  } catch (error) {
    console.error('Error fetching products:', error);
    // Fallback to empty array if all fails
    return [];
  }
}

// Function to get unique sources from products
export function getUniqueSources(products: Product[]): string[] {
  const sources = products
    .map(product => product.source)
    .filter((source): source is string => source !== undefined);
  
  return Array.from(new Set(sources));
}

// Function to get price range from products
export function getPriceRange(products: Product[]): { min: number; max: number } {
  if (products.length === 0) return { min: 0, max: 0 };
  
  const prices = products.map(product => product.price);
  return {
    min: Math.min(...prices),
    max: Math.max(...prices)
  };
}

// Function to filter products based on criteria
export function filterProducts(
  products: Product[],
  filters: {
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    minRating?: number;
    sources?: string[];
    searchTerm?: string;
  }
): Product[] {
  return products.filter(product => {
    // Category filter
    if (filters.category && filters.category !== 'All' && product.category !== filters.category) {
      return false;
    }
    
    // Price range filter
    if (filters.minPrice !== undefined && product.price < filters.minPrice) {
      return false;
    }
    if (filters.maxPrice !== undefined && product.price > filters.maxPrice) {
      return false;
    }
    
    // Rating filter
    if (filters.minRating !== undefined && product.rating < filters.minRating) {
      return false;
    }
    
    // Source filter
    if (filters.sources && filters.sources.length > 0 && product.source && !filters.sources.includes(product.source)) {
      return false;
    }
    
    // Search term filter
    if (filters.searchTerm) {
      const searchLower = filters.searchTerm.toLowerCase();
      const matchesName = product.name.toLowerCase().includes(searchLower);
      const matchesDescription = product.description.toLowerCase().includes(searchLower);
      const matchesCategory = product.category.toLowerCase().includes(searchLower);
      
      if (!matchesName && !matchesDescription && !matchesCategory) {
        return false;
      }
    }
    
    return true;
  });
}

// Function to sort products
export function sortProducts(
  products: Product[],
  sortBy: 'price-asc' | 'price-desc' | 'rating-desc' | 'discount-desc' | 'newest'
): Product[] {
  const sorted = [...products];
  
  switch (sortBy) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price);
    case 'rating-desc':
      return sorted.sort((a, b) => b.rating - a.rating);
    case 'discount-desc':
      return sorted.sort((a, b) => b.discount - a.discount);
    case 'newest':
      // For now, we'll use ID as a proxy for newest
      return sorted.sort((a, b) => b.id.localeCompare(a.id));
    default:
      return sorted;
  }
}

// Function to paginate products for lazy loading
export function paginateProducts(products: Product[], page: number, pageSize: number = 20): {
  products: Product[];
  hasMore: boolean;
  totalPages: number;
} {
  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedProducts = products.slice(startIndex, endIndex);
  const totalPages = Math.ceil(products.length / pageSize);
  
  return {
    products: paginatedProducts,
    hasMore: page < totalPages,
    totalPages
  };
}
