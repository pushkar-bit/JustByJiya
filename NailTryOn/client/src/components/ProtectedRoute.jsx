import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthLoader from './Auth/AuthLoader';
import Swal from 'sweetalert2';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <AuthLoader />;
  }

  if (!user) {
    Swal.fire({
      icon: 'warning',
      title: 'Login Required',
      text: 'Please sign in to access this page ✨',
      confirmButtonColor: '#f3a683',
    });
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute;
