import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, token, role } = useAuth();
  const navigate = useNavigate();

  // Redirect if already logged in
  useEffect(() => {
    if (token) navigate(role === 'admin' ? '/admin' : '/profile');
  }, [token, role, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('/api/auth/login', { email, password });
      login(res.data.user, res.data.token, res.data.user.role);
      // Explicit redirect based on role
      if (res.data.user.role === 'admin') {
        navigate('/admin-dashboard');
      } else {
        navigate('/profile');
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-6">
      <div className="w-full max-w-md bg-white rounded-3xl p-10 border border-pink-50 shadow-sm transition-all hover:shadow-md">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-extrabold text-gray-800 mb-2">Welcome Back 💅</h1>
          <p className="text-gray-400 text-sm font-medium">Log in to your glossy world.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
            <input 
              type="email" 
              required
              className="w-full bg-pink-50/30 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-pink-200 transition-all placeholder:text-pink-100 text-sm font-medium"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Password</label>
            <input 
              type="password" 
              required
              className="w-full bg-pink-50/30 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-pink-200 transition-all placeholder:text-pink-100 text-sm font-medium"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-4 bg-gradient-to-r from-pink-400 to-rose-400 text-white rounded-2xl font-bold shadow-lg shadow-pink-100 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
          >
            {loading ? 'Please wait...' : 'Log In'}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-gray-400">
          New here? <Link to="/signup" className="text-pink-400 font-bold hover:underline">Create Account</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
