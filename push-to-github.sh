#!/bin/bash

echo "🚀 GitHub Push Helper - Lab Test Appointment System"
echo "=================================================="
echo ""
echo "📝 Follow these steps:"
echo ""
echo "1. A browser window should have opened to GitHub token creation"
echo "2. If not, visit: https://github.com/settings/tokens/new"
echo "3. Login to GitHub (username: tanjiroakainu)"
echo "4. Token name: 'Lab Test Appointment System'"
echo "5. Expiration: Choose 90 days or No expiration"
echo "6. Check ✅ 'repo' scope (Full control of private repositories)"
echo "7. Click 'Generate token' at the bottom"
echo "8. COPY the token (it starts with 'ghp_...')"
echo ""
echo "=================================================="
read -p "Press Enter when you have your token copied..."

echo ""
echo "Now I'll push your code..."
echo "When prompted:"
echo "  Username: tanjiroakainu"
echo "  Password: Paste your token (NOT your GitHub password)"
echo ""
read -p "Press Enter to start pushing..."

cd /Users/macbookpro/Desktop/system
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ SUCCESS! Your code has been pushed to GitHub!"
    echo ""
    echo "📍 Repository: https://github.com/tanjiroakainu/Labtestsystem"
    echo ""
    echo "🎉 Next step: Deploy to Vercel!"
    echo "   1. Go to https://vercel.com"
    echo "   2. Sign in with GitHub"
    echo "   3. Import repository: tanjiroakainu/Labtestsystem"
    echo "   4. Click Deploy"
else
    echo ""
    echo "❌ Push failed. Make sure:"
    echo "   - You copied the token correctly"
    echo "   - The token has 'repo' scope"
    echo "   - You're using the token as password (not your GitHub password)"
    echo ""
    echo "Try running this script again or use:"
    echo "   git push -u origin main"
fi

