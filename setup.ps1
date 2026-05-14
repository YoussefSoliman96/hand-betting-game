#  Stack Guard - Quick Setup Script (PowerShell)
# This script helps new developers get started quickly

Write-Host " Welcome to Stack Guard Setup!" -ForegroundColor Green
Write-Host "=================================" -ForegroundColor Green
Write-Host ""

# Check if Node.js is installed
if (-not (Get-Command "node" -ErrorAction SilentlyContinue)) {
    Write-Host " Node.js is not installed" -ForegroundColor Red
    Write-Host "Please install Node.js from https://nodejs.org" -ForegroundColor Yellow
    exit 1
} else {
    $nodeVersion = node --version
    Write-Host " Node.js $nodeVersion found" -ForegroundColor Green
}

# Check if pnpm is installed, if not install it
if (-not (Get-Command "pnpm" -ErrorAction SilentlyContinue)) {
    Write-Host " Installing pnpm package manager..." -ForegroundColor Yellow
    npm install -g pnpm
    if ($LASTEXITCODE -eq 0) {
        Write-Host " pnpm installed successfully" -ForegroundColor Green
    } else {
        Write-Host " Failed to install pnpm, falling back to npm" -ForegroundColor Yellow
    }
} else {
    $pnpmVersion = pnpm --version
    Write-Host " pnpm $pnpmVersion found" -ForegroundColor Green
}

# Check if Git is initialized
if (-not (Test-Path ".git")) {
    Write-Host " Initializing Git repository..." -ForegroundColor Yellow
    git init
    Write-Host " Git repository initialized" -ForegroundColor Green
    Write-Host ""
} else {
    Write-Host " Git repository already exists" -ForegroundColor Green
}

# Check if .env.local exists
if (-not (Test-Path ".env.local")) {
    Write-Host " Setting up environment variables..." -ForegroundColor Yellow
    if (Test-Path ".env.local.example") {
        Copy-Item ".env.local.example" ".env.local"
        Write-Host " Created .env.local from template" -ForegroundColor Green
        Write-Host "  IMPORTANT: Please edit .env.local with your actual values!" -ForegroundColor Red
        Write-Host ""
    } else {
        Write-Host " .env.local.example not found" -ForegroundColor Red
        exit 1
    }
} else {
    Write-Host " .env.local already exists" -ForegroundColor Green
}

# Check if dependencies are installed
if (-not (Test-Path "node_modules")) {
    Write-Host " Installing dependencies..." -ForegroundColor Yellow
    if (Get-Command "pnpm" -ErrorAction SilentlyContinue) {
        pnpm install
    } elseif (Get-Command "npm" -ErrorAction SilentlyContinue) {
        npm install
    } else {
        Write-Host " Please install Node.js and npm/pnpm first" -ForegroundColor Red
        exit 1
    }
    Write-Host " Dependencies installed" -ForegroundColor Green
} else {
    Write-Host " Dependencies already installed" -ForegroundColor Green
}

Write-Host ""
Write-Host " Setup complete!" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "1. Edit .env.local with your Firebase and API keys"
Write-Host "2. Create a GitHub repository and connect it:"
Write-Host "   git remote add origin https://github.com/yourusername/your-repo.git"
Write-Host "   git add ."
Write-Host "   git commit -m 'Initial commit'"
Write-Host "   git push -u origin main"
Write-Host "3. Follow the SETUP.md guide for detailed instructions"
Write-Host "4. Run 'pnpm dev' to start the development server"
Write-Host ""
Write-Host " Need help? Check out:" -ForegroundColor Cyan
Write-Host "   - SETUP.md for detailed setup instructions"
Write-Host "   - README.md for project documentation"
Write-Host ""
