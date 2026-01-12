import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
    en: {
        translation: {
            // Navigation
            'nav.announcements': 'Announcements',
            'nav.quizzes': 'Quizzes',
            'nav.logout': 'Logout',

            // Home Page
            'home.title': 'Student Dashboard',
            'home.subtitle': 'Welcome to your academic portal',
            'home.description':
                'Access your announcements and quizzes for the current semester. Stay updated with important information and upcoming assessments.',
            'home.login': 'Login to Dashboard',

            // Dashboard
            'dashboard.welcome': 'Welcome to Dashboard',
            'dashboard.semester': 'Spring 2026 Semester',

            // Announcements
            'announcements.title': 'Announcements',
            'announcements.noData': 'No announcements available',
            'announcements.priority': 'Priority',
            'announcements.author': 'Author',
            'announcements.date': 'Published',
            'announcements.high': 'High',
            'announcements.medium': 'Medium',
            'announcements.low': 'Low',

            // Quizzes
            'quizzes.title': 'Quizzes',
            'quizzes.noData': 'No quizzes available',
            'quizzes.subject': 'Subject',
            'quizzes.marks': 'Marks',
            'quizzes.duration': 'Duration',
            'quizzes.dueDate': 'Due Date',
            'quizzes.status': 'Status',
            'quizzes.upcoming': 'Upcoming',
            'quizzes.active': 'Active',
            'quizzes.completed': 'Completed',
            'quizzes.minutes': 'minutes',

            // Common
            'common.loading': 'Loading...',
            'common.error': 'An error occurred',
        },
    },
};

i18n.use(initReactI18next).init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
        escapeValue: false,
    },
});

export default i18n;
