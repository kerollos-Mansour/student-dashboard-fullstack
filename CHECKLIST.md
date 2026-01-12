# Setup Checklist

Use this checklist to ensure everything is set up correctly.

## Prerequisites

- [ ] Node.js (v16 or higher) installed
  - Check: `node --version`
- [ ] npm installed
  - Check: `npm --version`
- [ ] MongoDB installed and running
  - Check: `mongod --version`
  - Start MongoDB: `mongod` or use MongoDB service

## Backend Setup

- [ ] Navigate to backend directory: `cd backend`
- [ ] Dependencies installed: `npm install`
- [ ] Created `.env` file with:
  ```
  PORT=5000
  MONGODB_URI=mongodb://localhost:27017/student-dashboard
  NODE_ENV=development
  ```
- [ ] MongoDB is running
- [ ] Database seeded: `npm run seed`
  - Should see: "Database seeded successfully!"
- [ ] Backend server started: `npm run dev`
  - Should see: "Server running in development mode on port 5000"
  - Should see: "MongoDB Connected: localhost"

## Backend Verification

- [ ] Health check works: Visit `http://localhost:5000/api/health`
  - Should return: `{"success":true,"message":"Server is running",...}`
- [ ] Announcements API works: Visit `http://localhost:5000/api/announcements`
  - Should return array of announcements
- [ ] Quizzes API works: Visit `http://localhost:5000/api/quizzes`
  - Should return array of quizzes

## Frontend Setup

- [ ] Navigate to frontend directory: `cd frontend`
- [ ] Dependencies already installed (from create-react-app)
- [ ] `.env` file exists with:
  ```
  REACT_APP_API_URL=http://localhost:5000/api
  ```
- [ ] Backend is running (required!)
- [ ] Frontend server started: `npm start`
  - Should automatically open `http://localhost:3000`

## Frontend Verification

- [ ] Home page loads successfully
- [ ] See "Student Dashboard" title
- [ ] See "Login to Dashboard" button
- [ ] Click login button
  - Should redirect to `/dashboard/announcements`
- [ ] See sidebar with:
  - [ ] "Announcements" link
  - [ ] "Quizzes" link
  - [ ] "Logout" button
- [ ] Announcements page shows data
  - Should see 5 announcements
  - Each has title, content, priority, author, date
- [ ] Click "Quizzes" in sidebar
  - Should navigate to `/dashboard/quizzes`
  - Should see 6 quizzes
  - Each has title, description, subject, marks, duration, due date
- [ ] Sidebar hover effect works
  - Hover over links → background and text turn white
- [ ] Click "Logout"
  - Should redirect to home page
- [ ] Try to access `/dashboard/announcements` directly
  - Should redirect to home (route protection working)

## Responsive Design Check

- [ ] Open browser DevTools (F12)
- [ ] Toggle device toolbar (Ctrl+Shift+M)
- [ ] Test on mobile view (375px)
  - [ ] Sidebar becomes drawer
  - [ ] Hamburger menu appears
  - [ ] Content is readable
- [ ] Test on tablet view (768px)
  - [ ] Layout adjusts properly
- [ ] Test on desktop view (1920px)
  - [ ] Sidebar is persistent
  - [ ] Content is well-spaced

## Testing

### Frontend Tests
- [ ] Navigate to frontend directory
- [ ] Run tests: `npm test`
- [ ] All tests pass:
  - [ ] Home component tests
  - [ ] Auth slice tests
  - [ ] requireAuth HOC tests

## Common Issues and Solutions

### MongoDB Connection Error
**Problem**: "Error: connect ECONNREFUSED"
**Solution**: 
- Make sure MongoDB is running
- Check MongoDB URI in `.env`
- Try: `mongodb://127.0.0.1:27017/student-dashboard`

### Port Already in Use
**Problem**: "Error: listen EADDRINUSE: address already in use :::5000"
**Solution**:
- Change PORT in backend/.env to different port (e.g., 5001)
- Update REACT_APP_API_URL in frontend/.env accordingly

### CORS Error
**Problem**: "Access to XMLHttpRequest has been blocked by CORS policy"
**Solution**:
- Make sure backend is running
- Check that cors middleware is enabled in backend/src/app.js

### No Data Showing
**Problem**: Announcements or Quizzes list is empty
**Solution**:
- Run seed script: `cd backend && npm run seed`
- Check MongoDB connection
- Check browser console for errors

### TypeScript Errors
**Problem**: TypeScript compilation errors
**Solution**:
- Delete node_modules and package-lock.json
- Run `npm install` again
- Restart the dev server

### Tests Failing
**Problem**: Jest tests fail
**Solution**:
- Make sure all dependencies are installed
- Clear Jest cache: `npm test -- --clearCache`
- Check that test files are in `__tests__` directory

## Final Verification

- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] Can login and logout
- [ ] Can view announcements
- [ ] Can view quizzes
- [ ] Sidebar navigation works
- [ ] Hover effects work
- [ ] Responsive on mobile
- [ ] No console errors
- [ ] Tests pass

## Success Criteria

✅ All checkboxes above are checked
✅ Application runs without errors
✅ All features work as expected
✅ Code is clean and well-structured
✅ Documentation is complete

---

**If all items are checked, congratulations! Your Student Dashboard application is ready!** 🎉

## Next Steps

1. Review the code in both frontend and backend
2. Understand the architecture (see ARCHITECTURE.md)
3. Try making changes to customize the app
4. Add new features if desired
5. Deploy to production when ready

## Support

If you encounter any issues:
1. Check this checklist again
2. Review SETUP.md
3. Check ARCHITECTURE.md for understanding
4. Review error messages carefully
5. Check browser console and terminal logs
