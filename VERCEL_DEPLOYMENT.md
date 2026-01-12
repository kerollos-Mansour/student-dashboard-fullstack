# 🚀 Vercel Deployment Guide

This guide will walk you through deploying your Student Dashboard application to Vercel.

## 📋 Table of Contents
- [Prerequisites](#prerequisites)
- [Backend Deployment](#backend-deployment)
- [Frontend Deployment](#frontend-deployment)
- [Environment Variables](#environment-variables)
- [Post-Deployment](#post-deployment)
- [Troubleshooting](#troubleshooting)

---

## Prerequisites

### 1. Create a Vercel Account
- Go to [vercel.com/signup](https://vercel.com/signup)
- Sign up with your GitHub, GitLab, or Bitbucket account
- This allows Vercel to access your repositories

### 2. Set Up MongoDB Atlas (if not already done)
- Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
- Create a free cluster
- Get your connection string (it looks like: `mongodb+srv://username:password@cluster.mongodb.net/dbname`)
- **Important**: Whitelist all IPs (0.0.0.0/0) for Vercel serverless functions

### 3. Push Your Code to Git
```bash
# If you haven't already initialized git
git init

# Add all files
git add .

# Commit your changes
git commit -m "Prepare for Vercel deployment"

# Create a repository on GitHub and push
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

---

## 🔧 Backend Deployment

### Step 1: Deploy Backend to Vercel

1. **Go to Vercel Dashboard**
   - Visit [vercel.com/dashboard](https://vercel.com/dashboard)
   - Click **"Add New..."** → **"Project"**

2. **Import Your Repository**
   - Select your Git provider (GitHub/GitLab/Bitbucket)
   - Find and select your repository
   - Click **"Import"**

3. **Configure Project Settings**
   - **Framework Preset**: Select "Other"
   - **Root Directory**: Click "Edit" and set to `backend`
   - **Build Command**: Leave empty (not needed for serverless)
   - **Output Directory**: Leave empty
   - **Install Command**: `npm install`

4. **Add Environment Variables**
   Click on "Environment Variables" and add the following:
   
   | Name | Value | Example |
   |------|-------|---------|
   | `NODE_ENV` | `production` | production |
   | `MONGODB_URI` | Your MongoDB Atlas connection string | `mongodb+srv://user:pass@cluster.mongodb.net/studentdb` |
   | `PORT` | `3000` | 3000 |
   
   Add any other environment variables your backend needs.

5. **Deploy**
   - Click **"Deploy"**
   - Wait for the deployment to complete (usually 1-2 minutes)
   - Copy your backend URL (e.g., `https://your-backend.vercel.app`)

### Step 2: Test Your Backend

Visit these URLs to verify your backend is working:
- Health check: `https://your-backend.vercel.app/api/health`
- Announcements: `https://your-backend.vercel.app/api/announcements`
- Quizzes: `https://your-backend.vercel.app/api/quizzes`

---

## 🎨 Frontend Deployment

### Step 1: Deploy Frontend to Vercel

1. **Add New Project**
   - Go back to Vercel Dashboard
   - Click **"Add New..."** → **"Project"**
   - Select the **same repository** (or import again)

2. **Configure Project Settings**
   - **Framework Preset**: Vercel should auto-detect "Create React App"
   - **Root Directory**: Click "Edit" and set to `frontend`
   - **Build Command**: `npm run build` (should be auto-filled)
   - **Output Directory**: `build` (should be auto-filled)
   - **Install Command**: `npm install` (should be auto-filled)

3. **Add Environment Variables**
   Click on "Environment Variables" and add:
   
   | Name | Value |
   |------|-------|
   | `REACT_APP_API_URL` | Your backend URL + `/api` (e.g., `https://your-backend.vercel.app/api`) |
   
   **Important**: Make sure to use your actual backend Vercel URL from the previous step!

4. **Deploy**
   - Click **"Deploy"**
   - Wait for the build and deployment (usually 2-3 minutes)
   - Your frontend will be live at `https://your-frontend.vercel.app`

---

## 🔐 Environment Variables

### Backend Environment Variables

Create these in your backend Vercel project settings:

```env
NODE_ENV=production
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/studentdb?retryWrites=true&w=majority
PORT=3000
```

### Frontend Environment Variables

Create these in your frontend Vercel project settings:

```env
REACT_APP_API_URL=https://your-backend.vercel.app/api
```

**Note**: Replace `your-backend.vercel.app` with your actual backend deployment URL.

---

## ✅ Post-Deployment

### 1. Update CORS Settings

If you encounter CORS errors, update your backend's CORS configuration:

**File**: `backend/src/app.js`

```javascript
// Update the CORS middleware
app.use(cors({
    origin: [
        'http://localhost:3000',
        'https://your-frontend.vercel.app'  // Add your frontend URL
    ],
    credentials: true
}));
```

Then redeploy your backend (Vercel will auto-deploy on git push).

### 2. Set Up Custom Domains (Optional)

1. Go to your project settings in Vercel
2. Click on "Domains"
3. Add your custom domain
4. Follow Vercel's instructions to configure DNS

### 3. Enable Automatic Deployments

Vercel automatically deploys when you push to your main branch:
- **Production**: Pushes to `main` branch
- **Preview**: Pushes to other branches or pull requests

---

## 🐛 Troubleshooting

### Common Issues

#### 1. **Build Fails on Frontend**
**Error**: `Module not found` or dependency errors

**Solution**:
```bash
# Delete node_modules and package-lock.json locally
cd frontend
rm -rf node_modules package-lock.json

# Reinstall dependencies
npm install

# Test build locally
npm run build

# Commit and push
git add .
git commit -m "Fix dependencies"
git push
```

#### 2. **Backend Returns 404**
**Possible causes**:
- Wrong root directory setting
- `vercel.json` not in the backend folder

**Solution**:
- Verify root directory is set to `backend` in Vercel project settings
- Check that `backend/vercel.json` exists in your repository

#### 3. **Database Connection Fails**
**Error**: `MongoNetworkError` or connection timeout

**Solution**:
- Verify MongoDB Atlas allows connections from `0.0.0.0/0`
- Check your `MONGODB_URI` environment variable is correct
- Ensure your MongoDB user has proper permissions

#### 4. **Environment Variables Not Working**
**Symptoms**: API calls fail, undefined variables

**Solution**:
- Redeploy after adding environment variables
- For frontend, ensure variables start with `REACT_APP_`
- Check for typos in variable names

#### 5. **CORS Errors**
**Error**: `Access-Control-Allow-Origin` errors in browser console

**Solution**:
- Add your frontend URL to backend CORS configuration
- Ensure credentials are properly configured if using cookies/auth

---

## 📝 Quick Deployment Checklist

- [ ] MongoDB Atlas cluster created and connection string obtained
- [ ] MongoDB allows connections from `0.0.0.0/0`
- [ ] Code pushed to GitHub/GitLab/Bitbucket
- [ ] Backend deployed to Vercel with correct environment variables
- [ ] Backend health check endpoint returns 200 OK
- [ ] Frontend deployed to Vercel with `REACT_APP_API_URL` set
- [ ] Frontend can successfully fetch data from backend
- [ ] CORS configured to allow frontend domain
- [ ] Custom domains configured (if applicable)

---

## 🔄 Redeploying After Changes

### Automatic Deployment
Simply push to your repository:
```bash
git add .
git commit -m "Your changes"
git push
```

Vercel will automatically rebuild and redeploy both frontend and backend.

### Manual Deployment
1. Go to Vercel Dashboard
2. Select your project
3. Click "Deployments"
4. Click "Redeploy" on the latest deployment

---

## 📚 Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Deploying Express.js on Vercel](https://vercel.com/guides/using-express-with-vercel)
- [Create React App Deployment](https://create-react-app.dev/docs/deployment/)
- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)

---

## 🎉 Success!

If everything is working:
- ✅ Backend API responds at `https://your-backend.vercel.app/api/health`
- ✅ Frontend loads at `https://your-frontend.vercel.app`
- ✅ Frontend can fetch data from backend
- ✅ No CORS errors in browser console

**Congratulations! Your application is now live! 🚀**

---

## 💡 Pro Tips

1. **Use Environment-Specific Branches**
   - `main` → Production deployment
   - `staging` → Staging deployment
   - Feature branches → Preview deployments

2. **Monitor Your Deployments**
   - Check the Vercel dashboard for build logs
   - Set up error tracking (Sentry, LogRocket, etc.)

3. **Optimize Performance**
   - Enable Vercel Analytics
   - Use Vercel's Edge Network for faster global access
   - Implement caching strategies

4. **Security Best Practices**
   - Never commit `.env` files
   - Use Vercel's environment variables feature
   - Regularly rotate API keys and database passwords
   - Keep dependencies updated

---

Need help? Check the [Troubleshooting](#troubleshooting) section or reach out to Vercel support!
