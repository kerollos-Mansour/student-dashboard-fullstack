import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { store } from './store/store';
import './i18n/config';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import DashboardLayout from './components/layout/DashboardLayout';
import AnnouncementList from './components/announcements/AnnouncementList';
import QuizList from './components/quizzes/QuizList';
import requireAuth from './hoc/requireAuth';

const theme = createTheme({
  palette: {
    primary: {
      main: '#2C5F6F', // Dark teal for sidebar
      light: '#3FBFBF',
      dark: '#1A3D47',
    },
    secondary: {
      main: '#3FBFBF', // Bright teal for accents
    },
    background: {
      default: '#F5F7FA',
      paper: '#FFFFFF',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700,
    },
    h2: {
      fontWeight: 700,
    },
    h4: {
      fontWeight: 600,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
  },
});

// Protected Dashboard Layout
const ProtectedDashboardLayout = requireAuth(DashboardLayout);

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Router>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<ProtectedDashboardLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="announcements" element={<AnnouncementList />} />
              <Route path="quizzes" element={<QuizList />} />
            </Route>
          </Routes>
        </Router>
      </ThemeProvider>
    </Provider>
  );
}

export default App;
