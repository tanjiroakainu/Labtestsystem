#!/bin/bash

clear
echo "🚀 Push Lab Test Appointment System to GitHub"
echo "=============================================="
echo ""
echo "📦 Ready to push:"
echo "   • 3 commits"
echo "   • 37+ files"
echo "   • Complete system"
echo ""
echo "🔐 You need a GitHub Personal Access Token"
echo ""
echo "If you don't have a token yet:"
echo "1. Visit: https://github.com/settings/tokens/new"
echo "2. Login as: tanjiroakainu"
echo "3. Name: 'Lab Test Appointment System'"
echo "4. Check ✅ 'repo' scope"
echo "5. Generate and COPY the token"
echo ""
read -p "Have you created and copied your token? (y/n): " hasToken

if [ "$hasToken" != "y" ] && [ "$hasToken" != "Y" ]; then
    echo ""
    echo "Opening GitHub token creation page..."
    open "https://github.com/settings/tokens/new?scopes=repo&description=Lab%20Test%20Appointment"
    echo ""
    echo "After creating your token, run this script again."
    exit 0
fi

echo ""
echo "📝 Enter your GitHub Personal Access Token:"
echo "(It will be hidden for security)"
read -sp "Token: " token
echo ""

if [ -z "$token" ]; then
    echo "❌ Token cannot be empty!"
    exit 1
fi

echo ""
echo "📤 Pushing to GitHub..."
echo ""

cd /Users/macbookpro/Desktop/system

# Temporarily set remote URL with token
git remote set-url origin "https://${token}@github.com/tanjiroakainu/Labtestsystem.git"

# Push
git push -u origin main
pushResult=$?

# Remove token from URL for security
git remote set-url origin "https://github.com/tanjiroakainu/Labtestsystem.git"

if [ $pushResult -eq 0 ]; then
    echo ""
    echo "✅ SUCCESS! Your code is on GitHub!"
    echo ""
    echo "📍 Repository: https://github.com/tanjiroakainu/Labtestsystem"
    echo ""
    echo "🚀 Next step: Deploy to Vercel"
    echo "   Visit: https://vercel.com"
    echo "   Import: tanjiroakainu/Labtestsystem"
    echo ""
    
    # Store credentials in keychain for future use
    echo "$token" | git credential-osxkeychain store <<EOF
protocol=https
host=github.com
username=tanjiroakainu
password=$token
EOF
    
    echo "✅ Credentials saved for future use"
else
    echo ""
    echo "❌ Push failed!"
    echo ""
    echo "Possible issues:"
    echo "  • Token is incorrect or expired"
    echo "  • Token doesn't have 'repo' scope"
    echo "  • Repository access issue"
    echo ""
    echo "Try again or check: https://github.com/tanjiroakainu/Labtestsystem"
fi

