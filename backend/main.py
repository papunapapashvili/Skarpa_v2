from fastapi import FastAPI, HTTPException, BackgroundTasks, Request, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import asyncio
from datetime import datetime
from typing import List, Optional
import uvicorn

from models import Product, ScrapedProductsResponse, ScrapeRequest
from scraper import MihouseScraper
from config import Config
from rate_limiter import scraper_rate_limiter, api_rate_limiter

app = FastAPI(
    title="Skarpa Scraper API",
    description="API for scraping discounted products from Mihouse.ge",
    version="1.0.0"
)

# Add CORS middleware for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=Config.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Rate limiting dependency
def get_client_id(request: Request) -> str:
    """Get client identifier for rate limiting"""
    return request.client.host if request.client else "unknown"

def check_rate_limit(rate_limiter, client_id: str = Depends(get_client_id)):
    """Check if request is within rate limits"""
    if not rate_limiter.is_allowed(client_id):
        remaining = rate_limiter.get_remaining_requests(client_id)
        reset_time = rate_limiter.get_reset_time(client_id)
        raise HTTPException(
            status_code=429,
            detail={
                "error": "Rate limit exceeded",
                "remaining_requests": remaining,
                "reset_time": reset_time.isoformat() if reset_time else None
            }
        )
    return True

# In-memory cache for scraped products (in production, use Redis or database)
scraped_products_cache = None
cache_timestamp = None
CACHE_DURATION = 3600  # 1 hour in seconds

@app.get("/")
async def root():
    return {"message": "Skarpa Scraper API", "status": "running"}

@app.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.now()}

@app.post("/scrape", response_model=ScrapedProductsResponse)
async def scrape_products(
    request: ScrapeRequest, 
    background_tasks: BackgroundTasks,
    _: bool = Depends(lambda: check_rate_limit(scraper_rate_limiter))
):
    """Scrape products from Mihouse.ge with pagination support"""
    try:
        scraper = MihouseScraper()
        result = await scraper.scrape_products(
            max_pages=request.max_pages or Config.MAX_PAGES_DEFAULT,
            category_filter=request.category_filter
        )
        
        # Update cache
        global scraped_products_cache, cache_timestamp
        scraped_products_cache = result
        cache_timestamp = datetime.now()
        
        return result
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Scraping failed: {str(e)}")

@app.get("/products", response_model=ScrapedProductsResponse)
async def get_products(
    use_cache: bool = True,
    max_pages: Optional[int] = None,
    category_filter: Optional[str] = None,
    _: bool = Depends(lambda: check_rate_limit(api_rate_limiter))
):
    """Get scraped products, optionally using cache"""
    
    # Check if we should use cache
    if (use_cache and scraped_products_cache and cache_timestamp and 
        (datetime.now() - cache_timestamp).seconds < Config.CACHE_DURATION):
        return scraped_products_cache
    
    # Scrape fresh data
    try:
        scraper = MihouseScraper()
        result = await scraper.scrape_products(
            max_pages=max_pages or Config.MAX_PAGES_DEFAULT,
            category_filter=category_filter
        )
        
        # Update cache
        global scraped_products_cache, cache_timestamp
        scraped_products_cache = result
        cache_timestamp = datetime.now()
        
        return result
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to get products: {str(e)}")

@app.get("/products/categories")
async def get_categories():
    """Get available product categories from cached data"""
    if not scraped_products_cache:
        return {"categories": []}
    
    categories = list(set(product.category for product in scraped_products_cache.products))
    return {"categories": sorted(categories)}

@app.get("/products/search")
async def search_products(
    query: str,
    category: Optional[str] = None,
    min_discount: Optional[int] = None,
    max_price: Optional[float] = None
):
    """Search products with filters"""
    if not scraped_products_cache:
        raise HTTPException(status_code=404, detail="No cached products available. Please scrape first.")
    
    products = scraped_products_cache.products
    
    # Apply filters
    if query:
        products = [p for p in products if query.lower() in p.name.lower() or query.lower() in p.description.lower()]
    
    if category:
        products = [p for p in products if category.lower() in p.category.lower()]
    
    if min_discount:
        products = [p for p in products if p.discount_percentage >= min_discount]
    
    if max_price:
        products = [p for p in products if p.price <= max_price]
    
    return {
        "products": products,
        "total_products": len(products),
        "filters_applied": {
            "query": query,
            "category": category,
            "min_discount": min_discount,
            "max_price": max_price
        },
        "searched_at": datetime.now()
    }

@app.delete("/cache")
async def clear_cache():
    """Clear the products cache"""
    global scraped_products_cache, cache_timestamp
    scraped_products_cache = None
    cache_timestamp = None
    return {"message": "Cache cleared successfully"}

@app.get("/cache/status")
async def cache_status():
    """Get cache status"""
    if not scraped_products_cache or not cache_timestamp:
        return {"cached": False, "message": "No cached data"}
    
    age_seconds = (datetime.now() - cache_timestamp).seconds
    return {
        "cached": True,
        "cached_at": cache_timestamp,
        "age_seconds": age_seconds,
        "expires_in_seconds": Config.CACHE_DURATION - age_seconds,
        "total_products": len(scraped_products_cache.products)
    }

if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host=Config.API_HOST,
        port=Config.API_PORT,
        reload=True,
        log_level="info"
    )
