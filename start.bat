@echo off
REM AvrilWriters Payment System - Quick Start Script (Windows)
REM This script sets up and starts the payment system server

echo.
echo ================================
echo AvrilWriters Payment System
echo Quick Start Script
echo ================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [X] Node.js is not installed
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo [OK] Node.js version: %NODE_VERSION%
echo.

REM Check if npm is installed
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [X] npm is not installed
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i
echo [OK] npm version: %NPM_VERSION%
echo.

REM Check if .env file exists
if not exist ".env" (
    echo [!] .env file not found
    echo Creating .env from template...
    
    if exist ".env.example" (
        copy .env.example .env
        echo [OK] .env file created from .env.example
        echo.
        echo Please edit .env and add your credentials:
        echo    - PAYPAL_CLIENT_ID
        echo    - PAYPAL_CLIENT_SECRET
        echo    - EMAIL_USER
        echo    - EMAIL_PASSWORD
        echo.
    ) else (
        echo [X] .env.example not found
        pause
        exit /b 1
    )
)

REM Check if node_modules exists
if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
    echo [OK] Dependencies installed
    echo.
)

REM Check if downloads directory exists
if not exist "downloads" (
    echo Creating downloads directory...
    mkdir downloads
    echo [OK] Downloads directory created
    echo.
)

echo Starting AvrilWriters Payment Server...
echo.
echo Server will run on: http://localhost:3000
echo Payment page: http://localhost:3000/payment.html
echo My Orders: http://localhost:3000/my-orders.html
echo.
echo Press Ctrl+C to stop the server
echo.

REM Start the server
call npm start
pause
