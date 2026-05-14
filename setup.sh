#!/bin/bash

# 🚀 Stack Guard - Quick Setup Script (Bash)
# This script helps new developers get started quickly

echo "🚀 Welcome to Stack Guard Setup!"
echo "================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed"
    echo "Please install Node.js from https://nodejs.org"
    exit 1
else
    NODE_VERSION=$(node --version)
    echo "✅ Node.js $NODE_VERSION found"
fi

# Check if pnpm is installed, if not install it
if ! command -v pnpm &> /dev/null; then
    echo "📦 Installing pnpm package manager..."
    npm install -g pnpm
    if [ $? -eq 0 ]; then
        echo "✅ pnpm installed successfully"
    else
        echo "⚠️ Failed to install pnpm, falling back to npm"
    fi
else
    PNPM_VERSION=$(pnpm --version)
    echo "✅ pnpm $PNPM_VERSION found"
fi

# Check if Git is initialized
if [ ! -d ".git" ]; then
    echo "📦 Initializing Git repository..."
    git init
    echo "✅ Git repository initialized"
    echo ""
else
    echo "✅ Git repository already exists"
fi

# Check if .env.local exists
if [ ! -f ".env.local" ]; then
    echo "📋 Setting up environment variables..."
    if [ -f ".env.local.example" ]; then
        cp .env.local.example .env.local
        echo "✅ Created .env.local from template"
        echo "⚠️  IMPORTANT: Please edit .env.local with your actual values!"
        echo ""
    else
        echo "❌ .env.local.example not found"
        exit 1
    fi
else
    echo "✅ .env.local already exists"
fi

# Check if dependencies are installed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    if command -v pnpm &> /dev/null; then
        pnpm install
    elif command -v npm &> /dev/null; then
        npm install
    else
        echo "❌ Please install Node.js and npm/pnpm first"
        exit 1
    fi
    echo "✅ Dependencies installed"
else
    echo "✅ Dependencies already installed"
fi

echo ""
echo "🎉 Setup complete!"
echo ""
echo "Next steps:"
echo "1. Edit .env.local with your Firebase and API keys"
echo "2. Create a GitHub repository and connect it:"
echo "   git remote add origin https://github.com/yourusername/your-repo.git"
echo "   git add ."
echo "   git commit -m 'Initial commit'"
echo "   git push -u origin main"
echo "3. Follow the SETUP.md guide for detailed instructions"
echo "4. Run 'pnpm dev' (or 'npm run dev') to start the development server"
echo ""
echo "📚 Need help? Check out:"
echo "   - SETUP.md for detailed setup instructions"
echo "   - README.md for project documentation"
echo ""
