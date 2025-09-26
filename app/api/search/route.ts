import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');
    const category = searchParams.get('category');
    const minPrice = searchParams.get('minPrice');
    const maxPrice = searchParams.get('maxPrice');
    const source = searchParams.get('source');
    const sortBy = searchParams.get('sortBy') || 'relevance';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');

    if (!query || query.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: 'Search query is required' },
        { status: 400 }
      );
    }

    // Fetch all JSON data files from the data folder
    const [
      dressupData,
      icrshopData,
      mihouseData,
      ronikoData,
      superstoreData
    ] = await Promise.all([
      import('@/app/data/dressup_products.json'),
      import('@/app/data/icrshop_products.json'),
      import('@/app/data/mihouse_products.json'),
      import('@/app/data/roniko_products.json'),
      import('@/app/data/superstore_products.json')
    ]);

    // Merge all products from different sources
    const allProducts = [
      ...dressupData.products.map(p => ({ ...p, source: 'Dressup.ge' })),
      ...icrshopData.products.map(p => ({ ...p, source: 'Icrshop.ge' })),
      ...mihouseData.products.map(p => ({ ...p, source: 'Mihouse.ge' })),
      ...ronikoData.products.map(p => ({ ...p, source: 'Roniko.ge' })),
      ...superstoreData.products.map(p => ({ ...p, source: 'Superstore.ge' }))
    ].map(product => ({
      ...product,
      stock: product.stock === null ? undefined : product.stock
    }));

    // Filter products based on search criteria
    const filteredProducts = allProducts.filter(product => {
      const searchLower = query.toLowerCase();
      
      // Search in name, description, and category
      const matchesSearch = 
        product.name.toLowerCase().includes(searchLower) ||
        product.description.toLowerCase().includes(searchLower) ||
        product.category.toLowerCase().includes(searchLower);

      if (!matchesSearch) return false;

      // Category filter
      if (category && category !== 'All' && product.category !== category) {
        return false;
      }

      // Price range filter
      if (minPrice && product.price < parseFloat(minPrice)) {
        return false;
      }
      if (maxPrice && product.price > parseFloat(maxPrice)) {
        return false;
      }

      // Source filter
      if (source && product.source !== source) {
        return false;
      }

      return true;
    });

    // Sort products
    switch (sortBy) {
      case 'price-asc':
        filteredProducts.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filteredProducts.sort((a, b) => b.price - a.price);
        break;
      case 'rating-desc':
        filteredProducts.sort((a, b) => b.rating - a.rating);
        break;
      case 'discount-desc':
        filteredProducts.sort((a, b) => b.discount - a.discount);
        break;
      case 'newest':
        filteredProducts.sort((a, b) => b.id.localeCompare(a.id));
        break;
      default:
        // Relevance sorting - prioritize exact matches in name
        filteredProducts.sort((a, b) => {
          const aNameMatch = a.name.toLowerCase().includes(query.toLowerCase());
          const bNameMatch = b.name.toLowerCase().includes(query.toLowerCase());
          
          if (aNameMatch && !bNameMatch) return -1;
          if (!aNameMatch && bNameMatch) return 1;
          
          return b.rating - a.rating; // Secondary sort by rating
        });
    }

    // Pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

    // Get unique categories and sources for filters
    const uniqueCategories = Array.from(new Set(allProducts.map(p => p.category))).sort();
    const uniqueSources = Array.from(new Set(allProducts.map(p => p.source).filter(Boolean))).sort();

    const metadata = {
      totalResults: filteredProducts.length,
      totalPages: Math.ceil(filteredProducts.length / limit),
      currentPage: page,
      limit,
      query,
      filters: {
        category,
        minPrice: minPrice ? parseFloat(minPrice) : null,
        maxPrice: maxPrice ? parseFloat(maxPrice) : null,
        source
      },
      availableFilters: {
        categories: uniqueCategories,
        sources: uniqueSources
      }
    };

    return NextResponse.json({
      success: true,
      products: paginatedProducts,
      metadata
    });

  } catch (error) {
    console.error('Error searching products:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to search products' },
      { status: 500 }
    );
  }
}
