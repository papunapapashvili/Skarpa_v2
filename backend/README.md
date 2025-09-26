# DiscountHub Scraper Backend

A Python backend service that scrapes discounted products from Mihouse.ge using Playwright and provides a REST API for the frontend.

## Features

- **Web Scraping**: Uses Playwright to scrape discounted products from Mihouse.ge
- **Pagination Support**: Automatically handles multiple pages of products
- **REST API**: FastAPI-based API with comprehensive endpoints
- **Caching**: In-memory caching to reduce scraping frequency
- **Search & Filter**: Advanced product search and filtering capabilities
- **CORS Support**: Configured for frontend integration

## Installation

1. **Install Python dependencies**:
```bash
cd backend
pip install -r requirements.txt
```

2. **Install Playwright browsers**:
```bash
playwright install chromium
```

## Usage

### Start the API server:
```bash
python main.py
```

The API will be available at `http://localhost:8000`

### API Documentation:
Visit `http://localhost:8000/docs` for interactive API documentation.

## API Endpoints

### Core Endpoints

- `GET /` - API status
- `GET /health` - Health check
- `POST /scrape` - Scrape products from Mihouse.ge
- `GET /products` - Get scraped products (with caching)
- `GET /products/categories` - Get available categories
- `GET /products/search` - Search products with filters
- `DELETE /cache` - Clear products cache
- `GET /cache/status` - Get cache status

### Example Usage

#### Scrape products:
```bash
curl -X POST "http://localhost:8000/scrape" \
  -H "Content-Type: application/json" \
  -d '{"max_pages": 3, "category_filter": "tools"}'
```

#### Get products:
```bash
curl "http://localhost:8000/products?max_pages=5"
```

#### Search products:
```bash
curl "http://localhost:8000/products/search?query=drill&min_discount=20&max_price=100"
```

## Configuration

### Environment Variables
Create a `.env` file in the backend directory:
```env
CACHE_DURATION=3600
MAX_PAGES_DEFAULT=5
SCRAPING_DELAY=2
```

### Scraping Parameters

- **max_pages**: Maximum number of pages to scrape (default: 5)
- **category_filter**: Filter products by category
- **limit**: Products per page (default: 100)

## Data Structure

### Product Model
```python
{
    "id": "mihouse_1_0_1234",
    "name": "Product Name",
    "price": 29.99,
    "original_price": 39.99,
    "discount_percentage": 25,
    "category": "Tools",
    "image_url": "https://mihouse.ge/image.jpg",
    "description": "Product description",
    "stock_quantity": 10,
    "product_url": "https://mihouse.ge/product/123",
    "scraped_at": "2025-01-26T10:30:00"
}
```

## Error Handling

The scraper includes comprehensive error handling:
- Network timeouts
- Missing elements
- Invalid data formats
- Rate limiting protection

## Performance Considerations

- **Caching**: Products are cached for 1 hour by default
- **Rate Limiting**: 2-second delay between page requests
- **Headless Browser**: Uses headless Chromium for efficiency
- **Stealth Mode**: Configured to avoid detection

## Frontend Integration

The API is configured with CORS to work with the Next.js frontend:
- Frontend URL: `http://localhost:3000`
- API URL: `http://localhost:8000`

## Troubleshooting

### Common Issues

1. **Playwright browser not found**:
   ```bash
   playwright install chromium
   ```

2. **Scraping fails**:
   - Check if Mihouse.ge is accessible
   - Verify network connection
   - Check for website structure changes

3. **CORS errors**:
   - Ensure frontend URL is in CORS origins
   - Check API server is running

### Logs
The API provides detailed logging for debugging scraping issues.

## Development

### Running in Development Mode:
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### Testing the Scraper:
```bash
python scraper.py
```

## Production Deployment

For production deployment:
1. Use a proper database (PostgreSQL/MongoDB) instead of in-memory cache
2. Add authentication and rate limiting
3. Use environment variables for configuration
4. Set up proper logging and monitoring
5. Use a reverse proxy (Nginx) for the API
