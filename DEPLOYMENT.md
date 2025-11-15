# Deployment Guide - Song of the Day

This guide will walk you through pushing your project to GitHub and deploying it to Vercel or Netlify.

## 📦 Prerequisites

- Git installed on your system
- GitHub account
- Vercel or Netlify account (both are free)

---

## 🚀 Step 1: Push to GitHub

### Initialize Git Repository (if not already done)

```bash
# Check if git is already initialized
git status

# If not initialized, run:
git init
```

### Add Remote Repository

```bash
# Add your GitHub repository as remote origin
git remote add origin https://github.com/tkntsh/react-song-app.git

# Verify the remote was added
git remote -v
```

### Stage and Commit Files

```bash
# Stage all files
git add .

# Create initial commit
git commit -m "Initial commit: Song of the Day React app with Deezer API integration"
```

### Push to GitHub

```bash
# Push to main branch (or master if that's your default)
git branch -M main
git push -u origin main
```

**Note:** If you encounter authentication issues, you may need to:
- Use a Personal Access Token instead of password
- Or set up SSH keys for GitHub

---

## 🌐 Step 2: Deploy to Vercel (Recommended)

Vercel is the recommended platform for this project because:
- ✅ Automatic deployments on every push
- ✅ Zero-configuration for Vite/React projects
- ✅ Fast global CDN
- ✅ Free SSL certificates
- ✅ Preview deployments for pull requests

### Option A: Deploy via Vercel Dashboard

1. **Sign up/Login to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with your GitHub account

2. **Import Your Repository**
   - Click "Add New Project"
   - Select "Import Git Repository"
   - Find and select `tkntsh/react-song-app`
   - Click "Import"

3. **Configure Project Settings**
   - **Framework Preset:** Vite (should auto-detect)
   - **Root Directory:** `./` (leave as default)
   - **Build Command:** `npm run build` (auto-filled)
   - **Output Directory:** `dist` (auto-filled)
   - **Install Command:** `npm install` (auto-filled)

4. **Deploy**
   - Click "Deploy"
   - Wait for build to complete (usually 1-2 minutes)
   - Your app will be live at `https://react-song-app.vercel.app` (or similar)

### Option B: Deploy via Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy (from project root)
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? (select your account)
# - Link to existing project? No
# - Project name? react-song-app
# - Directory? ./
# - Override settings? No

# For production deployment
vercel --prod
```

### Custom Domain (Optional)

1. Go to your project settings in Vercel dashboard
2. Navigate to "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions

---

## 🌐 Step 3: Deploy to Netlify (Alternative)

Netlify is also an excellent choice with similar features.

### Option A: Deploy via Netlify Dashboard

1. **Sign up/Login to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Sign up with your GitHub account

2. **Import Your Repository**
   - Click "Add new site" → "Import an existing project"
   - Select "Deploy with GitHub"
   - Authorize Netlify to access your repositories
   - Select `tkntsh/react-song-app`

3. **Configure Build Settings**
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - Click "Deploy site"

4. **Your app will be live** at `https://random-name-12345.netlify.app`

### Option B: Deploy via Netlify CLI

```bash
# Install Netlify CLI globally
npm install -g netlify-cli

# Login to Netlify
netlify login

# Initialize and deploy
netlify init

# Follow the prompts:
# - Create & configure a new site? Yes
# - Team: (select your team)
# - Site name: react-song-app
# - Build command: npm run build
# - Directory to deploy: dist
# - Netlify functions folder: (leave empty, press Enter)

# Deploy to production
netlify deploy --prod
```

### Create `netlify.toml` (Optional but Recommended)

Create this file in your project root for better configuration:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

This ensures React Router (if you add it later) and direct URL access work correctly.

---

## 🔧 Post-Deployment Configuration

### Environment Variables (if needed in future)

If you add environment variables later:

**Vercel:**
1. Go to Project Settings → Environment Variables
2. Add your variables
3. Redeploy

**Netlify:**
1. Go to Site Settings → Build & Deploy → Environment
2. Add your variables
3. Redeploy

### Continuous Deployment

Both platforms automatically deploy when you push to your main branch:
- **Vercel:** Automatic on every push to `main`
- **Netlify:** Automatic on every push to `main`

You can also configure:
- Preview deployments for pull requests
- Branch deployments for feature branches
- Deploy hooks for manual triggers

---

## 🐛 Troubleshooting

### Build Fails

1. **Check build logs** in Vercel/Netlify dashboard
2. **Common issues:**
   - Missing dependencies → Ensure `package.json` is correct
   - Build command wrong → Verify `npm run build` works locally
   - Node version → Both platforms use Node 18+ by default

### CORS Issues in Production

The CORS proxies should work the same in production. If you encounter issues:
- Check browser console for errors
- Verify proxy services are accessible
- Consider implementing a backend proxy if needed

### 404 Errors on Direct URL Access

**For Netlify:** Add the `netlify.toml` file mentioned above.

**For Vercel:** Vercel handles this automatically for Vite projects.

---

## 📊 Monitoring & Analytics

### Vercel Analytics (Optional)
- Go to Project Settings → Analytics
- Enable Vercel Analytics (free tier available)

### Netlify Analytics (Optional)
- Go to Site Settings → Analytics
- Enable Netlify Analytics (paid feature)

---

## 🔄 Updating Your Deployment

Simply push changes to your GitHub repository:

```bash
# Make your changes, then:
git add .
git commit -m "Your commit message"
git push origin main
```

Both Vercel and Netlify will automatically:
1. Detect the push
2. Build your project
3. Deploy the new version
4. Update your live site

---

## 📝 Recommended: Vercel

For this project, **Vercel is recommended** because:
- ✅ Better integration with Vite
- ✅ Faster builds
- ✅ Automatic optimization
- ✅ Better developer experience
- ✅ Free tier is very generous

---

## 🎉 You're Done!

Your Song of the Day app should now be live and accessible to the world!

**Next Steps:**
- Share your deployed URL
- Set up a custom domain (optional)
- Monitor your deployments
- Add analytics if desired

