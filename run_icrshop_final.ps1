# Run ICRShop scraper and save to icrshop_products.json
Write-Host "Starting ICRShop scraper..." -ForegroundColor Green
Set-Location backend
python scrape_icrshop_products.py
Write-Host "Scraping completed. Check icrshop_products.json for results." -ForegroundColor Green
Read-Host "Press Enter to continue"
