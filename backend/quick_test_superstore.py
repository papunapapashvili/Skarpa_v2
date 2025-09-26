#!/usr/bin/env python3
"""
Quick test for Superstore scraper - saves to superstore_products.json
"""

import asyncio
import json
import sys
import os
from datetime import datetime

# Add current directory to path for imports
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from superstore_scraper import SuperstoreScraper

async def quick_test():
    print("🚀 Starting Superstore scraper test...")
    print("=" * 50)
    
    try:
        scraper = SuperstoreScraper()
        
        # Test with just 1 page to start
        print("📥 Scraping products (max 1 page)...")
        result = await scraper.scrape_products(max_pages=1)
        
        print(f"✅ Found {result.total_products} products from {result.total_pages} pages")
        
        if result.products:
            # Convert to frontend-compatible format
            frontend_products = []
            for product in result.products:
                frontend_product = {
                    "id": product.id,
                    "name": product.name,
                    "price": product.price,
                    "originalPrice": product.original_price,
                    "discount": product.discount_percentage,
                    "category": product.category,
                    "image": product.image_url,
                    "description": product.description,
                    "rating": 4.5,
                    "reviews": 0,
                    "stock": product.stock_quantity,
                    "url": product.product_url,
                    "scrapedAt": product.scraped_at.isoformat()
                }
                frontend_products.append(frontend_product)
            
            # Create data structure
            scraped_data = {
                "metadata": {
                    "totalProducts": len(frontend_products),
                    "totalPages": result.total_pages,
                    "scrapedAt": result.scraped_at.isoformat(),
                    "source": "Superstore.ge",
                    "version": "1.0"
                },
                "products": frontend_products,
                "categories": list(set(p["category"] for p in frontend_products)),
                "statistics": {
                    "averageDiscount": sum(p["discount"] for p in frontend_products) / len(frontend_products) if frontend_products else 0,
                    "priceRange": {
                        "min": min(p["price"] for p in frontend_products) if frontend_products else 0,
                        "max": max(p["price"] for p in frontend_products) if frontend_products else 0
                    },
                    "totalStock": sum(p["stock"] for p in frontend_products if p["stock"]) if frontend_products else 0
                }
            }
            
            # Save to superstore_products.json
            output_file = "superstore_products.json"
            with open(output_file, "w", encoding="utf-8") as f:
                json.dump(scraped_data, f, indent=2, ensure_ascii=False)
            
            print(f"💾 Products saved to '{output_file}'")
            print(f"📊 Statistics:")
            print(f"   - Total products: {scraped_data['metadata']['totalProducts']}")
            print(f"   - Average discount: {scraped_data['statistics']['averageDiscount']:.1f}%")
            print(f"   - Price range: {scraped_data['statistics']['priceRange']['min']:.2f}₾ - {scraped_data['statistics']['priceRange']['max']:.2f}₾")
            print(f"   - Categories: {len(scraped_data['categories'])}")
            
            # Show sample products
            print("\n📦 Sample products:")
            for i, product in enumerate(frontend_products[:3], 1):
                print(f"{i}. {product['name'][:50]}...")
                print(f"   💰 {product['price']}₾ (was {product['originalPrice']}₾, -{product['discount']}%)")
                print()
            
            print("🎯 Test completed successfully!")
            return True
            
        else:
            print("❌ No products found")
            return False
            
    except Exception as e:
        print(f"❌ Error: {e}")
        import traceback
        traceback.print_exc()
        return False

if __name__ == "__main__":
    success = asyncio.run(quick_test())
    if success:
        print("\n✅ Scraper test passed! Check superstore_products.json")
    else:
        print("\n❌ Scraper test failed!")
