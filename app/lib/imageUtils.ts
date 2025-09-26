/**
 * Utility functions for handling product images and fallbacks
 */

export interface ImageFallbackOptions {
  width: number;
  height: number;
  text?: string;
  category?: string;
}

/**
 * Generate a fallback image URL based on product information
 */
export function generateFallbackImage(options: ImageFallbackOptions): string {
  const { width, height, text, category } = options;
  
  // Category-based colors
  const categoryColors: Record<string, string> = {
    'Fashion': 'e5e7eb/6b7280', // Gray
    'Electronics': 'dbeafe/3b82f6', // Blue
    'Toys': 'fef3c7/f59e0b', // Yellow
    'Home': 'f3e8ff/8b5cf6', // Purple
    'Sports': 'dcfce7/22c55e', // Green
    'Books': 'fef2f2/ef4444', // Red
    'Beauty': 'fce7f3/ec4899', // Pink
    'Sunglasses': 'f0f9ff/0ea5e9', // Sky blue
    'General': 'f9fafb/6b7280', // Light gray
  };

  const colors = categoryColors[category || 'General'] || categoryColors['General'];
  const displayText = text ? encodeURIComponent(text.slice(0, 15)) : 'Product';
  
  return `https://via.placeholder.com/${width}x${height}/${colors}?text=${displayText}`;
}

/**
 * Check if an image URL is likely to be broken based on common patterns
 */
export function isLikelyBrokenImage(url: string): boolean {
  const brokenPatterns = [
    'placeholder',
    'broken',
    '404',
    'not-found',
    'missing',
  ];
  
  return brokenPatterns.some(pattern => url.toLowerCase().includes(pattern));
}

/**
 * Get a category-specific icon or emoji
 */
export function getCategoryIcon(category: string): string {
  const categoryIcons: Record<string, string> = {
    'Fashion': '👕',
    'Electronics': '📱',
    'Toys': '🧸',
    'Home': '🏠',
    'Sports': '⚽',
    'Books': '📚',
    'Beauty': '💄',
    'Sunglasses': '🕶️',
    'General': '📦',
  };
  
  return categoryIcons[category] || '📦';
}
