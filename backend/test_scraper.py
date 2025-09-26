#!/usr/bin/env python3
"""
Test script for the Mihouse scraper
"""

import asyncio
import json
from scraper import MihouseScraper

async def test_scraper():
    """Test the scraper functionality"""
    print("🧪 Testing Mihouse Scraper...")
    print("=" * 50)
    
    scraper = MihouseScraper()
    
    try:
        # Test scraping with limited pages
        print("📥 Scraping products (max 2 pages)...")
        result = await scraper.scrape_products(max_pages=2)
        
        print(f"✅ Successfully scraped {result.total_products} products from {result.total_pages} pages")
        print(f"⏰ Scraped at: {result.scraped_at}")
        print("=" * 50)
        
        # Display first few products
        print("📦 Sample products:")
        for i, product in enumerate(result.products[:5], 1):
            print(f"{i}. {product.name}")
            print(f"   💰 Price: {product.price}₾ (was {product.original_price}₾)")
            print(f"   📉 Discount: -{product.discount_percentage}%")
            print(f"   🏷️  Category: {product.category}")
            print(f"   📦 Stock: {product.stock_quantity or 'Unknown'}")
            print(f"   🔗 URL: {product.product_url}")
            print()
        
        # Show categories
        categories = list(set(p.category for p in result.products))
        print(f"🏷️  Found categories: {', '.join(categories)}")
        
        # Save sample to file
        sample_data = {
            "total_products": result.total_products,
            "total_pages": result.total_pages,
            "scraped_at": result.scraped_at.isoformat(),
            "sample_products": [
                {
                    "name": p.name,
                    "price": p.price,
                    "original_price": p.original_price,
                    "discount_percentage": p.discount_percentage,
                    "category": p.category,
                    "stock_quantity": p.stock_quantity,
                    "product_url": p.product_url
                }
                for p in result.products[:10]
            ]
        }
        
        with open("sample_products.json", "w", encoding="utf-8") as f:
            json.dump(sample_data, f, indent=2, ensure_ascii=False)
        
        print("💾 Sample data saved to 'sample_products.json'")
        
    except Exception as e:
        print(f"❌ Error during scraping: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    asyncio.run(test_scraper())
