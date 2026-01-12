# Student Dashboard - Full Stack Application

A modern, full-stack student dashboard application built with React, TypeScript, Redux, and Node.js.

## 🚀 Live Demo
[Add your deployed URL here]

## 📋 Project Overview

This is a complete full-stack application for managing student announcements and quizzes for the current semester. Built as part of the Anyware Software Fullstack Challenge.

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Redux Toolkit** for state management
- **Material UI v7** for UI components
- **React Router v6** for navigation
- **Axios** for API calls
- **react-i18next** for internationalization
- **Jest** & **React Testing Library** for testing

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose
- **RESTful API** architecture
- **CORS** enabled
- **Environment-based** configuration

## ✨ Features

- ✅ **Authentication**: Fake login/logout (no credentials required)
- ✅ **Protected Routes**: HOC-based route protection
- ✅ **Announcements**: View and manage student announcements
- ✅ **Quizzes**: View and manage student quizzes
- ✅ **Responsive Design**: Works on all screen sizes
- ✅ **Modern UI**: Teal-themed professional design
- ✅ **Search & Notifications**: Enhanced user experience
- ✅ **i18n Ready**: Prepared for multi-language support
- ✅ **Full CRUD**: Complete Create, Read, Update, Delete operations

## 📁 Project Structure

```
student-dashboard-fullstack/
├── backend/                 # Node.js + Express backend
│   ├── src/
│   │   ├── config/         # Database configuration
│   │   ├── controllers/    # Business logic
│   │   ├── models/         # Mongoose schemas
│   │   ├── routes/         # API routes
│   │   ├── middleware/     # Custom middleware
│   │   └── app.js         # Express app setup
│   ├── scripts/
│   │   └── seed.js        # Database seeding
│   ├── .env.example       # Environment template
│   └── server.js          # Entry point
│
├── frontend/               # React + TypeScript frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── store/         # Redux store & slices
│   │   ├── services/      # API services
│   │   ├── hoc/           # Higher Order Components
│   │   ├── i18n/          # Internationalization
│   │   └── __tests__/     # Test files
│   └── public/            # Static assets
│
└── docs/                  # Documentation
    ├── README.md
    ├── SETUP.md
    ├── ARCHITECTURE.md
    └── ...
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/YOUR_USERNAME/student-dashboard-fullstack.git
cd student-dashboard-fullstack
```

2. **Backend Setup**
```bash
cd backend
npm install

# Create .env file
cp .env.example .env
# Edit .env with your MongoDB connection string

# Seed the database
npm run seed

# Start the server
npm run dev
```

3. **Frontend Setup** (in a new terminal)
```bash
cd frontend
npm install

# Start the development server
npm start
```

4. **Access the Application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api

## 🧪 Running Tests

### Frontend Tests
```bash
cd frontend
npm test
```

### Backend Tests
```bash
cd backend
npm test
```

## 📚 API Endpoints

### Announcements
- `GET /api/announcements` - Get all announcements
- `GET /api/announcements/:id` - Get single announcement
- `POST /api/announcements` - Create announcement
- `PUT /api/announcements/:id` - Update announcement
- `DELETE /api/announcements/:id` - Delete announcement

### Quizzes
- `GET /api/quizzes` - Get all quizzes
- `GET /api/quizzes/:id` - Get single quiz
- `POST /api/quizzes` - Create quiz
- `PUT /api/quizzes/:id` - Update quiz
- `DELETE /api/quizzes/:id` - Delete quiz

## 🎨 Design Features

- **Modern Teal Theme**: Professional color scheme
- **Responsive Layout**: Mobile, tablet, and desktop support
- **Material Design**: Following Material UI guidelines
- **Smooth Animations**: Enhanced user experience
- **Accessibility**: WCAG compliant

## 📖 Documentation

For detailed documentation, see:
- [Setup Guide](SETUP.md)
- [Architecture](ARCHITECTURE.md)
- [API Reference](QUICK_REFERENCE.md)
- [UI Guide](UI_GUIDE.md)

## ⏱️ Development Time

**Total Time**: ~12 hours
- Backend Development: 4 hours
- Frontend Development: 6 hours
- Testing & Documentation: 2 hours

## 🔧 Environment Variables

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

## 🤝 Contributing

This is a challenge project, but suggestions are welcome!

## 📝 License

MIT License - feel free to use this project for learning purposes.

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)

## 🙏 Acknowledgments

- Built for Anyware Software Fullstack Challenge
- Material UI for the component library
- MongoDB for the database
- React team for the amazing framework

## 📸 Screenshots

### Home Page
![Home Page](screenshots/home.png)

### Dashboard - Announcements
![Announcements](screenshots/announcements.png)

### Dashboard - Quizzes
![Quizzes](screenshots/quizzes.png)

---

**Note**: This project uses Create React App as the boilerplate for the frontend. All custom code is clearly documented and separated from boilerplate code.

**Built with ❤️ using React, TypeScript, Node.js, and MongoDB**
