
$projectPath = $PSScriptRoot

$backendPath = Join-Path $projectPath "backend"
$mobilePath = Join-Path $projectPath "mobile"

Write-Host "Demarrage de SmartParking..." -ForegroundColor Green

# Lancer Backend
Start-Process powershell.exe -ArgumentList @(
    "-NoExit",
    "-Command",
    "Set-Location -LiteralPath '$backendPath'; npm start"
)

# Attendre le demarrage du Backend
Start-Sleep -Seconds 5

# Lancer Frontend
Start-Process powershell.exe -ArgumentList @(
    "-NoExit",
    "-Command",
    "Set-Location -LiteralPath '$mobilePath'; npx expo start --lan --port 8081"
)

Write-Host "SmartParking demarre !" -ForegroundColor Green
