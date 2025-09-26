# Explore Page

The Explore page provides a comprehensive product browsing experience with advanced filtering, sorting, and lazy loading capabilities.

## Features

### 🔍 Advanced Filtering
- **Category Filter**: Filter by product categories (All, Electronics, Fashion, Appliances, etc.)
- **Price Range**: Set minimum and maximum price filters
- **Rating Filter**: Filter products by minimum rating (1-4+ stars)
- **Source Filter**: Filter by product source (Mihouse.ge, ICRShop.ge, Superstore.ge, etc.)
- **Search**: Text search across product names, descriptions, and categories

### 📊 Sorting Options
- **Newest**: Sort by newest products (default)
- **Price: Low to High**: Sort by ascending price
- **Price: High to Low**: Sort by descending price
- **Highest Rated**: Sort by rating (descending)
- **Best Discounts**: Sort by discount percentage (descending)

### ⚡ Lazy Loading
- **Infinite Scroll**: Automatically loads more products as you scroll
- **Load More Button**: Manual load more option
- **Performance Optimized**: Only loads 20 products per page
- **Loading States**: Skeleton loading animations

### 📱 Responsive Design
- **Mobile-First**: Optimized for all screen sizes
- **Collapsible Sidebar**: Filter sidebar collapses on mobile
- **Adaptive Grid**: Responsive product grid layout

## File Structure

```
app/modules/explore/
├── ExplorePage.tsx              # Main explore page component
├── components/
│   ├── FilterSidebar.tsx        # Advanced filter sidebar
│   └── LazyProductGrid.tsx      # Lazy loading product grid
└── README.md                    # This file

app/lib/
└── dataService.ts              # Data fetching and filtering utilities

app/api/products/all/
└── route.ts                    # API endpoint for product data
```

## Usage

### Basic Usage
```tsx
import ExplorePage from '../modules/explore/ExplorePage';

export default function Explore() {
  return <ExplorePage />;
}
```

### Data Service Functions
```tsx
import { 
  fetchAllProducts, 
  filterProducts, 
  sortProducts, 
  paginateProducts 
} from '../../lib/dataService';

// Fetch all products
const products = await fetchAllProducts();

// Filter products
const filtered = filterProducts(products, {
  category: 'Electronics',
  minPrice: 100,
  maxPrice: 500,
  minRating: 4,
  sources: ['Mihouse.ge'],
  searchTerm: 'iPhone'
});

// Sort products
const sorted = sortProducts(filtered, 'price-asc');

// Paginate for lazy loading
const { products: pageProducts, hasMore } = paginateProducts(sorted, 1, 20);
```

## API Endpoints

### GET /api/products/all
Returns all merged product data from different sources.

**Response:**
```json
{
  "success": true,
  "products": [...],
  "metadata": {
    "totalProducts": 18,
    "source": "Merged from multiple sources",
    "version": "1.0",
    "createdAt": "2025-01-27T00:00:00.000Z"
  }
}
```

## Filter Options

### Categories
- All
- Electronics
- Fashion
- Appliances
- Shoes
- Toys
- Sunglasses
- Watches
- Gaming
- Furniture

### Sources
- Mihouse.ge
- ICRShop.ge
- Superstore.ge
- Roniko.ge
- Dressup.ge

## Performance Considerations

- **Lazy Loading**: Products are loaded in batches of 20
- **Intersection Observer**: Efficient infinite scroll implementation
- **Memoized Filters**: Filter operations are optimized
- **Responsive Images**: Product images are optimized for different screen sizes

## Future Enhancements

- [ ] Add wishlist functionality
- [ ] Implement product comparison
- [ ] Add advanced search with filters
- [ ] Add product recommendations
- [ ] Implement user preferences
- [ ] Add product reviews and ratings
- [ ] Add price history tracking
