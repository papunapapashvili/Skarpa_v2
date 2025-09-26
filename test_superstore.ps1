# Test Superstore scraper
Write-Host "Testing Superstore scraper..." -ForegroundColor Green
Set-Location backend
python quick_test_superstore.py
Write-Host "Test completed." -ForegroundColor Green
Read-Host "Press Enter to continue"
