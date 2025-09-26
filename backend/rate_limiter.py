import time
from typing import Dict, Optional
from datetime import datetime, timedelta

class RateLimiter:
    """Simple in-memory rate limiter for API endpoints"""
    
    def __init__(self, max_requests: int = 100, window_seconds: int = 3600):
        self.max_requests = max_requests
        self.window_seconds = window_seconds
        self.requests: Dict[str, list] = {}
    
    def is_allowed(self, client_id: str = "default") -> bool:
        """Check if request is allowed for the given client"""
        now = datetime.now()
        window_start = now - timedelta(seconds=self.window_seconds)
        
        # Get or create request history for client
        if client_id not in self.requests:
            self.requests[client_id] = []
        
        # Clean old requests outside the window
        self.requests[client_id] = [
            req_time for req_time in self.requests[client_id]
            if req_time > window_start
        ]
        
        # Check if under limit
        if len(self.requests[client_id]) < self.max_requests:
            self.requests[client_id].append(now)
            return True
        
        return False
    
    def get_remaining_requests(self, client_id: str = "default") -> int:
        """Get remaining requests for the client in current window"""
        now = datetime.now()
        window_start = now - timedelta(seconds=self.window_seconds)
        
        if client_id not in self.requests:
            return self.max_requests
        
        # Clean old requests
        self.requests[client_id] = [
            req_time for req_time in self.requests[client_id]
            if req_time > window_start
        ]
        
        return max(0, self.max_requests - len(self.requests[client_id]))
    
    def get_reset_time(self, client_id: str = "default") -> Optional[datetime]:
        """Get when the rate limit resets for the client"""
        if client_id not in self.requests or not self.requests[client_id]:
            return None
        
        oldest_request = min(self.requests[client_id])
        return oldest_request + timedelta(seconds=self.window_seconds)

# Global rate limiter instance
scraper_rate_limiter = RateLimiter(max_requests=10, window_seconds=3600)  # 10 requests per hour
api_rate_limiter = RateLimiter(max_requests=1000, window_seconds=3600)    # 1000 requests per hour
