#!/bin/bash

# 🔐 CertVault Quick Start Guide
# This script helps set up the project for development

echo "========================================="
echo "  CertVault - Entra-ID Certificate Dashboard"
echo "========================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed"
    exit 1
fi

echo "✅ npm version: $(npm -v)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed"
echo ""

# Create .env.local if it doesn't exist
if [ ! -f .env.local ]; then
    echo "📝 Creating .env.local from .env.example..."
    cp .env.example .env.local
    echo "✅ Created .env.local"
    echo ""
    echo "📌 Note: Please update .env.local with your Entra-ID configuration"
else
    echo "✅ .env.local already exists"
fi

echo ""
echo "========================================="
echo "  Setup Complete! 🎉"
echo "========================================="
echo ""
echo "📚 Available Commands:"
echo ""
echo "   npm run dev          Start development server"
echo "   npm run build        Build for production"
echo "   npm run start        Start production server"
echo "   npm run lint         Run ESLint"
echo "   npm run type-check   Check TypeScript types"
echo ""
echo "🚀 To start development:"
echo ""
echo "   npm run dev"
echo ""
echo "Then open http://localhost:3000 in your browser"
echo ""
echo "📖 Documentation:"
echo ""
echo "   - README.md          Project overview"
echo "   - FEATURES.md        Feature guide"
echo "   - DEVELOPMENT.md     Developer guide"
echo "   - API_ROUTES.ts      API specifications"
echo ""
echo "Happy coding! 💻"
echo ""
