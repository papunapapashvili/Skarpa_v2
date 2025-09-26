#!/usr/bin/env python3
"""
Script to scrape all available products from Superstore.ge and save to JSON file
"""

import asyncio
import json
from datetime import datetime
from superstore_scraper import SuperstoreScraper

async def scrape_superstore_products():
    """Scrape all available products from Superstore.ge"""
    print("🚀 Starting Superstore.ge product scraping...")
    print("=" * 60)
    
    scraper = SuperstoreScraper()
    
    try:
        # Scrape with maximum pages to get all products
        print("📥 Scraping all available products (max 20 pages)...")
        result = await scraper.scrape_products(max_pages=20)
        
        print(f"✅ Successfully scraped {result.total_products} products from {result.total_pages} pages")
        print(f"⏰ Scraped at: {result.scraped_at}")
        print("=" * 60)
        
        # Convert products to frontend-compatible format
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
                "rating": 4.5,  # Default rating since we don't scrape this
                "reviews": 0,   # Default reviews since we don't scrape this
                "stock": product.stock_quantity,
                "url": product.product_url,
                "scrapedAt": product.scraped_at.isoformat()
            }
            frontend_products.append(frontend_product)
        
        # Create comprehensive data structure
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
        
        # Save to JSON file
        output_file = "superstore_products.json"
        with open(output_file, "w", encoding="utf-8") as f:
            json.dump(scraped_data, f, indent=2, ensure_ascii=False)
        
        print(f"💾 All products saved to '{output_file}'")
        print(f"📊 Statistics:")
        print(f"   - Total products: {scraped_data['metadata']['totalProducts']}")
        print(f"   - Total pages scraped: {scraped_data['metadata']['totalPages']}")
        print(f"   - Average discount: {scraped_data['statistics']['averageDiscount']:.1f}%")
        print(f"   - Price range: {scraped_data['statistics']['priceRange']['min']:.2f}₾ - {scraped_data['statistics']['priceRange']['max']:.2f}₾")
        print(f"   - Categories found: {len(scraped_data['categories'])}")
        print(f"   - Total stock: {scraped_data['statistics']['totalStock']}")
        
        # Show sample products
        print("\n📦 Sample products:")
        for i, product in enumerate(frontend_products[:5], 1):
            print(f"{i}. {product['name'][:50]}...")
            print(f"   💰 {product['price']}₾ (was {product['originalPrice']}₾, -{product['discount']}%)")
            print(f"   📦 Stock: {product['stock'] or 'Unknown'}")
            print()
        
        print("🎯 Scraping complete! Use 'superstore_products.json' in your frontend.")
        
        return scraped_data
        
    except Exception as e:
        print(f"❌ Error during scraping: {e}")
        import traceback
        traceback.print_exc()
        return None

if __name__ == "__main__":
    asyncio.run(scrape_superstore_products())
