# Portable Environment Setup Script for Windows
# This script downloads a portable version of Node.js LTS, extracts it to the local workspace, and initializes client/server dependencies.

$ErrorActionPreference = "Stop"

Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "Setting up Portable Developer Environment" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan

# 1. Download Node.js Portable ZIP
$nodeVersion = "v20.15.0"
$zipUrl = "https://nodejs.org/dist/$nodeVersion/node-$nodeVersion-win-x64.zip"
$zipPath = Join-Path $PSScriptRoot "node-portable.zip"
$nodeDestDir = Join-Path $PSScriptRoot "node"

if (-not (Test-Path $nodeDestDir)) {
    Write-Host "Downloading Node.js $nodeVersion (this might take a minute)..." -ForegroundColor Yellow
    
    # Use curl.exe directly as it is much faster and bypasses PowerShell's web request progress overhead
    curl.exe -L -o $zipPath $zipUrl
    
    Write-Host "Extracting Node.js package..." -ForegroundColor Yellow
    Expand-Archive -Path $zipPath -DestinationPath $PSScriptRoot
    
    # Rename folder to standard name 'node'
    $extractedFolder = Join-Path $PSScriptRoot "node-$nodeVersion-win-x64"
    if (Test-Path $extractedFolder) {
        Rename-Item -Path $extractedFolder -NewName "node"
        Write-Host "Node.js successfully configured at: $nodeDestDir" -ForegroundColor Green
    } else {
        Write-Error "Failed to locate extracted Node.js folder at $extractedFolder"
    }
    
    # Clean up zip
    if (Test-Path $zipPath) {
        Remove-Item $zipPath
    }
} else {
    Write-Host "Node.js directory already exists, skipping download." -ForegroundColor Green
}

# Add local node directory to path for the duration of this setup script
$nodePath = Join-Path $PSScriptRoot "node"
$env:Path = "$nodePath;" + $env:Path

# Verify Node installation
try {
    $ver = & node -v
    Write-Host "Verified Node.js installation: $ver" -ForegroundColor Green
} catch {
    Write-Error "Failed to execute node.exe: $_"
}

# 2. Setup Client and Server folders
$serverDir = Join-Path $PSScriptRoot "server"
$clientDir = Join-Path $PSScriptRoot "client"

if (-not (Test-Path $serverDir)) {
    New-Item -ItemType Directory -Path $serverDir | Out-Null
    Write-Host "Created server directory" -ForegroundColor Yellow
}
if (-not (Test-Path $clientDir)) {
    New-Item -ItemType Directory -Path $clientDir | Out-Null
    Write-Host "Created client directory" -ForegroundColor Yellow
}

# 3. Create run scripts helper
$runServerScript = @"
`@echo off
SET PATH=%~dp0node;%PATH%
cd /d "%~dp0server"
node server.js
pause
"@

$runClientScript = @"
`@echo off
SET PATH=%~dp0node;%PATH%
cd /d "%~dp0client"
npm run dev
pause
"@

$runServerScript | Out-File -FilePath (Join-Path $PSScriptRoot "run-server.bat") -Encoding ASCII
$runClientScript | Out-File -FilePath (Join-Path $PSScriptRoot "run-client.bat") -Encoding ASCII

Write-Host "Created execution scripts: run-server.bat and run-client.bat" -ForegroundColor Green
Write-Host "Environment setup complete!" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Cyan
