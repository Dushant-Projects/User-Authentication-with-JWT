import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import authService from './services/authService';

export default function PrivateRoute({ children }) {
  const location = useLocation();
  const token = authService.getToken();
  const isAuthenticated = token && !authService.isTokenExpired(token);

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return children;
}
