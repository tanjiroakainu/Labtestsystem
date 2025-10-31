#!/bin/bash

# This is a Mac .command file - double click to run!

clear
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  🚀 Lab Test Appointment System - Easy Push to GitHub"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "Hi! I'll help you push your code to GitHub step by step."
echo ""
echo "📦 What we're pushing:"
echo "   • Complete Lab Test Appointment System"
echo "   • All 37+ files"
echo "   • 3 commits ready"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Open GitHub token page
echo "📝 STEP 1: Creating GitHub Token"
echo ""
echo "Opening GitHub in your browser..."
echo ""
open "https://github.com/settings/tokens/new?scopes=repo&description=Lab%20Test%20Appointment%20System"

sleep 3

echo "════════════════════════════════════════════════════════════════════════"
echo "  In the browser that just opened:"
echo "════════════════════════════════════════════════════════════════════════"
echo ""
echo "  1. ✅ Make sure you're logged in as: tanjiroakainu"
echo "  2. ✅ If not logged in, login first"
echo "  3. ✅ Token name: 'Lab Test Appointment System'"
echo "  4. ✅ Expiration: Choose 90 days or 'No expiration'"
echo "  5. ✅ Check the box: 'repo' (Full control)"
echo "  6. ✅ Scroll down and click 'Generate token'"
echo "  7. ✅ COPY the token (starts with 'ghp_...')"
echo ""
echo "════════════════════════════════════════════════════════════════════════"
echo ""
read -p "Press Enter when you have copied your token from GitHub..."

echo ""
echo "📤 STEP 2: Enter Your Token"
echo ""
echo "Paste your token here (it will be hidden for security):"
read -sp "Token: " TOKEN
echo ""
echo ""

if [ -z "$TOKEN" ]; then
    echo "❌ Token is empty. Please try again."
    echo ""
    read -p "Press Enter to exit..."
    exit 1
fi

echo ""
echo "⏳ STEP 3: Pushing to GitHub..."
echo "This may take a moment..."
echo ""

cd /Users/macbookpro/Desktop/system

# Configure git
git config user.name "Raminder Jangao" 2>/dev/null
git config user.email "raminderjangao@github.com" 2>/dev/null

# Set remote with token
git remote set-url origin "https://${TOKEN}@github.com/tanjiroakainu/Labtestsystem.git"

# Push
echo "Uploading your code..."
if git push -u origin main 2>&1; then
    # Success!
    echo ""
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo "  ✅ SUCCESS! Your code is now on GitHub!"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo ""
    echo "📍 View your repository:"
    echo "   https://github.com/tanjiroakainu/Labtestsystem"
    echo ""
    
    # Remove token from URL for security
    git remote set-url origin "https://github.com/tanjiroakainu/Labtestsystem.git"
    
    # Try to save credentials
    echo "$TOKEN" | git credential-osxkeychain store <<EOF 2>/dev/null
protocol=https
host=github.com
username=tanjiroakainu
password=$TOKEN
EOF
    
    echo "🚀 Next Step: Deploy to Vercel"
    echo ""
    echo "   1. Visit: https://vercel.com"
    echo "   2. Click 'Sign Up' or 'Login'"
    echo "   3. Choose 'Continue with GitHub'"
    echo "   4. Click 'Add New Project'"
    echo "   5. Import: tanjiroakainu/Labtestsystem"
    echo "   6. Click 'Deploy'"
    echo ""
    echo "Your app will be live in minutes! 🎉"
else
    echo ""
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo "  ❌ Push Failed"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo ""
    echo "Possible issues:"
    echo "  • Token might be incorrect - double check you copied it fully"
    echo "  • Token might not have 'repo' permission - make sure you checked it"
    echo "  • You might not be logged into GitHub"
    echo ""
    echo "Try again:"
    echo "  1. Make sure you copied the ENTIRE token"
    echo "  2. Check that token has 'repo' scope"
    echo "  3. Run this script again"
    echo ""
    
    # Clean up
    git remote set-url origin "https://github.com/tanjiroakainu/Labtestsystem.git"
fi

echo ""
read -p "Press Enter to close..."
open "https://github.com/tanjiroakainu/Labtestsystem" 2>/dev/null

