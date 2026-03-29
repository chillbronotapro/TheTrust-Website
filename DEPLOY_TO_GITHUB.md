# Deploy to GitHub & Netlify - Step-by-Step Guide

## ⚡ QUICKEST PATH (10 minutes total)

### Step 1: Create GitHub Account (2 minutes)
```
1. Visit: github.com
2. Click "Sign up"
3. Enter email → password → username
4. Verify email
✅ GitHub account ready
```

### Step 2: Create GitHub Repository (1 minute)
```
1. After login, click "+" → "New repository"
2. Name it: "TheTrust-Website"
3. Add description: "The Trust - Spiritual & Charitable Organization Website"
4. Choose: Public (for Netlify/Vercel deployment)
5. Click: "Create repository"
✅ Repository created, you'll see instructions
```

### Step 3: Run These Commands in PowerShell (7 minutes)

**Open PowerShell and run these commands one by one:**

```powershell
# Navigate to your website folder
cd "c:\Users\anand\Downloads\TheTrust\website"

# Initialize git repository
git init

# Configure git with your info (use your GitHub email/name)
git config user.email "your-email@example.com"
git config user.name "Your Name"

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: The Trust Website"

# Add remote repository (REPLACE username with your GitHub username)
git remote add origin https://github.com/YOUR-GITHUB-USERNAME/TheTrust-Website.git

# Push to GitHub (you'll be prompted for login)
git branch -M main
git push -u origin main
```

**You'll be prompted:**
```
Username: (enter your GitHub username)
Password: (enter your GitHub password or personal access token)
```

✅ **Done! Your website is on GitHub!**

---

## Step 4: Deploy to Netlify (2 minutes)

### Option A: Netlify from GitHub (Recommended)
```
1. Visit: netlify.com
2. Sign up (free) with GitHub
3. Click: "New site from Git"
4. Select: GitHub → Authorize
5. Choose: Your repository "TheTrust-Website"
6. Click: "Deploy"
✅ Website LIVE and auto-updates with GitHub changes!
```

### Option B: Vercel from GitHub
```
1. Visit: vercel.com
2. Sign up (free) with GitHub
3. Click: "Import Project"
4. Paste: Your GitHub repository URL
5. Click: "Import"
✅ Website LIVE on Vercel!
```

---

## ✅ RESULT

Your website will be at:
```
Netlify: https://your-site-name.netlify.app
Vercel:  https://your-site-name.vercel.app
```

---

## 🔄 FUTURE UPDATES

After initial setup, updating is easy:

```powershell
# Edit your files locally

# Stage changes
git add .

# Commit
git commit -m "Updated event information"

# Push to GitHub
git push

# ✅ Netlify/Vercel auto-deploys!
```

---

## ⚠️ TROUBLESHOOTING

### Git not found
```
Install Git: git-scm.com
Download and install
Restart PowerShell
```

### Authentication failed
```
Windows: Use Personal Access Token instead of password
1. GitHub → Settings → Developer settings → Personal access tokens
2. Generate token (check "repo" permission)
3. Copy token
4. Paste as password when prompted
```

### Push fails - repository not found
```
Check:
1. GitHub username is correct
2. Repository name matches
3. Repository is public
4. You have write access
```

---

## 📋 COMMAND REFERENCE

```powershell
# Initial setup (one time)
git init
git config user.email "your-email@example.com"
git config user.name "Your Name"
git remote add origin https://github.com/USERNAME/REPO.git

# First push (one time)
git add .
git commit -m "Initial commit"
git branch -M main
git push -u origin main

# Regular updates (every change)
git add .
git commit -m "Your message"
git push
```

---

## 🎯 WHAT HAPPENS NEXT

1. **Repository on GitHub** ✅
   - Your code is backed up
   - Version history saved
   - Easy collaboration

2. **Connected to Netlify/Vercel** ✅
   - Automatic deployments
   - Every push → live update
   - No manual upload needed

3. **Website Live** ✅
   - https://your-site.netlify.app
   - HTTPS enabled
   - Global CDN
   - Automatic backups

---

## Ready?

Just follow the commands above and you'll have:
- ✅ Code on GitHub (backed up)
- ✅ Website live on Netlify
- ✅ Auto-deployments set up
- ✅ Professional workflow

**Questions while running commands? Let me know!**
