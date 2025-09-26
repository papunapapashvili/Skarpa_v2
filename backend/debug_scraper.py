#!/usr/bin/env python3
"""
Debug script to inspect Mihouse.ge HTML structure
"""

import asyncio
from playwright.async_api import async_playwright
from bs4 import BeautifulSoup

async def debug_page_structure():
    """Debug the page structure to understand the HTML layout"""
    print("🔍 Debugging Mihouse.ge page structure...")
    print("=" * 60)
    
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=False)  # Run in visible mode for debugging
        context = await browser.new_context(
            user_agent='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
        )
        
        try:
            page = await context.new_page()
            
            # Navigate to the special offers page
            url = "https://mihouse.ge/index.php?route=product/special&limit=100&page=1"
            print(f"🌐 Navigating to: {url}")
            
            await page.goto(url, wait_until='networkidle')
            
            # Wait a bit for content to load
            await page.wait_for_timeout(3000)
            
            # Get page content
            content = await page.content()
            soup = BeautifulSoup(content, 'html.parser')
            
            print("📄 Page loaded successfully!")
            print("=" * 60)
            
            # Check for common product container patterns
            print("🔍 Looking for product containers...")
            
            # Try different selectors
            selectors_to_check = [
                'div[class*="product"]',
                'div[class*="item"]',
                'div[class*="thumb"]',
                'div[class*="card"]',
                'div[class*="layout"]',
                'div[class*="grid"]',
                'div[class*="list"]'
            ]
            
            for selector in selectors_to_check:
                elements = soup.select(selector)
                if elements:
                    print(f"✅ Found {len(elements)} elements with selector: {selector}")
                    if len(elements) > 0:
                        print(f"   First element classes: {elements[0].get('class', [])}")
                        print(f"   First element tag: {elements[0].name}")
                else:
                    print(f"❌ No elements found with selector: {selector}")
            
            print("=" * 60)
            
            # Look for price elements
            print("💰 Looking for price elements...")
            price_selectors = [
                'span[class*="price"]',
                'div[class*="price"]',
                'span[class*="cost"]',
                'span[class*="amount"]',
                '.price'
            ]
            
            for selector in price_selectors:
                elements = soup.select(selector)
                if elements:
                    print(f"✅ Found {len(elements)} price elements with selector: {selector}")
                    if len(elements) > 0:
                        print(f"   First price text: '{elements[0].get_text(strip=True)}'")
                        print(f"   First price classes: {elements[0].get('class', [])}")
                else:
                    print(f"❌ No price elements found with selector: {selector}")
            
            print("=" * 60)
            
            # Look for product names/titles
            print("📝 Looking for product names...")
            name_selectors = [
                'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
                'a[class*="name"]', 'a[class*="title"]',
                'div[class*="name"]', 'div[class*="title"]',
                'span[class*="name"]', 'span[class*="title"]'
            ]
            
            for selector in name_selectors:
                elements = soup.select(selector)
                if elements:
                    print(f"✅ Found {len(elements)} name elements with selector: {selector}")
                    if len(elements) > 0:
                        print(f"   First name text: '{elements[0].get_text(strip=True)[:100]}...'")
                        print(f"   First name classes: {elements[0].get('class', [])}")
                else:
                    print(f"❌ No name elements found with selector: {selector}")
            
            print("=" * 60)
            
            # Save HTML for manual inspection
            with open("debug_page.html", "w", encoding="utf-8") as f:
                f.write(content)
            print("💾 Page HTML saved to 'debug_page.html' for manual inspection")
            
            # Look for any divs with classes that might contain products
            print("🔍 All divs with classes (first 20):")
            all_divs = soup.find_all('div', class_=True)
            for i, div in enumerate(all_divs[:20]):
                classes = div.get('class', [])
                text_preview = div.get_text(strip=True)[:50] + "..." if div.get_text(strip=True) else "No text"
                print(f"  {i+1}. classes: {classes} | text: '{text_preview}'")
            
            print("=" * 60)
            print("🎯 Debug complete! Check the output above to understand the page structure.")
            
        except Exception as e:
            print(f"❌ Error during debugging: {e}")
            import traceback
            traceback.print_exc()
        
        finally:
            await browser.close()

if __name__ == "__main__":
    asyncio.run(debug_page_structure())
