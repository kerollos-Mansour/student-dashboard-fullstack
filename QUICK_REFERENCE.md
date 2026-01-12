# Quick Reference Guide

## 🚀 Quick Start Commands

### Backend
```bash
cd backend
npm install
npm run seed      # Seed database with sample data
npm run dev       # Start development server
```

### Frontend
```bash
cd frontend
npm start         # Start development server
npm test          # Run tests
npm run build     # Build for production
```

## 📁 Project Structure

```
anywareTask/
├── backend/                    # Node.js + Express backend
│   ├── src/
│   │   ├── config/            # Database configuration
│   │   ├── controllers/       # Business logic (CRUD)
│   │   ├── models/            # Mongoose schemas
│   │   ├── routes/            # API endpoints
│   │   ├── middleware/        # Error handling
│   │   └── app.js            # Express app setup
│   ├── scripts/
│   │   └── seed.js           # Database seeding
│   ├── .env                  # Environment variables (create manually)
│   ├── package.json
│   └── server.js             # Entry point
│
├── frontend/                  # React + TypeScript frontend
│   ├── src/
│   │   ├── components/       # React components
│   │   │   ├── announcements/
│   │   │   ├── quizzes/
│   │   │   └── layout/
│   │   ├── pages/            # Page components
│   │   ├── store/            # Redux store & slices
│   │   ├── services/         # API service layer
│   │   ├── hoc/              # Higher Order Components
│   │   ├── i18n/             # Internationalization
│   │   ├── __tests__/        # Test files
│   │   └── App.tsx           # Main app component
│   ├── .env                  # Environment variables
│   └── package.json
│
├── README.md                  # Main documentation
├── SETUP.md                   # Setup instructions
├── CHECKLIST.md              # Setup verification
├── ARCHITECTURE.md           # System architecture
└── PROJECT_SUMMARY.md        # Project overview
```

## 🔑 Key Files

### Backend
- `server.js` - Server entry point
- `src/app.js` - Express configuration
- `src/models/Announcement.js` - Announcement schema
- `src/models/Quiz.js` - Quiz schema
- `src/controllers/announcementController.js` - Announcement CRUD
- `src/controllers/quizController.js` - Quiz CRUD

### Frontend
- `src/App.tsx` - Main app with routing
- `src/store/store.ts` - Redux store
- `src/hoc/requireAuth.tsx` - Route protection
- `src/components/layout/DashboardLayout.tsx` - Dashboard layout
- `src/components/announcements/AnnouncementList.tsx` - Announcements
- `src/components/quizzes/QuizList.tsx` - Quizzes

## 🌐 API Endpoints

### Base URL: `http://localhost:5000/api`

#### Announcements
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/announcements` | Get all announcements |
| GET | `/announcements/:id` | Get one announcement |
| POST | `/announcements` | Create announcement |
| PUT | `/announcements/:id` | Update announcement |
| DELETE | `/announcements/:id` | Delete announcement |

#### Quizzes
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/quizzes` | Get all quizzes |
| GET | `/quizzes/:id` | Get one quiz |
| POST | `/quizzes` | Create quiz |
| PUT | `/quizzes/:id` | Update quiz |
| DELETE | `/quizzes/:id` | Delete quiz |

## 🎨 Component Hierarchy

```
App
└── Router
    ├── Home (/)
    │   └── Login Button
    │
    └── Dashboard (/dashboard) [Protected]
        └── DashboardLayout
            ├── Sidebar
            │   ├── Announcements Link
            │   ├── Quizzes Link
            │   └── Logout Button
            │
            └── Outlet
                ├── /dashboard/announcements → AnnouncementList
                └── /dashboard/quizzes → QuizList
```

## 📦 Redux Store Structure

```javascript
{
  auth: {
    isAuthenticated: boolean
  },
  announcements: {
    announcements: Announcement[],
    loading: boolean,
    error: string | null
  },
  quizzes: {
    quizzes: Quiz[],
    loading: boolean,
    error: string | null
  }
}
```

## 🔐 Environment Variables

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/student-dashboard
NODE_ENV=development
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 🧪 Testing Commands

```bash
# Frontend tests
cd frontend
npm test                    # Run all tests
npm test -- --coverage      # With coverage
npm test -- --watch         # Watch mode

# Backend
# (No tests configured, but structure supports it)
```

## 📊 Sample Data

The seed script creates:
- **5 Announcements** for Spring 2026
  - Various priorities (high, medium, low)
  - Different authors
  - Published dates in January 2026

- **6 Quizzes** for Spring 2026
  - Different subjects (CS, Math, History, Chemistry, English)
  - Various statuses (active, upcoming, completed)
  - Due dates throughout January-February 2026

## 🎯 Key Features

### Authentication
- Fake login (no credentials)
- Redux state management
- Route protection via HOC
- Automatic redirect

### Dashboard
- Persistent sidebar (desktop)
- Drawer sidebar (mobile)
- Hover effects (white bg + white text)
- Responsive design

### Data Display
- Card-based layouts
- Color-coded priorities/statuses
- Loading states
- Error handling
- Smooth animations

## 🛠️ Common Tasks

### Add New Announcement (API)
```bash
curl -X POST http://localhost:5000/api/announcements \
  -H "Content-Type: application/json" \
  -d '{
    "title": "New Announcement",
    "content": "Content here",
    "semester": "Spring 2026",
    "priority": "high",
    "author": "Admin"
  }'
```

### Add New Quiz (API)
```bash
curl -X POST http://localhost:5000/api/quizzes \
  -H "Content-Type: application/json" \
  -d '{
    "title": "New Quiz",
    "description": "Description here",
    "subject": "Computer Science",
    "semester": "Spring 2026",
    "totalMarks": 50,
    "duration": 60,
    "dueDate": "2026-02-15",
    "status": "upcoming"
  }'
```

### Clear Database and Reseed
```bash
cd backend
npm run seed
```

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| MongoDB connection error | Ensure MongoDB is running |
| Port in use | Change PORT in .env |
| CORS error | Ensure backend is running |
| No data showing | Run `npm run seed` |
| Tests failing | Clear cache: `npm test -- --clearCache` |

## 📚 Documentation Files

- **README.md** - Main project documentation
- **SETUP.md** - Detailed setup instructions
- **CHECKLIST.md** - Setup verification checklist
- **ARCHITECTURE.md** - System architecture details
- **PROJECT_SUMMARY.md** - Project completion summary
- **QUICK_REFERENCE.md** - This file

## 🎓 Learning Resources

### React + TypeScript
- [React Docs](https://react.dev)
- [TypeScript Docs](https://www.typescriptlang.org/docs/)

### Redux Toolkit
- [Redux Toolkit Docs](https://redux-toolkit.js.org/)

### Material UI
- [MUI Docs](https://mui.com/)

### Express + MongoDB
- [Express Docs](https://expressjs.com/)
- [Mongoose Docs](https://mongoosejs.com/)

## 💡 Tips

1. **Development**: Use `npm run dev` for backend (auto-reload with nodemon)
2. **Debugging**: Check browser console and terminal logs
3. **API Testing**: Use Postman or curl for API testing
4. **Database**: Use MongoDB Compass for database visualization
5. **Code Quality**: Follow existing patterns when adding features

## ✅ Success Indicators

- ✅ Backend runs without errors
- ✅ Frontend runs without errors
- ✅ Can login and logout
- ✅ Data loads from database
- ✅ Sidebar navigation works
- ✅ Responsive on all devices
- ✅ Tests pass

---

**Happy Coding! 🚀**
