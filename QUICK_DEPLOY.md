# Quick Deployment Guide for Tagore

## ✅ Changes Made

All instances of "services" have been renamed to "capabilities" throughout the website:
- Navigation menu now shows "Capabilities"
- `/services` route is now `/capabilities`
- All page content updated
- Footer updated

## 🚀 Deploy to Vercel (Easiest Method)

Since Git and Node.js are not installed on your system, here's the easiest way to deploy:

### Step 1: Install Required Software

1. **Install Node.js**
   - Go to: https://nodejs.org/
   - Download and install the LTS version (Long Term Support)
   - This will also install npm (Node Package Manager)

2. **Install Git**
   - Go to: https://git-scm.com/download/win
   - Download and install Git for Windows
   - Use default settings during installation

3. **Restart your computer** after installing both

### Step 2: Verify Installation

Open PowerShell or Command Prompt and run:
```bash
node --version
npm --version
git --version
```

All three should show version numbers.

### Step 3: Install Dependencies

```bash
cd "c:\Users\M\Pictures\tagore website\tagore"
npm install
```

This will take 2-3 minutes to download all packages.

### Step 4: Test Locally (Optional but Recommended)

```bash
npm run dev
```

Open http://localhost:3000 in your browser to see the site.
Press Ctrl+C to stop the server when done.

### Step 5: Push to GitHub

```bash
# Initialize Git repository
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial commit: Tagore AI agency website"

# Rename branch to main
git branch -M main

# Add GitHub remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/tagore.git

# Push to GitHub
git push -u origin main
```

**Note:** You'll need to create the repository on GitHub first:
1. Go to https://github.com/new
2. Name it "tagore"
3. Don't initialize with README, .gitignore, or license
4. Click "Create repository"
5. Copy the repository URL and use it in the command above

### Step 6: Deploy to Vercel

#### Option A: Using Vercel Dashboard (Recommended)

1. Go to https://vercel.com and sign in (or create account)
2. Click "Add New..." → "Project"
3. Import your GitHub repository "tagore"
4. Configure:
   - **Project Name**: `tagore` or `tagore-dev`
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: `./`
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
5. Click "Deploy"
6. Wait 2-3 minutes for deployment
7. Your site will be live at: `https://tagore.vercel.app` or `https://tagore-dev.vercel.app`

#### Option B: Using Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy (from the tagore folder)
vercel

# Follow prompts:
# - Set up and deploy? Y
# - Which scope? [Select your account]
# - Link to existing project? N
# - What's your project's name? tagore
# - In which directory is your code located? ./
# - Want to override settings? N

# For production deployment
vercel --prod
```

## 🎉 Your URLs

After deployment, you'll have:
- **GitHub Repository**: https://github.com/YOUR_USERNAME/tagore
- **Vercel Dashboard**: https://vercel.com/dashboard
- **Live Website**: https://tagore.vercel.app (or your custom domain)

## 🔄 Future Updates

After making changes:

```bash
# Stage changes
git add .

# Commit with message
git commit -m "Description of changes"

# Push to GitHub
git push

# Vercel will automatically deploy the update!
```

## 📱 Preview Deployments

Every time you push to GitHub, Vercel automatically creates:
- **Production deployment** (from main branch) at your main URL
- **Preview deployments** (from other branches) with unique URLs

## ⚠️ Troubleshooting

### "npm: command not found"
- Node.js not installed or not in PATH
- Restart your terminal/computer after installing Node.js

### "git: command not found"
- Git not installed or not in PATH
- Restart your terminal/computer after installing Git

### Build fails on Vercel
- Check the build logs in Vercel dashboard
- Make sure all dependencies are in package.json
- Try building locally first: `npm run build`

### Port 3000 already in use
- Another app is using that port
- Run: `npm run dev -- -p 3001` to use port 3001

## 📞 Need Help?

- Vercel Docs: https://vercel.com/docs
- Next.js Docs: https://nextjs.org/docs
- GitHub Docs: https://docs.github.com

---

**Your Tagore website is ready to deploy!** 🚀
