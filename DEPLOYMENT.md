# Deployment Guide for Tagore Website

This guide will walk you through deploying your Tagore website to Vercel and setting up GitHub.

## Prerequisites

Before you begin, make sure you have:
- Node.js installed (download from nodejs.org if you don't have it)
- A GitHub account
- A Vercel account (sign up at vercel.com - it's free)

## Step 1: Install Node.js

1. Go to https://nodejs.org/
2. Download and install the LTS (Long Term Support) version
3. Verify installation by opening a terminal/command prompt and running:
   ```bash
   node --version
   npm --version
   ```

## Step 2: Install Dependencies

1. Open a terminal/command prompt
2. Navigate to the tagore folder:
   ```bash
   cd "c:\Users\M\Pictures\tagore website\tagore"
   ```
3. Install all required packages:
   ```bash
   npm install
   ```
   This will download all dependencies listed in package.json

## Step 3: Test Locally

1. Start the development server:
   ```bash
   npm run dev
   ```
2. Open your browser and go to http://localhost:3000
3. Verify everything works correctly
4. Press Ctrl+C in the terminal to stop the server

## Step 4: Set Up GitHub Repository

### Option A: Using GitHub Desktop (Easier)

1. Download and install GitHub Desktop from https://desktop.github.com/
2. Sign in with your GitHub account
3. Click "File" → "Add Local Repository"
4. Navigate to the tagore folder
5. Click "Create Repository" if prompted
6. Name it "tagore" or "tagore-dev"
7. Click "Publish repository" to push to GitHub
8. Uncheck "Keep this code private" if you want it public
9. Click "Publish Repository"

### Option B: Using Command Line

1. Open terminal in the tagore folder
2. Initialize git:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Tagore AI agency website"
   ```
3. Go to GitHub.com and create a new repository named "tagore" or "tagore-dev"
4. Copy the repository URL
5. Link and push:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/tagore.git
   git branch -M main
   git push -u origin main
   ```

## Step 5: Deploy to Vercel

### Method 1: Using Vercel Dashboard (Recommended)

1. Go to https://vercel.com and sign in
2. Click "Add New..." → "Project"
3. Import your GitHub repository (you may need to authorize Vercel to access GitHub)
4. Select the "tagore" repository
5. Configure project:
   - **Project Name**: Enter "tagore" or "tagore-dev"
   - **Framework Preset**: Next.js (should auto-detect)
   - **Root Directory**: ./
   - **Build Command**: `npm run build` (should be pre-filled)
   - **Output Directory**: .next (should be pre-filled)
6. Click "Deploy"
7. Wait 2-3 minutes for the build to complete
8. Your site will be live at `https://tagore.vercel.app` or `https://tagore-dev.vercel.app`

### Method 2: Using Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```
2. Login to Vercel:
   ```bash
   vercel login
   ```
3. Deploy from the tagore folder:
   ```bash
   vercel
   ```
4. Follow the prompts:
   - Set up and deploy? **Y**
   - Which scope? Select your account
   - Link to existing project? **N**
   - Project name? **tagore** or **tagore-dev**
   - In which directory is your code? **./**
   - Want to override settings? **N**
5. For production deployment:
   ```bash
   vercel --prod
   ```

## Step 6: Custom Domain (Optional)

If you want to use a custom domain like tagore.ai:

1. Go to your Vercel project dashboard
2. Click "Settings" → "Domains"
3. Add your custom domain
4. Follow Vercel's instructions to update your DNS records
5. Wait for DNS propagation (can take up to 48 hours)

## Step 7: Automatic Deployments

Once connected to GitHub, Vercel will automatically:
- Deploy every push to the main branch
- Create preview deployments for pull requests
- Run builds and show deployment status

## Troubleshooting

### Build Fails

1. Check the build logs in Vercel dashboard
2. Make sure all dependencies are in package.json
3. Verify the build works locally: `npm run build`

### Dependencies Not Installing

1. Delete node_modules folder
2. Delete package-lock.json
3. Run `npm install` again

### Git Issues

1. Make sure you're in the correct directory
2. Check git status: `git status`
3. If you see errors, try: `git config --global user.email "your@email.com"`

### Port Already in Use

If localhost:3000 is already in use:
```bash
npm run dev -- -p 3001
```

## Environment Variables

If you need to add environment variables:

1. Create a `.env.local` file in the tagore folder (use .env.local.example as template)
2. Add your variables
3. In Vercel dashboard, go to Settings → Environment Variables
4. Add the same variables there
5. Redeploy

## Updating the Site

After making changes:

1. Test locally: `npm run dev`
2. Commit changes:
   ```bash
   git add .
   git commit -m "Description of changes"
   git push
   ```
3. Vercel will automatically deploy the updates

## Support

- Vercel Documentation: https://vercel.com/docs
- Next.js Documentation: https://nextjs.org/docs
- GitHub Documentation: https://docs.github.com

## URLs After Deployment

- **Production Site**: https://tagore.vercel.app (or your custom domain)
- **GitHub Repository**: https://github.com/YOUR_USERNAME/tagore
- **Vercel Dashboard**: https://vercel.com/dashboard

---

Your Tagore website is now live! 🎉
