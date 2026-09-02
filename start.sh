#!/bin/bash

# AvrilWriters Payment System - Quick Start Script
# This script sets up and starts the payment system server

echo "================================"
echo "AvrilWriters Payment System"
echo "Quick Start Script"
echo "================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed"
    exit 1
fi

echo "✅ npm version: $(npm --version)"
echo ""

# Check if .env file exists
if [ ! -f ".env" ]; then
    echo "⚠️  .env file not found"
    echo "Creating .env from template..."
    
    if [ -f ".env.example" ]; then
        cp .env.example .env
        echo "✅ .env file created from .env.example"
        echo ""
        echo "📝 Please edit .env and add your credentials:"
        echo "   - PAYPAL_CLIENT_ID"
        echo "   - PAYPAL_CLIENT_SECRET"
        echo "   - EMAIL_USER"
        echo "   - EMAIL_PASSWORD"
        echo ""
    else
        echo "❌ .env.example not found"
        exit 1
    fi
fi

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo "✅ Dependencies installed"
    echo ""
fi

# Check if downloads directory exists
if [ ! -d "downloads" ]; then
    echo "📁 Creating downloads directory..."
    mkdir -p downloads
    echo "✅ Downloads directory created"
    echo ""
fi

echo "🚀 Starting AvrilWriters Payment Server..."
echo ""
echo "Server will run on: http://localhost:3000"
echo "Payment page: http://localhost:3000/payment.html"
echo "My Orders: http://localhost:3000/my-orders.html"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

# Start the server
npm start
