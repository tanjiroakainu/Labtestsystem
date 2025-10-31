#!/bin/bash
# Quick GitHub Push Script
# Run this after creating your GitHub token

echo "🚀 Quick GitHub Push for Lab Test Appointment System"
echo "====================================================="
echo ""

# Open GitHub token page if not already done
echo "📝 Step 1: Creating GitHub Token"
echo "Opening GitHub token creation page..."
open "https://github.com/settings/tokens/new?scopes=repo&description=Lab%20Test%20Appointment" 2>/dev/null

echo ""
echo "In the browser:"
echo "  1. Login as: tanjiroakainu"
echo "  2. Name: 'Lab Test Appointment System'"
echo "  3. Check ✅ 'repo' scope"
echo "  4. Click 'Generate token'"
echo "  5. COPY the token"
echo ""
read -p "Press Enter when you have your token copied..."

echo ""
echo "📤 Step 2: Pushing to GitHub"
echo ""
echo "When prompted, enter:"
echo "  Username: tanjiroakainu"
echo "  Password: [Paste your token here]"
echo ""

cd /Users/macbookpro/Desktop/system
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ SUCCESS! Code pushed to GitHub!"
    echo ""
    echo "📍 View at: https://github.com/tanjiroakainu/Labtestsystem"
    echo ""
    echo "🚀 Next: Deploy to Vercel at https://vercel.com"
else
    echo ""
    echo "❌ Push failed. Make sure you:"
    echo "   - Used the token (not password) as password"
    echo "   - Token has 'repo' scope"
    echo "   - Copied the full token correctly"
fi

