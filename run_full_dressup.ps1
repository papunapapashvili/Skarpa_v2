# Run full Dressup scraper to fetch maximum products
Write-Host "Starting full Dressup scraper..." -ForegroundColor Green
Write-Host "This will scrape up to 20 pages of products..." -ForegroundColor Yellow
Set-Location backend
python scrape_dressup_products.py
Write-Host "Full scraping completed. Check dressup_products.json for results." -ForegroundColor Green
Read-Host "Press Enter to continue"
