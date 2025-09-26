#!/usr/bin/env python3
"""
Debug script to inspect price structure on Mihouse.ge
"""

import asyncio
from playwright.async_api import async_playwright
from bs4 import BeautifulSoup

async def debug_prices():
    """Debug the price structure to understand how discounts are displayed"""
    print("🔍 Debugging Mihouse.ge price structure...")
    print("=" * 60)
    
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=False)
        context = await browser.new_context(
            user_agent='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
        )
        
        try:
            page = await context.new_page()
            
            # Navigate to the special offers page
            url = "https://mihouse.ge/index.php?route=product/special&limit=100&page=1"
            print(f"🌐 Navigating to: {url}")
            
            await page.goto(url, wait_until='networkidle')
            await page.wait_for_timeout(3000)
            
            # Get page content
            content = await page.content()
            soup = BeautifulSoup(content, 'html.parser')
            
            print("📄 Page loaded successfully!")
            print("=" * 60)
            
            # Find all price elements
            price_elements = soup.select('div.product__price')
            print(f"💰 Found {len(price_elements)} price elements")
            
            # Show first 10 price elements
            for i, price_elem in enumerate(price_elements[:10]):
                price_text = price_elem.get_text(strip=True)
                print(f"{i+1}. Price text: '{price_text}'")
                
                # Look for discount indicators
                parent = price_elem.parent
                if parent:
                    parent_text = parent.get_text(strip=True)
                    if 'ნაშთი' in parent_text:
                        print(f"   Parent contains 'ნაშთი' (stock)")
                    
                    # Look for discount percentage
                    discount_match = re.search(r'-(\d+)%', parent_text)
                    if discount_match:
                        print(f"   Found discount: -{discount_match.group(1)}%")
                
                print()
            
            print("=" * 60)
            
            # Look for discount percentage elements
            print("📉 Looking for discount percentage elements...")
            discount_selectors = [
                'span[class*="discount"]',
                'div[class*="discount"]',
                'span[class*="sale"]',
                'div[class*="sale"]',
                'span[class*="off"]',
                'div[class*="off"]'
            ]
            
            for selector in discount_selectors:
                elements = soup.select(selector)
                if elements:
                    print(f"✅ Found {len(elements)} elements with selector: {selector}")
                    for elem in elements[:3]:
                        print(f"   Text: '{elem.get_text(strip=True)}'")
                        print(f"   Classes: {elem.get('class', [])}")
                else:
                    print(f"❌ No elements found with selector: {selector}")
            
            print("=" * 60)
            
            # Look for any elements containing percentage signs
            print("🔍 Looking for percentage signs...")
            all_elements = soup.find_all(text=re.compile(r'%'))
            for elem in all_elements[:10]:
                print(f"   Text with %: '{elem.strip()}'")
            
            print("=" * 60)
            print("🎯 Price structure debug complete!")
            
        except Exception as e:
            print(f"❌ Error during debugging: {e}")
            import traceback
            traceback.print_exc()
        
        finally:
            await browser.close()

if __name__ == "__main__":
    import re
    asyncio.run(debug_prices())
