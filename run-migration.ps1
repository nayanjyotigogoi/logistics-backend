Write-Host "🔧 Running Database Migration..." -ForegroundColor Green

Write-Host "📋 Step 1: Running migrations..." -ForegroundColor Yellow
npm run migration:run

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Migration completed successfully!" -ForegroundColor Green
    
    Write-Host "📋 Step 2: Running seeds..." -ForegroundColor Yellow
    npm run seed:run
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Seeds completed successfully!" -ForegroundColor Green
        Write-Host "🎉 Database setup complete! You can now start the server with: npm run start:dev" -ForegroundColor Cyan
    } else {
        Write-Host "❌ Seed failed!" -ForegroundColor Red
    }
} else {
    Write-Host "❌ Migration failed!" -ForegroundColor Red
}

Write-Host "Press any key to continue..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
