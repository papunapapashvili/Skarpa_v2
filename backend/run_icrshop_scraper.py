import asyncio
import json
from datetime import datetime
from icrshop_scraper import ICRShopScraper

async def main():
    print("Starting ICRShop scraper...")
    scraper = ICRShopScraper()
    
    # Scrape products (adjust max_pages as needed)
    result = await scraper.scrape_products(max_pages=10)
    
    print(f"Scraped {result.total_products} products from {result.total_pages} pages")
    
    # Convert to JSON-serializable format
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
    
    # Save to all_products.json
    output_data = {
        "products": products_data,
        "total_products": result.total_products,
        "current_page": result.current_page,
        "total_pages": result.total_pages,
        "scraped_at": result.scraped_at.isoformat(),
        "source": "ICRShop.ge"
    }
    
    with open('all_products.json', 'w', encoding='utf-8') as f:
        json.dump(output_data, f, ensure_ascii=False, indent=2)
    
    print(f"Saved {len(products_data)} products to all_products.json")
    
    # Show sample products
    print("\nSample products:")
    for i, product in enumerate(result.products[:5]):
        print(f"{i+1}. {product.name}: {product.price}₾ (was {product.original_price}₾, -{product.discount_percentage}%)")

if __name__ == "__main__":
    asyncio.run(main())
