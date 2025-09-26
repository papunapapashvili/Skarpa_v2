import asyncio
import re
from datetime import datetime
from typing import List, Optional
from playwright.async_api import async_playwright, Page, Browser
from bs4 import BeautifulSoup
from models import Product, ScrapedProductsResponse

class RonikoScraper:
    def __init__(self):
        from config import Config
        self.base_url = "https://roniko.ge"
        self.sales_url = "https://roniko.ge/product-category/fasdakleba/"
        
    async def scrape_products(self, max_pages: int = 5, category_filter: Optional[str] = None) -> ScrapedProductsResponse:
        """Scrape discounted products from Roniko.ge with Show More button handling"""
        async with async_playwright() as p:
            # Launch browser with stealth settings
            from config import Config
            browser = await p.chromium.launch(
                headless=Config.HEADLESS,
                args=[
                    '--no-sandbox',
                    '--disable-blink-features=AutomationControlled',
                    '--disable-dev-shm-usage',
                    '--disable-gpu',
                    '--no-first-run',
                    '--disable-extensions'
                ]
            )
            
            try:
                context = await browser.new_context(
                    user_agent=Config.USER_AGENT,
                    viewport={'width': 1920, 'height': 1080}
                )
                
                page = await context.new_page()
                
                all_products = []
                current_page = 1
                total_pages = 1
                
                while current_page <= max_pages:
                    print(f"Scraping page {current_page}...")
                    
                    # Navigate to the sales page
                    url = self.sales_url
                    if current_page > 1:
                        url += f"?paged={current_page}"
                    
                    # Set longer timeout and use more lenient wait condition
                    page.set_default_timeout(60000)  # 60 seconds
                    await page.goto(url, wait_until='domcontentloaded', timeout=60000)
                    
                    # Wait for products to load with more lenient approach
                    try:
                        await page.wait_for_selector('.product, .woocommerce-loop-product__link, [class*="product"]', timeout=30000)
                    except:
                        try:
                            await page.wait_for_selector('img', timeout=10000)
                        except:
                            try:
                                await page.wait_for_selector('body', timeout=5000)
                            except:
                                print("Warning: No specific selectors found, continuing anyway...")
                                await page.wait_for_timeout(3000)  # Wait 3 seconds for any content
                    
                    # Handle "მეტის ნახვა" (Show More) button to load all products
                    print(f"Looking for 'Show More' button on page {current_page}...")
                    await self._handle_show_more_button(page)
                    
                    # Wait for images to load with more lenient approach
                    print(f"Waiting for images to load on page {current_page}...")
                    try:
                        # Use domcontentloaded instead of networkidle for faster loading
                        await page.wait_for_load_state('domcontentloaded', timeout=15000)
                        
                        # Wait for at least some images to be loaded
                        try:
                            await page.wait_for_function("""
                                () => {
                                    const images = Array.from(document.querySelectorAll('img'));
                                    return images.length > 0 && images.some(img => img.complete && img.naturalHeight !== 0);
                                }
                            """, timeout=10000)
                        except:
                            print("Warning: Image loading timeout, continuing anyway...")
                        
                        # Additional wait for lazy-loaded images
                        await page.wait_for_timeout(1000)
                        
                        # Scroll to trigger lazy loading
                        await page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
                        await page.wait_for_timeout(2000)
                        await page.evaluate("window.scrollTo(0, 0)")
                        await page.wait_for_timeout(1000)
                        
                        # Force load any remaining lazy images
                        await page.evaluate("""
                            () => {
                                const lazyImages = document.querySelectorAll('img[data-src], img[data-lazy]');
                                lazyImages.forEach(img => {
                                    if (img.dataset.src) img.src = img.dataset.src;
                                    if (img.dataset.lazy) img.src = img.dataset.lazy;
                                });
                            }
                        """)
                        await page.wait_for_timeout(1000)
                        
                    except Exception as e:
                        print(f"Warning: Image loading timeout on page {current_page}: {e}")
                    
                    # Get page content
                    content = await page.content()
                    soup = BeautifulSoup(content, 'html.parser')
                    
                    # Extract products from current page
                    page_products = self._extract_products_from_page(soup, current_page)
                    
                    if not page_products:
                        print(f"No products found on page {current_page}, stopping...")
                        break
                        
                    all_products.extend(page_products)
                    
                    # Check if there are more pages
                    has_next_page = self._check_for_next_page(soup, current_page)
                    if not has_next_page:
                        total_pages = current_page
                        break
                    
                    current_page += 1
                    
                    # Add delay between requests to be respectful
                    from config import Config
                    await asyncio.sleep(Config.SCRAPING_DELAY)
                
                # Filter by category if specified
                if category_filter:
                    all_products = [p for p in all_products if category_filter.lower() in p.category.lower()]
                
                return ScrapedProductsResponse(
                    products=all_products,
                    total_products=len(all_products),
                    current_page=current_page - 1,
                    total_pages=total_pages,
                    scraped_at=datetime.now()
                )
                
            finally:
                await browser.close()
    
    async def _handle_show_more_button(self, page: Page):
        """Handle the 'მეტის ნახვა' (Show More) button to load all products"""
        max_attempts = 5  # Reduced attempts to prevent long waits
        attempts = 0
        
        while attempts < max_attempts:
            try:
                # Look for the "მეტის ნახვა" button with more specific selectors
                show_more_selectors = [
                    'button:has-text("მეტის ნახვა")',
                    'a:has-text("მეტის ნახვა")',
                    'button:has-text("Show More")',
                    'a:has-text("Show More")',
                    '[class*="load-more"]',
                    '[class*="show-more"]',
                    '.load-more',
                    '.show-more',
                    'button[type="button"]:has-text("მეტის")',
                    'a[href*="load"]'
                ]
                
                show_more_button = None
                for selector in show_more_selectors:
                    try:
                        show_more_button = await page.wait_for_selector(selector, timeout=3000)
                        if show_more_button:
                            print(f"Found 'Show More' button with selector: {selector}")
                            break
                    except:
                        continue
                
                if not show_more_button:
                    print("No 'Show More' button found, all products may be loaded")
                    break
                
                # Check if button is visible and clickable
                try:
                    is_visible = await show_more_button.is_visible()
                    is_enabled = await show_more_button.is_enabled()
                    
                    if not is_visible or not is_enabled:
                        print("'Show More' button is not clickable, stopping")
                        break
                    
                    # Click the button
                    print(f"Clicking 'Show More' button (attempt {attempts + 1})")
                    await show_more_button.click()
                    
                    # Wait for new content to load with shorter timeout
                    await page.wait_for_timeout(2000)
                    try:
                        await page.wait_for_load_state('domcontentloaded', timeout=10000)
                    except:
                        print("Warning: Load state timeout, continuing...")
                    
                    attempts += 1
                    
                except Exception as e:
                    print(f"Error clicking 'Show More' button: {e}")
                    break
                
            except Exception as e:
                print(f"Error handling 'Show More' button: {e}")
                break
        
        print(f"Finished handling 'Show More' button after {attempts} attempts")
    
    def _check_for_next_page(self, soup: BeautifulSoup, current_page: int) -> bool:
        """Check if there's a next page available"""
        # Look for pagination elements
        pagination_selectors = [
            '.pagination',
            '.page-numbers',
            '.pager',
            '[class*="pagination"]',
            '[class*="page"]',
            '.woocommerce-pagination'
        ]
        
        for selector in pagination_selectors:
            pagination = soup.select_one(selector)
            if pagination:
                # Look for next button or page numbers
                next_buttons = pagination.find_all(['a', 'button'], string=re.compile(r'next|შემდეგი|>', re.I))
                if next_buttons:
                    for button in next_buttons:
                        if 'disabled' not in button.get('class', []):
                            return True
                
                # Look for page numbers higher than current page
                page_links = pagination.find_all('a', href=True)
                for link in page_links:
                    href = link.get('href', '')
                    if f'paged={current_page + 1}' in href or f'page/{current_page + 1}' in href:
                        return True
        
        # If no pagination found, assume there might be more pages if we found products
        return True
    
    def _extract_products_from_page(self, soup: BeautifulSoup, page_num: int) -> List[Product]:
        """Extract product information from a single page"""
        products = []
        
        # Try multiple selectors to find product containers
        product_containers = []
        
        # Try different possible selectors for product containers based on Roniko.ge structure
        selectors_to_try = [
            '.product',
            '.woocommerce-loop-product__link',
            '.product-item',
            '.product-card', 
            'div[class*="product"]',
            'div[class*="item"]',
            'div[class*="card"]',
            '.catalog-item',
            '.goods-item',
            'article[class*="product"]'
        ]
        
        for selector in selectors_to_try:
            containers = soup.select(selector)
            if containers:
                product_containers = containers
                print(f"Found {len(containers)} products using selector: {selector}")
                break
        
        if not product_containers:
            print(f"No product containers found on page {page_num}")
            # Debug: print page structure
            print("Page structure debug:")
            all_divs = soup.find_all('div', class_=True)
            for div in all_divs[:10]:  # Show first 10 divs with classes
                print(f"  div class: {div.get('class')}")
            return products
        
        for i, container in enumerate(product_containers):
            try:
                product = self._extract_single_product(container, page_num, i)
                if product:
                    products.append(product)
            except Exception as e:
                print(f"Error extracting product {i} on page {page_num}: {e}")
                continue
        
        return products
    
    def _extract_single_product(self, container, page_num: int, index: int) -> Optional[Product]:
        """Extract information from a single product container"""
        try:
            # Product name - try multiple selectors
            name_elem = None
            name_selectors = [
                'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
                'a[class*="title"]',
                'a[class*="name"]', 
                'div[class*="title"]',
                'div[class*="name"]',
                'span[class*="title"]',
                'span[class*="name"]',
                '.product-title',
                '.product-name',
                '.item-title',
                '.item-name',
                '.woocommerce-loop-product__title'
            ]
            
            for selector in name_selectors:
                name_elem = container.select_one(selector)
                if name_elem and name_elem.get_text(strip=True):
                    break
            
            if not name_elem:
                return None
            name = name_elem.get_text(strip=True)
            
            # Product URL
            link_elem = container.find('a', href=True)
            product_url = link_elem['href'] if link_elem else ""
            if product_url and not product_url.startswith('http'):
                product_url = self.base_url + product_url
            
            # Image URL - comprehensive extraction
            img_elem = container.find('img')
            image_url = None
            
            if img_elem:
                # Try multiple image attributes in order of preference
                image_attrs = [
                    'src', 'data-src', 'data-lazy', 'data-original', 
                    'data-lazy-src', 'data-srcset', 'data-lazy-srcset',
                    'data-src-original', 'data-original-src'
                ]
                
                for attr in image_attrs:
                    if img_elem.get(attr):
                        image_url = img_elem.get(attr)
                        # Extract URL from srcset if needed
                        if 'srcset' in attr and ',' in image_url:
                            image_url = image_url.split(',')[0].strip().split(' ')[0]
                        break
                
                # If still no image found, try to extract from style attribute
                if not image_url and img_elem.get('style'):
                    style = img_elem.get('style')
                    url_match = re.search(r'url\(["\']?([^"\']+)["\']?\)', style)
                    if url_match:
                        image_url = url_match.group(1)
                
                # Ensure absolute URL
                if image_url and not image_url.startswith('http'):
                    image_url = self.base_url + image_url
                
                # Validate image URL
                if image_url and ('placeholder' in image_url.lower() or 'no-image' in image_url.lower()):
                    image_url = None
            
            # If no valid image found, skip this product
            if not image_url:
                return None
            
            # Price extraction - try multiple selectors
            price_elem = None
            price_selectors = [
                'div[class*="price"]',
                'span[class*="price"]',
                'span[class*="cost"]',
                'span[class*="amount"]', 
                '.price',
                '.cost',
                '.amount',
                '.product-price',
                '.item-price',
                '.woocommerce-Price-amount',
                '.woocommerce-price'
            ]
            
            for selector in price_selectors:
                price_elem = container.select_one(selector)
                if price_elem and price_elem.get_text(strip=True):
                    break
            
            if not price_elem:
                return None
                
            # Extract numeric price
            price_text = price_elem.get_text(strip=True)
            original_price_elem = None
            
            # Check if there are multiple prices (current and original)
            if '₾' in price_text and price_text.count('₾') >= 2:
                # Extract both prices using regex to find numbers before ₾
                prices = re.findall(r'([\d.,]+)\s*₾', price_text)
                if len(prices) >= 2:
                    try:
                        # First price is current price, second is original
                        current_price = float(prices[0].replace(',', '.'))
                        original_price = float(prices[1].replace(',', '.'))
                        price = current_price
                        # Create a mock element for original price
                        class MockElement:
                            def get_text(self, strip=True):
                                return f"{original_price} ₾"
                        original_price_elem = MockElement()
                    except Exception as e:
                        print(f"DEBUG: Error parsing prices: {e}")
                        price = self._extract_price(price_text)
            else:
                price = self._extract_price(price_text)
            
            # If price is still 0, try to extract from the first number in the text
            if price == 0.0 and price_text:
                numbers = re.findall(r'[\d.,]+', price_text)
                if numbers:
                    try:
                        price = float(numbers[0].replace(',', '.'))
                    except:
                        pass
            
            # Original price - try multiple selectors
            if not original_price_elem:
                original_price_selectors = [
                    'span[class*="price-old"]', 
                    'span[class*="original"]',
                    'span[class*="was"]', 
                    'span[class*="before"]',
                    'del', 's', 'strike',
                    '.old-price',
                    '.original-price',
                    '.woocommerce-Price-amount.amount'
                ]
                
                for selector in original_price_selectors:
                    original_price_elem = container.select_one(selector)
                    if original_price_elem and original_price_elem.get_text(strip=True):
                        break
            
            # Set original price
            if not original_price_elem:
                original_price = price
            else:
                original_price_text = original_price_elem.get_text(strip=True)
                original_price = self._extract_price(original_price_text)
            
            # Calculate discount percentage
            discount_percentage = 0
            if original_price > price and original_price > 0:
                discount_percentage = int(((original_price - price) / original_price) * 100)
            
            # Also try to find discount percentage in the HTML
            discount_elem = container.find(string=re.compile(r'-\d+%'))
            if discount_elem:
                discount_match = re.search(r'-(\d+)%', discount_elem)
                if discount_match:
                    discount_percentage = int(discount_match.group(1))
            
            # Category (try to extract from breadcrumbs or product info)
            category = "Sunglasses"  # Default for Roniko.ge
            category_elem = container.find('span', class_='category') or container.find('div', class_='category')
            if category_elem:
                category = category_elem.get_text(strip=True)
            
            # Description
            description = name  # Use name as description if no specific description found
            desc_elem = container.find('p', class_='description') or container.find('div', class_='description')
            if desc_elem:
                description = desc_elem.get_text(strip=True)
            
            # Stock quantity - look for stock information
            stock_quantity = None
            stock_elem = container.find('span', string=re.compile(r'stock|ნაშთი|quantity', re.I))
            if stock_elem:
                stock_text = stock_elem.get_text(strip=True)
                stock_match = re.search(r'(\d+)', stock_text)
                if stock_match:
                    stock_quantity = int(stock_match.group(1))
            else:
                # Try to find stock info in the product title or description
                full_text = container.get_text()
                stock_match = re.search(r'(stock|ნაშთი)[:\s]*(\d+)', full_text, re.I)
                if stock_match:
                    stock_quantity = int(stock_match.group(2))
            
            # Generate unique ID
            product_id = f"roniko_{page_num}_{index}_{hash(name) % 10000}"
            
            return Product(
                id=product_id,
                name=name,
                price=price,
                original_price=original_price,
                discount_percentage=discount_percentage,
                category=category,
                image_url=image_url,
                description=description,
                stock_quantity=stock_quantity,
                product_url=product_url,
                scraped_at=datetime.now()
            )
            
        except Exception as e:
            print(f"Error extracting product details: {e}")
            return None
    
    def _extract_price(self, price_text: str) -> float:
        """Extract numeric price from text"""
        if not price_text:
            return 0.0
            
        # Remove currency symbols and extract numbers
        price_clean = re.sub(r'[^\d.,]', '', price_text)
        
        # Handle Georgian number format (e.g., "1.399.00" -> "1399.00")
        if price_clean.count('.') > 1:
            # Split by dots and reconstruct
            parts = price_clean.split('.')
            if len(parts) == 3:  # Format like "1.399.00"
                # Join first two parts as integer, last as decimal
                price_clean = ''.join(parts[:-1]) + '.' + parts[-1]
            else:
                # Take the last dot as decimal separator
                price_clean = ''.join(parts[:-1]) + '.' + parts[-1]
        else:
            price_clean = price_clean.replace(',', '.')
        
        try:
            return float(price_clean)
        except ValueError:
            return 0.0

# Example usage
async def main():
    scraper = RonikoScraper()
    result = await scraper.scrape_products(max_pages=3)
    print(f"Scraped {result.total_products} products from {result.total_pages} pages")
    
    for product in result.products[:5]:  # Show first 5 products
        print(f"- {product.name}: {product.price}₾ (was {product.original_price}₾, -{product.discount_percentage}%)")

if __name__ == "__main__":
    asyncio.run(main())
