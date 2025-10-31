# 🚀 Push to GitHub - Step by Step Instructions

## ✅ Your Repository is Ready!

All code is committed and ready to push to: **https://github.com/tanjiroakainu/Labtestsystem**

---

## Step 1: Login to GitHub & Create Token

**A browser should have opened. If not:**

1. Go to: https://github.com/login
2. Login with your GitHub account (username: `tanjiroakainu`)

3. Go to token creation: https://github.com/settings/tokens/new

4. Fill in the form:
   - **Note**: `Lab Test Appointment System`
   - **Expiration**: Choose 90 days or No expiration
   - **Scopes**: ✅ Check **`repo`** (Full control of private repositories)
   
5. Click **"Generate token"** (scroll to bottom)

6. **COPY THE TOKEN** (starts with `ghp_xxxxxxxxxxxxx`)
   ⚠️ You won't see it again - save it somewhere safe!

---

## Step 2: Push Using Token

**Open Terminal and run these commands:**

```bash
cd /Users/macbookpro/Desktop/system
```

**Then run:**
```bash
git push -u origin main
```

**When prompted:**
- **Username**: `tanjiroakainu`
- **Password**: **Paste your token** (NOT your GitHub password)

---

## Alternative: Push with Token in URL (One-Time)

If you want to avoid prompts, you can use:

```bash
cd /Users/macbookpro/Desktop/system
git remote set-url origin https://YOUR_TOKEN@github.com/tanjiroakainu/Labtestsystem.git
git push -u origin main
```

Replace `YOUR_TOKEN` with your actual token.

Then remove it from URL for security:
```bash
git remote set-url origin https://github.com/tanjiroakainu/Labtestsystem.git
```

---

## Step 3: Verify Push

After successful push, visit:
**https://github.com/tanjiroakainu/Labtestsystem**

You should see all your files! 🎉

---

## Step 4: Deploy to Vercel

1. Go to: https://vercel.com
2. Click **"Sign Up"** or **"Login"**
3. Choose **"Continue with GitHub"**
4. Authorize Vercel
5. Click **"Add New Project"**
6. Import: **`tanjiroakainu/Labtestsystem`**
7. Vercel auto-detects settings:
   - Framework: Vite ✅
   - Build Command: `npm run build` ✅
   - Output Directory: `dist` ✅
8. Click **"Deploy"**

Your app will be live in minutes! 🚀

---

## Quick Reference

**Repository:** https://github.com/tanjiroakainu/Labtestsystem  
**Token Creation:** https://github.com/settings/tokens/new  
**Vercel:** https://vercel.com

---

**Developed by:** Raminder Jangao - Fullstack Developer

