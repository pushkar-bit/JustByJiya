import React, { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthLoader from './Auth/AuthLoader';
import Swal from 'sweetalert2';

const AdminRoute = ({ children }) => {
  const { user, isAdmin, loading } = useAuth();
  const [isVerified, setIsVerified] = React.useState(sessionStorage.getItem('admin_verified') === 'true');

  useEffect(() => {
    const verifyAdmin = async () => {
      if (!loading && user && isAdmin && !isVerified) {
        const { value: password } = await Swal.fire({
          title: 'Admin Verification',
          input: 'password',
          inputLabel: 'Enter security code',
          inputPlaceholder: 'Required to access admin panel',
          showCancelButton: true,
          confirmButtonColor: '#FBC2EB'
        });

        if (password === 'Jiya/18') {
          setIsVerified(true);
          sessionStorage.setItem('admin_verified', 'true');
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Unauthorized',
            text: 'Incorrect security code 🛡️'
          });
        }
      } else if (!loading && user && !isAdmin) {
        Swal.fire({
          icon: 'error',
          title: 'Access Denied',
          text: 'This area is restricted to administrators 🛡️',
        });
      }
    };
    verifyAdmin();
  }, [user, isAdmin, loading, isVerified]);

  if (loading) return <AuthLoader />;

  if (!user || !isAdmin || !isVerified) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default AdminRoute;
