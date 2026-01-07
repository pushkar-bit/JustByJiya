import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Explore from './pages/Explore'
import Reviews from './pages/Reviews'
import Favorites from './pages/Favorites'
import Cart from './pages/Cart'
import Profile from './pages/Profile'
import Login from './pages/Login'
import Register from './pages/Register'
import TryOn from './pages/TryOn'
import TryOn3D from './pages/TryOn3D'
import AISuggestions from './pages/AISuggestions'
import Checkout from './pages/Checkout'
import OrderSuccess from './pages/OrderSuccess'
import ProtectedRoute from './components/ProtectedRoute'
import AdminRoute from './components/AdminRoute'
import AdminDashboard from './pages/AdminDashboard'
import AdminProducts from './pages/AdminProducts'
import AdminAddProduct from './pages/AdminAddProduct'
import AuthLoader from './components/Auth/AuthLoader'
import { useAuth } from './context/AuthContext'

function App() {
  const { loading } = useAuth();

  if (loading) return <AuthLoader />;

  return (
    <div className="min-h-screen bg-brand-dark pb-20 md:pb-0 md:pt-20">
      <Navbar />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/categories" element={<Home />} />
        <Route path="/product/:id" element={<Home />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/ai-picks" element={<AISuggestions />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/try-on" element={<TryOn />} />
        <Route path="/try-on-3d" element={<TryOn3D />} />

        {/* Protected Customer Routes */}
        <Route path="/favorites" element={
          <ProtectedRoute>
            <Favorites />
          </ProtectedRoute>
        } />
        <Route path="/favourites" element={<Navigate to="/favorites" replace />} />
        <Route path="/cart" element={
          <ProtectedRoute>
            <Cart />
          </ProtectedRoute>
        } />
        <Route path="/profile" element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        } />
        <Route path="/checkout" element={
          <ProtectedRoute>
            <Checkout />
          </ProtectedRoute>
        } />
        <Route path="/order-success" element={
          <ProtectedRoute>
            <OrderSuccess />
          </ProtectedRoute>
        } />

        {/* Admin Routes */}
        <Route path="/admin" element={
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        } />
        <Route path="/admin/products" element={
          <AdminRoute>
            <AdminProducts />
          </AdminRoute>
        } />
        <Route path="/admin/add" element={
          <AdminRoute>
            <AdminAddProduct />
          </AdminRoute>
        } />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  )
}

export default App
