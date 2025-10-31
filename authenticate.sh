#!/bin/bash

echo "=========================================="
echo "GitHub Authentication Helper"
echo "=========================================="
echo ""
echo "Step 1: Creating your Personal Access Token..."
echo "Opening GitHub token creation page in your browser..."
echo ""
echo "After the browser opens:"
echo "1. Make sure you're logged into GitHub"
echo "2. Name the token: 'Lab Test Appointment System'"
echo "3. Check the 'repo' checkbox"
echo "4. Click 'Generate token'"
echo "5. COPY the token (starts with 'ghp_')"
echo ""
echo "Step 2: When you have your token, press Enter to continue..."
read -p "Press Enter when you have copied your token: "

echo ""
echo "Step 3: Enter your GitHub username:"
read -p "Username: " GITHUB_USERNAME

echo ""
echo "Step 4: Paste your token (it will be hidden for security):"
read -s GITHUB_TOKEN

echo ""
echo "Configuring git credentials..."

# Store credentials in git credential helper
git credential approve <<EOF
protocol=https
host=github.com
username=$GITHUB_USERNAME
password=$GITHUB_TOKEN
EOF

echo ""
echo "✅ Authentication configured!"
echo ""
echo "Step 5: Pushing to GitHub..."
git push -u origin main

echo ""
echo "✅ Done! Check your repository at:"
echo "https://github.com/tanjiroakainu/Labtestsystem"

