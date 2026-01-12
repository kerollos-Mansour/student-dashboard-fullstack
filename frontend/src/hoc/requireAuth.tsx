import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';

interface RequireAuthProps {
    children: React.ReactElement;
}

const requireAuth = (Component: React.ComponentType<any>) => {
    return (props: any) => {
        const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

        if (!isAuthenticated) {
            return <Navigate to="/" replace />;
        }

        return <Component {...props} />;
    };
};

export default requireAuth;
