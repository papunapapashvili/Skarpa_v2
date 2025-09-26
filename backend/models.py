from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class Product(BaseModel):
    id: str
    name: str
    price: float
    original_price: float
    discount_percentage: int
    category: str
    image_url: str
    description: str
    stock_quantity: Optional[int] = None
    product_url: str
    scraped_at: datetime

class ScrapedProductsResponse(BaseModel):
    products: List[Product]
    total_products: int
    current_page: int
    total_pages: int
    scraped_at: datetime

class ScrapeRequest(BaseModel):
    max_pages: Optional[int] = 5
    category_filter: Optional[str] = None
