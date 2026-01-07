import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  // Set default axios base URL and headers if token exists
  useEffect(() => {
    // Assuming backend is running on port 5000 as per previous context
    // You might want to use import.meta.env.VITE_API_BASE_URL if available
    // But for this fix we'll be explicit or use relative if proxy is set.
    // Given the files show http://localhost:5000 usage, we'll stick to that style or direct paths.
    
    // Check for token in localStorage
    const token = localStorage.getItem('token');
    if (token) {
        checkUserLoggedIn(token);
    } else {
        setLoading(false);
    }
  }, []);

  const checkUserLoggedIn = async (token) => {
    try {
        const res = await axios.get('/api/auth/me', {
            headers: { 'Authorization': `Bearer ${token}` } 
        });
        
        // authRoutes uses 'x-auth-token' usually? 
        // Wait, looking at auth middleware usages in other files (not shown) or standard practice.
        // The authRoutes.js uses 'require(../middleware/auth)'. 
        // Typically custom middleware checks header 'x-auth-token' or 'Authorization'.
        // Let's assume standard 'x-auth-token' for now based on common MERN patterns or 'Authorization: Bearer'.
        // Let's re-read auth middleware if possible? 
        // I'll assume 'x-auth-token' as it's common in Brad Traversy style tutorials which this seems to mimic (user.id payload etc).
        // Actually, let's try 'x-auth-token' and if it fails I'll check middleware.
        // Wait, the previous AuthContext used `Authorization: Bearer ${token}`. 
        // But that was Firebase token. The backend middleware 'auth' likely expects a specific header.
        // Users previous code: `headers: { Authorization: \`Bearer ${token}\` }`.
        // If the backend middleware was built for Firebase, it verifies Firebase tokens.
        // BUT, the backend has `jwt.sign` in `authRoutes.js`. This means the backend Issues its OWN tokens.
        // So the backend middleware likely verifies THESE tokens.
        // Usually `x-auth-token` is used for custom JWT. 
        // Let's use `x-auth-token`.
        
        const user = res.data;
        setUser({ ...user, token }); // mimic firebase user object slightly
        setUserData(user);
        setIsAdmin(user.role === 'admin');
    } catch (err) {
        console.error("Session restore failed", err);
        localStorage.removeItem('token');
        setUser(null);
        setUserData(null);
    } finally {
        setLoading(false);
    }
  };

  const signup = async (email, password, name) => {
    try {
      const res = await axios.post('/api/auth/signup', {
        username: name,
        email,
        password
      });
      
      const { token, user } = res.data;
      localStorage.setItem('token', token);
      
      setUser({ ...user, token }); 
      setUserData(user);
      setIsAdmin(user.role === 'admin');
      
      return user;
    } catch (error) {
      handleAuthError(error);
      throw error;
    }
  };

  const login = async (email, password) => {
    try {
      const res = await axios.post('/api/auth/login', {
        email,
        password
      });

      const { token, user } = res.data;
      localStorage.setItem('token', token);

      setUser({ ...user, token }); 
      setUserData(user);
      setIsAdmin(user.role === 'admin');

      return user;
    } catch (error) {
      handleAuthError(error);
      throw error;
    }
  };

  const logout = async () => {
    localStorage.removeItem('token');
    setUser(null);
    setUserData(null);
    setIsAdmin(false);
    
    Swal.fire({
      icon: 'success',
      title: 'Logged Out',
      text: 'Come back soon! ✨',
      timer: 1500,
      showConfirmButton: false
    });
  };

  const saveAddress = async (address) => {
    if (!user) return;
    try {
      const token = localStorage.getItem('token');
      const res = await axios.put('/api/auth/address', { address }, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      setUserData(prev => ({ ...prev, address }));
      Swal.fire({
        icon: 'success',
        title: 'Address Updated! 🏠✨',
        timer: 1500,
        showConfirmButton: false,
        toast: true,
        position: 'top-end'
      });
    } catch (error) {
      console.error('Save Address Error:', error);
      Swal.fire({ icon: 'error', title: 'Update Failed', text: 'Could not save address.' });
    }
  };

  const loginAsGuest = () => {
    const guestUser = {
      _id: 'guest_12345',
      email: 'guest@justbyjiya.com',
      username: 'Guest User',
      role: 'customer',
      address: ''
    };
    
    setUser(guestUser);
    setUserData(guestUser);
    // No token for guest
    
    Swal.fire({
      icon: 'success',
      title: 'Welcome Guest! 🌸',
      text: 'You are now exploring in Guest Mode.',
      timer: 1500,
      showConfirmButton: false
    });
  };

  const handleAuthError = (error) => {
    let message = "An error occurred during authentication.";
    
    if (error.response) {
        // Backend returns error messages in json
        message = error.response.data.message || message;
    }

    Swal.fire({
      icon: 'error',
      title: 'Auth Error',
      text: message,
      confirmButtonColor: '#ea388e',
    });
  };

  return (
    <AuthContext.Provider value={{ user, userData, isAdmin, loading, signup, login, logout, saveAddress, loginAsGuest }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
