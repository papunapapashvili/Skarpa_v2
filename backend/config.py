import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

class Config:
    # Cache configuration
    CACHE_DURATION = int(os.getenv('CACHE_DURATION', 3600))  # 1 hour
    
    # Scraping configuration
    MAX_PAGES_DEFAULT = int(os.getenv('MAX_PAGES_DEFAULT', 5))
    SCRAPING_DELAY = int(os.getenv('SCRAPING_DELAY', 2))
    
    # API configuration
    API_HOST = os.getenv('API_HOST', '0.0.0.0')
    API_PORT = int(os.getenv('API_PORT', 8000))
    
    # Frontend configuration
    FRONTEND_URL = os.getenv('FRONTEND_URL', 'http://localhost:3000')
    
    # Scraping URLs
    BASE_URL = os.getenv('BASE_URL', 'https://mihouse.ge')
    SPECIAL_URL = os.getenv('SPECIAL_URL', 'https://mihouse.ge/index.php?route=product/special')
    
    # Browser configuration
    HEADLESS = os.getenv('HEADLESS', 'true').lower() == 'true'
    USER_AGENT = os.getenv('USER_AGENT', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36')
    
    # CORS origins
    CORS_ORIGINS = [
        FRONTEND_URL,
        "http://127.0.0.1:3000",
        "http://localhost:3000"
    ]
