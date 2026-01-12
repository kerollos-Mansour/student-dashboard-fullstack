# Quick Setup Guide

This script will help you set up both backend and frontend quickly.

## Prerequisites

Before running this setup, ensure you have:
- Node.js (v16 or higher) installed
- MongoDB installed and running
- npm or yarn package manager

## Setup Steps

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# The .env file needs to be created manually (it's gitignored)
# Create backend/.env with the following content:
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/student-dashboard
# NODE_ENV=development

# Seed the database with sample data
npm run seed

# Start the backend server
npm run dev
```

The backend will run on http://localhost:5000

### 2. Frontend Setup

```bash
# Navigate to frontend directory (from project root)
cd frontend

# Install dependencies (already done during project creation)
# If needed: npm install

# The .env file should already exist
# If not, create frontend/.env with:
# REACT_APP_API_URL=http://localhost:5000/api

# Start the frontend development server
npm start
```

The frontend will open automatically at http://localhost:3000

## Manual .env File Creation

Since .env files are gitignored for security, you need to create them manually:

### Backend .env
Create `backend/.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/student-dashboard
NODE_ENV=development
```

### Frontend .env
The frontend .env should already exist, but if not, create `frontend/.env`:
```
REACT_APP_API_URL=http://localhost:5000/api
```

## Verify Setup

1. **Backend**: Visit http://localhost:5000/api/health - should return success message
2. **Frontend**: Visit http://localhost:3000 - should show the home page
3. **Login**: Click "Login to Dashboard" - should redirect to announcements
4. **Data**: You should see sample announcements and quizzes

## Troubleshooting

- **MongoDB Connection Error**: Make sure MongoDB is running
- **Port Already in Use**: Change PORT in backend/.env
- **CORS Error**: Ensure backend is running before starting frontend
- **No Data Showing**: Run `npm run seed` in the backend directory

## Running Tests

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```
