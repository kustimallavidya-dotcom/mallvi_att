@echo off
echo.
echo ===================================
echo  Akhada App - GitHub Push Script
echo ===================================
echo.

cd /d "C:\Users\Admin\.gemini\antigravity-ide\scratch\akhada-app"

echo [1/5] Git initialize kartoy...
git init

echo [2/5] User configure kartoy...
git config user.email "kustimallavidya@gmail.com"
git config user.name "kustimallavidya-dotcom"

echo [3/5] Files add kartoy...
git add .

echo [4/5] Commit kartoy...
git commit -m "Initial commit - Complete Akhada Management PWA"

echo [5/5] GitHub la push kartoy...
git branch -M main
git remote add origin https://github.com/kustimallavidya-dotcom/akhada-management-app.git
git push -u origin main

echo.
echo ===================================
echo  Done! GitHub la push zale! 
echo  https://github.com/kustimallavidya-dotcom/akhada-management-app
echo ===================================
echo.
pause
