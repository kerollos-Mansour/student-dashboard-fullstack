import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../store/slices/authSlice';
import Home from '../pages/Home';

const createMockStore = () => {
    return configureStore({
        reducer: {
            auth: authReducer,
        },
    });
};

describe('Home Component', () => {
    it('renders home page with title', () => {
        const store = createMockStore();
        render(
            <Provider store={store}>
                <BrowserRouter>
                    <Home />
                </BrowserRouter>
            </Provider>
        );

        expect(screen.getByText(/Student Dashboard/i)).toBeInTheDocument();
    });

    it('renders login button', () => {
        const store = createMockStore();
        render(
            <Provider store={store}>
                <BrowserRouter>
                    <Home />
                </BrowserRouter>
            </Provider>
        );

        expect(screen.getByRole('button', { name: /Login to Dashboard/i })).toBeInTheDocument();
    });
});
