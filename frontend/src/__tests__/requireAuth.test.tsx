import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../store/slices/authSlice';
import announcementReducer from '../store/slices/announcementSlice';
import quizReducer from '../store/slices/quizSlice';
import requireAuth from '../hoc/requireAuth';

const TestComponent = () => <div>Protected Content</div>;
const ProtectedComponent = requireAuth(TestComponent);

const createMockStore = (isAuthenticated: boolean) => {
    return configureStore({
        reducer: {
            auth: authReducer,
            announcements: announcementReducer,
            quizzes: quizReducer,
        },
        preloadedState: {
            auth: { isAuthenticated },
            announcements: { announcements: [], loading: false, error: null },
            quizzes: { quizzes: [], loading: false, error: null },
        },
    });
};

describe('requireAuth HOC', () => {
    it('redirects to home when not authenticated', () => {
        const store = createMockStore(false);
        render(
            <Provider store={store}>
                <BrowserRouter>
                    <ProtectedComponent />
                </BrowserRouter>
            </Provider>
        );

        expect(screen.queryByText('Protected Content')).not.toBeInTheDocument();
    });

    it('renders component when authenticated', () => {
        const store = createMockStore(true);
        render(
            <Provider store={store}>
                <BrowserRouter>
                    <ProtectedComponent />
                </BrowserRouter>
            </Provider>
        );

        expect(screen.getByText('Protected Content')).toBeInTheDocument();
    });
});
