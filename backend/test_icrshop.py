#!/usr/bin/env python3
"""
Simple test script for ICRShop scraper
"""

import asyncio
import json
from icrshop_scraper import ICRShopScraper

async def test_scraper():
    print("Testing ICRShop scraper...")
    scraper = ICRShopScraper()
    
    # Test with just 1 page
    result = await scraper.scrape_products(max_pages=1)
    
    print(f"Found {result.total_products} products")
    
    if result.products:
        # Save to test file
        products_data = []
        for product in result.products:
            product_dict = {
                "id": product.id,
                "name": product.name,
                "price": product.price,
                "original_price": product.original_price,
                "discount_percentage": product.discount_percentage,
                "category": product.category,
                "image_url": product.image_url,
                "description": product.description,
                "stock_quantity": product.stock_quantity,
                "product_url": product.product_url,
                "scraped_at": product.scraped_at.isoformat()
            }
            products_data.append(product_dict)
        
        with open('test_icrshop.json', 'w', encoding='utf-8') as f:
            json.dump(products_data, f, ensure_ascii=False, indent=2)
        
        print("Saved test results to test_icrshop.json")
        
        # Show first few products
        for i, product in enumerate(result.products[:3]):
            print(f"{i+1}. {product.name}: {product.price}₾")
    else:
        print("No products found")

if __name__ == "__main__":
    asyncio.run(test_scraper())
