#!/usr/bin/env python3
"""
Simple script to run the Skarpa Scraper API
"""

import uvicorn
from config import Config

if __name__ == "__main__":
    print("🚀 Starting Skarpa Scraper API...")
    print(f"📍 Server will be available at: http://{Config.API_HOST}:{Config.API_PORT}")
    print(f"📚 API Documentation: http://{Config.API_HOST}:{Config.API_PORT}/docs")
    print(f"🔍 Health Check: http://{Config.API_HOST}:{Config.API_PORT}/health")
    print("=" * 60)
    
    uvicorn.run(
        "main:app",
        host=Config.API_HOST,
        port=Config.API_PORT,
        reload=True,
        log_level="info"
    )
