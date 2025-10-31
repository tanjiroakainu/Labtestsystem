#!/bin/bash

clear
echo "🔐 GitHub Authentication Setup"
echo "==============================="
echo ""
echo "I'll help you authenticate and push to GitHub."
echo ""
echo "📋 Step 1: Getting your GitHub Personal Access Token"
echo ""
echo "Opening GitHub in your browser..."
open "https://github.com/settings/tokens/new?scopes=repo&description=Lab%20Test%20Appointment"

echo ""
echo "In the browser that just opened:"
echo "  ✅ Make sure you're logged in as: tanjiroakainu"
echo "  ✅ Token name: 'Lab Test Appointment System'"
echo "  ✅ Expiration: Choose your preference"
echo "  ✅ Check the 'repo' checkbox"
echo "  ✅ Click 'Generate token'"
echo "  ✅ COPY the token (starts with 'ghp_')"
echo ""
echo "⚠️  IMPORTANT: This token is your password - keep it secure!"
echo ""
read -p "Have you copied your token? Press Enter when ready..."

echo ""
echo "📝 Step 2: Enter your details"
echo ""
read -p "GitHub Username [tanjiroakainu]: " username
username=${username:-tanjiroakainu}

echo ""
read -sp "Paste your Personal Access Token: " token
echo ""

if [ -z "$token" ]; then
    echo "❌ Token cannot be empty. Please try again."
    exit 1
fi

echo ""
echo "🔧 Step 3: Configuring git with your credentials..."
echo ""

# Configure git user
cd /Users/macbookpro/Desktop/system
git config user.name "Raminder Jangao"
git config user.email "raminderjangao@github.com"

# Update remote URL with token (temporary for push)
git remote set-url origin "https://${username}:${token}@github.com/tanjiroakainu/Labtestsystem.git"

echo ""
echo "📤 Step 4: Pushing code to GitHub..."
echo ""

git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ SUCCESS! Your code has been pushed!"
    echo ""
    echo "🌐 Repository: https://github.com/tanjiroakainu/Labtestsystem"
    echo ""
    echo "🔐 Security Note: Removing token from git config..."
    # Remove token from remote URL for security
    git remote set-url origin "https://github.com/tanjiroakainu/Labtestsystem.git"
    
    # Store credentials in keychain for future use
    git credential-osxkeychain store <<EOF
protocol=https
host=github.com
username=${username}
password=${token}
EOF
    
    echo "✅ Credentials saved to macOS Keychain"
    echo ""
    echo "🚀 Next: Deploy to Vercel!"
    echo "   1. Visit: https://vercel.com"
    echo "   2. Sign in with GitHub"
    echo "   3. Import: tanjiroakainu/Labtestsystem"
    echo "   4. Deploy!"
else
    echo ""
    echo "❌ Push failed. Please check:"
    echo "   - Token is correct and has 'repo' scope"
    echo "   - You're logged into GitHub"
    echo "   - Repository exists and you have access"
    exit 1
fi

