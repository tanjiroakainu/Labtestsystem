# Deployment Guide - GitHub & Vercel

## GitHub Setup & Push Instructions

### Option 1: Using Personal Access Token (Recommended for HTTPS)

1. **Create a Personal Access Token on GitHub:**
   - Go to: https://github.com/settings/tokens
   - Click "Generate new token" → "Generate new token (classic)"
   - Name it: "Lab Test Appointment System"
   - Select scopes: ✅ `repo` (full control of private repositories)
   - Click "Generate token"
   - **COPY THE TOKEN** (you won't see it again!)

2. **Push using the token:**
   ```bash
   git push -u origin main
   ```
   - When prompted for username: Enter your GitHub username (`tanjiroakainu`)
   - When prompted for password: **Paste your personal access token** (NOT your password)

### Option 2: Using SSH (More Secure)

1. **Check if you have SSH key:**
   ```bash
   ls -al ~/.ssh
   ```

2. **Generate SSH key (if you don't have one):**
   ```bash
   ssh-keygen -t ed25519 -C "raminderjangao@github.com"
   ```
   - Press Enter to accept default location
   - Optionally set a passphrase

3. **Add SSH key to GitHub:**
   ```bash
   cat ~/.ssh/id_ed25519.pub
   ```
   - Copy the output
   - Go to: https://github.com/settings/keys
   - Click "New SSH key"
   - Paste your key and save

4. **Change remote to SSH:**
   ```bash
   git remote set-url origin git@github.com:tanjiroakainu/Labtestsystem.git
   ```

5. **Push:**
   ```bash
   git push -u origin main
   ```

### Option 3: Using GitHub CLI

1. **Install GitHub CLI:**
   ```bash
   brew install gh
   ```

2. **Login:**
   ```bash
   gh auth login
   ```

3. **Push:**
   ```bash
   git push -u origin main
   ```

## Quick Push Command (After Authentication)

Once authenticated, you can simply run:
```bash
git push -u origin main
```

## Verify Push

After pushing, visit: https://github.com/tanjiroakainu/Labtestsystem
You should see all your files there!

## Vercel Deployment (After GitHub Push)

1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "New Project"
4. Select your repository: `tanjiroakainu/Labtestsystem`
5. Vercel will auto-detect:
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Click "Deploy"

Your app will be live in minutes! 🚀

## Future Updates

After making changes:
```bash
git add .
git commit -m "Your commit message"
git push
```

Vercel will automatically redeploy!

