import React from 'react';
import { Navigate } from 'react-router-dom';

const Dashboard: React.FC = () => {
    // Redirect to announcements by default
    return <Navigate to="/dashboard/announcements" replace />;
};

export default Dashboard;
