# ⚡ Quick Deployment Steps

## 🎯 TL;DR - Fast Track Deployment

### 1️⃣ Push to Git (if not done)
```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

### 2️⃣ Deploy Backend
1. Go to [vercel.com/new](https://vercel.com/new)
2. Import your repository
3. **Root Directory**: `backend`
4. **Framework**: Other
5. **Environment Variables**:
   - `NODE_ENV` = `production`
   - `MONGODB_URI` = `your-mongodb-connection-string`
6. Click **Deploy**
7. **Copy the backend URL** (e.g., `https://your-backend.vercel.app`)

### 3️⃣ Deploy Frontend
1. Go to [vercel.com/new](https://vercel.com/new) again
2. Import the **same repository**
3. **Root Directory**: `frontend`
4. **Framework**: Create React App (auto-detected)
5. **Environment Variables**:
   - `REACT_APP_API_URL` = `https://your-backend.vercel.app/api`
6. Click **Deploy**

### 4️⃣ Verify
- Backend: `https://your-backend.vercel.app/api/health`
- Frontend: `https://your-frontend.vercel.app`

---

## 📋 Pre-Deployment Checklist

- [ ] MongoDB Atlas cluster ready
- [ ] MongoDB allows IP `0.0.0.0/0`
- [ ] Code pushed to GitHub/GitLab/Bitbucket
- [ ] `backend/vercel.json` exists
- [ ] `backend/api/index.js` exists

---

## 🔑 Environment Variables Quick Reference

### Backend (.env)
```env
NODE_ENV=production
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/dbname
PORT=3000
```

### Frontend (.env)
```env
REACT_APP_API_URL=https://your-backend.vercel.app/api
```

---

## 🚨 Common Issues & Quick Fixes

| Issue | Quick Fix |
|-------|-----------|
| Build fails | Check root directory is set correctly |
| 404 on API | Verify `vercel.json` is in backend folder |
| CORS error | Add frontend URL to backend CORS config |
| DB connection fails | Check MongoDB allows `0.0.0.0/0` |
| Env vars not working | Redeploy after adding them |

---

## 📖 Full Guide
See [VERCEL_DEPLOYMENT.md](./VERCEL_DEPLOYMENT.md) for detailed instructions.
