# System Architecture

## Overview

This document describes the architecture of the Student Dashboard application.

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         CLIENT                              │
│                     (Web Browser)                           │
└────────────────────────┬────────────────────────────────────┘
                         │
                         │ HTTP/HTTPS
                         │
┌────────────────────────▼────────────────────────────────────┐
│                    FRONTEND                                 │
│              React + TypeScript                             │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐  │
│  │              Components Layer                        │  │
│  │  • Home Page                                        │  │
│  │  • Dashboard Layout (Sidebar)                       │  │
│  │  • Announcement List                                │  │
│  │  • Quiz List                                        │  │
│  └─────────────────────────────────────────────────────┘  │
│                         │                                   │
│  ┌─────────────────────▼───────────────────────────────┐  │
│  │              State Management                        │  │
│  │           Redux Toolkit Store                        │  │
│  │  • Auth Slice (login/logout)                        │  │
│  │  • Announcements Slice (CRUD)                       │  │
│  │  • Quizzes Slice (CRUD)                             │  │
│  └─────────────────────────────────────────────────────┘  │
│                         │                                   │
│  ┌─────────────────────▼───────────────────────────────┐  │
│  │              Services Layer                          │  │
│  │              Axios API Client                        │  │
│  │  • Announcement API                                  │  │
│  │  • Quiz API                                          │  │
│  └─────────────────────────────────────────────────────┘  │
└────────────────────────┬────────────────────────────────────┘
                         │
                         │ REST API
                         │ (JSON)
                         │
┌────────────────────────▼────────────────────────────────────┐
│                     BACKEND                                 │
│              Node.js + Express                              │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐  │
│  │              Routes Layer                            │  │
│  │  • /api/announcements                               │  │
│  │  • /api/quizzes                                     │  │
│  │  • /api/health                                      │  │
│  └─────────────────────┬───────────────────────────────┘  │
│                         │                                   │
│  ┌─────────────────────▼───────────────────────────────┐  │
│  │            Controllers Layer                         │  │
│  │  • Announcement Controller (CRUD)                   │  │
│  │  • Quiz Controller (CRUD)                           │  │
│  └─────────────────────┬───────────────────────────────┘  │
│                         │                                   │
│  ┌─────────────────────▼───────────────────────────────┐  │
│  │              Models Layer                            │  │
│  │           Mongoose Schemas                           │  │
│  │  • Announcement Model                               │  │
│  │  • Quiz Model                                       │  │
│  └─────────────────────────────────────────────────────┘  │
└────────────────────────┬────────────────────────────────────┘
                         │
                         │ MongoDB Protocol
                         │
┌────────────────────────▼────────────────────────────────────┐
│                     DATABASE                                │
│                     MongoDB                                 │
│                                                             │
│  Collections:                                               │
│  • announcements                                            │
│  • quizzes                                                  │
└─────────────────────────────────────────────────────────────┘
```

## Data Flow

### 1. Authentication Flow

```
User clicks "Login"
    │
    ▼
dispatch(login()) → Redux updates auth state
    │
    ▼
requireAuth HOC checks auth state
    │
    ├─ Authenticated → Allow access to Dashboard
    │
    └─ Not Authenticated → Redirect to Home
```

### 2. Data Fetching Flow (Announcements/Quizzes)

```
Component mounts
    │
    ▼
useEffect() triggers
    │
    ▼
dispatch(fetchAnnouncements())
    │
    ▼
Redux Thunk makes API call
    │
    ▼
Axios → GET /api/announcements
    │
    ▼
Express Route → Controller
    │
    ▼
Controller → Mongoose Model
    │
    ▼
MongoDB Query
    │
    ▼
Data returned through layers
    │
    ▼
Redux updates state
    │
    ▼
Component re-renders with data
```

## Frontend Architecture

### Component Hierarchy

```
App
├── Router
    ├── Home (Public)
    │   └── Login Button
    │
    └── Dashboard (Protected by requireAuth HOC)
        ├── DashboardLayout
        │   ├── Sidebar
        │   │   ├── Announcements Link
        │   │   ├── Quizzes Link
        │   │   └── Logout Button
        │   │
        │   └── Main Content (Outlet)
        │       ├── AnnouncementList
        │       │   └── AnnouncementCard[]
        │       │
        │       └── QuizList
        │           └── QuizCard[]
```

### Redux Store Structure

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

## Backend Architecture

### MVC Pattern

```
Request
    │
    ▼
┌─────────────────┐
│     Routes      │  ← Define endpoints
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Controllers    │  ← Business logic
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│     Models      │  ← Data schemas
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│    Database     │  ← MongoDB
└─────────────────┘
```

### API Endpoints

#### Announcements
- `GET /api/announcements` - Get all (with optional semester filter)
- `GET /api/announcements/:id` - Get one
- `POST /api/announcements` - Create
- `PUT /api/announcements/:id` - Update
- `DELETE /api/announcements/:id` - Delete

#### Quizzes
- `GET /api/quizzes` - Get all (with optional semester filter)
- `GET /api/quizzes/:id` - Get one
- `POST /api/quizzes` - Create
- `PUT /api/quizzes/:id` - Update
- `DELETE /api/quizzes/:id` - Delete

## Security Considerations

1. **CORS**: Configured to allow frontend origin
2. **Environment Variables**: Sensitive data in .env (gitignored)
3. **Input Validation**: Mongoose schema validation
4. **Error Handling**: Centralized error middleware
5. **Route Protection**: requireAuth HOC on frontend

## Scalability Considerations

1. **Database Indexing**: Indexes on semester and date fields
2. **Modular Architecture**: Easy to add new features
3. **State Management**: Redux for predictable state
4. **Component Reusability**: All components are reusable
5. **API Design**: RESTful, stateless

## Technology Stack Summary

### Frontend
- **Framework**: React 18
- **Language**: TypeScript
- **State**: Redux Toolkit
- **UI**: Material UI v5
- **Routing**: React Router v6
- **HTTP**: Axios
- **i18n**: react-i18next
- **Testing**: Jest + React Testing Library

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **ODM**: Mongoose
- **Environment**: dotenv
- **CORS**: cors middleware

## Development Workflow

1. **Backend First**: Set up API and database
2. **Frontend Integration**: Connect to API
3. **State Management**: Implement Redux
4. **UI Components**: Build with Material UI
5. **Testing**: Write unit and integration tests
6. **Documentation**: Comprehensive README files

## Deployment Considerations

### Backend
- Environment variables for production
- MongoDB Atlas for cloud database
- Process manager (PM2) for Node.js
- Reverse proxy (Nginx)

### Frontend
- Build for production: `npm run build`
- Serve static files
- Environment-specific API URLs
- CDN for assets

## Future Enhancements

1. **Authentication**: JWT-based real authentication
2. **Authorization**: Role-based access control
3. **Real-time**: WebSocket for live updates
4. **File Upload**: Attachment support
5. **Notifications**: Email/Push notifications
6. **Analytics**: Usage tracking
7. **Caching**: Redis for performance
8. **Testing**: E2E tests with Cypress
