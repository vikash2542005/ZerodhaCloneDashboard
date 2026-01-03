import React from 'react';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>; // Or a proper loading component
  }

  if (!isAuthenticated()) {
    // Redirect to frontend signup page with dashboard origin
    window.location.href = 'http://localhost:5173/signup?from=dashboard';
    return null;
  }

  return children;
};

export default ProtectedRoute;
