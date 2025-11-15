# Quick Start Guide - Git & Deployment

## 🚀 Quick Git Setup

Run these commands in your terminal from the project root:

```bash
# 1. Check if git is initialized
git status

# 2. If not initialized, initialize git
git init

# 3. Add your GitHub repository
git remote add origin https://github.com/tkntsh/react-song-app.git

# 4. Stage all files
git add .

# 5. Create your first commit
git commit -m "Initial commit: Song of the Day React app with Deezer API integration"

# 6. Push to GitHub
git branch -M main
git push -u origin main
```

**Note:** If you get authentication errors:
- Use a Personal Access Token instead of password
- Or set up SSH keys: https://docs.github.com/en/authentication/connecting-to-github-with-ssh

---

## 🌐 Quick Deploy to Vercel (Recommended)

### Method 1: Via Dashboard (Easiest)

1. Go to [vercel.com](https://vercel.com) and sign up/login with GitHub
2. Click "Add New Project"
3. Import `tkntsh/react-song-app`
4. Click "Deploy" (settings auto-detected)
5. Done! Your app is live 🎉

### Method 2: Via CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel --prod
```

---

## 🌐 Quick Deploy to Netlify

### Method 1: Via Dashboard

1. Go to [netlify.com](https://netlify.com) and sign up/login with GitHub
2. Click "Add new site" → "Import an existing project"
3. Select your repository
4. Set:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Click "Deploy site"
6. Done! Your app is live 🎉

### Method 2: Via CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod
```

---

## 📝 Future Updates

After making changes, simply:

```bash
git add .
git commit -m "Your commit message"
git push origin main
```

Both Vercel and Netlify will automatically rebuild and deploy! ✨

---

For detailed instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md)

