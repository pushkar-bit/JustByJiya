import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Page Imports
import HomePage from '../pages/HomePage';
import ProductPage from '../pages/ProductPage';
import FavoritesPage from '../pages/FavoritesPage';
import CartPage from '../pages/CartPage';
import ProfilePage from '../pages/ProfilePage';
import ReviewsPage from '../pages/ReviewsPage';
import LoginPage from '../pages/LoginPage';
import SignupPage from '../pages/SignupPage';
import AdminLoginPage from '../pages/AdminLoginPage';
import ProtectedRoute from '../components/ProtectedRoute';

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/product/:id" element={<ProductPage />} />
      <Route path="/favorites" element={<FavoritesPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/reviews" element={<ReviewsPage />} />
      
      {/* Protected Routes */}
      <Route path="/profile" element={
        <ProtectedRoute>
          <ProfilePage />
        </ProtectedRoute>
      } />
      
      {/* Auth Routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/admin-login" element={<AdminLoginPage />} />
      
      {/* Admin Protected Route */}
      <Route path="/admin-dashboard" element={
        <ProtectedRoute adminOnly={true}>
          <div className="p-20 text-center font-black uppercase italic text-pink-500 tracking-tighter min-h-[50vh] flex items-center justify-center">
             <div className="p-10 border-4 border-pink-100 rounded-[4rem] bg-white shadow-2xl shadow-pink-100">
                Admin Control Panel
             </div>
          </div>
        </ProtectedRoute>
      } />
      
      {/* Dynamic Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRouter;
