# Frontend README

## Setup Instructions

1. **Install Dependencies**
```bash
npm install
```

2. **Configure Environment Variables**

Create a `.env` file in the frontend directory:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

3. **Start Development Server**

```bash
npm start
```

The app will open at `http://localhost:3000`

4. **Run Tests**

```bash
npm test
```

5. **Build for Production**

```bash
npm run build
```

## Features

### Authentication
- Fake login (no credentials required)
- Redux-managed authentication state
- Protected routes using `requireAuth` HOC

### Dashboard
- Responsive sidebar navigation
- Announcements view
- Quizzes view
- Material UI components
- Hover effects on sidebar items

### Internationalization
- i18n ready using react-i18next
- All text uses translation keys
- Easy to add new languages

## Project Structure

```
frontend/
├── public/
├── src/
│   ├── components/
│   │   ├── announcements/
│   │   │   └── AnnouncementList.tsx
│   │   ├── quizzes/
│   │   │   └── QuizList.tsx
│   │   └── layout/
│   │       └── DashboardLayout.tsx
│   ├── hoc/
│   │   └── requireAuth.tsx       # Route protection HOC
│   ├── pages/
│   │   ├── Home.tsx
│   │   └── Dashboard.tsx
│   ├── store/
│   │   ├── slices/
│   │   │   ├── authSlice.ts
│   │   │   ├── announcementSlice.ts
│   │   │   └── quizSlice.ts
│   │   ├── store.ts
│   │   └── hooks.ts              # Typed Redux hooks
│   ├── services/
│   │   └── api.ts                # API service layer
│   ├── i18n/
│   │   └── config.ts             # i18n configuration
│   ├── __tests__/
│   │   ├── Home.test.tsx
│   │   ├── authSlice.test.ts
│   │   └── requireAuth.test.tsx
│   ├── App.tsx
│   └── index.tsx
├── .env
├── package.json
└── tsconfig.json
```

## Technology Stack

- **React 18** with TypeScript
- **Redux Toolkit** for state management
- **Material UI v5** for components
- **React Router v6** for navigation
- **Axios** for API calls
- **i18next** for internationalization
- **Jest** & **React Testing Library** for testing

## Design Features

- Gradient backgrounds
- Smooth hover animations
- Responsive design for all screen sizes
- Material UI theme customization
- Card-based layouts
- Color-coded status indicators

## Testing

Run tests with:
```bash
npm test
```

Tests include:
- Component unit tests
- Redux slice tests
- HOC integration tests
