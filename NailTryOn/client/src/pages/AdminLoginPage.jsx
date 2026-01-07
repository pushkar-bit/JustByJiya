import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const AdminLoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, token, role } = useAuth();
  const navigate = useNavigate();

  // Redirect if already logged in as admin
  useEffect(() => {
    if (token && role === 'admin') navigate('/admin-dashboard');
  }, [token, role, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('/api/auth/login', { email, password });
      if (res.data.user.role !== 'admin') {
        alert('Access denied. Not an admin account.');
        return;
      }
      login(res.data.user, res.data.token, 'admin');
      navigate('/admin-dashboard');
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-dark px-6">
      <div className="w-full max-w-md bg-white/5 backdrop-blur-xl rounded-[3rem] p-10 border border-white/10 shadow-2xl">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-brand-pink text-white rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl font-black shadow-[0_0_20px_rgba(234,56,142,0.4)]">A</div>
          <h1 className="text-2xl font-black text-white">Admin Portal</h1>
          <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mt-1">Authorized Access Only</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-tighter ml-1">Admin Email</label>
            <input 
              type="email" 
              required
              className="w-full bg-black/40 border-white/10 text-white rounded-xl py-3.5 px-5 focus:ring-2 focus:ring-brand-pink transition-all placeholder:text-gray-600 text-sm font-bold border outline-none"
              placeholder="admin@brand.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-tighter ml-1">Secret Key</label>
            <input 
              type="password" 
              required
              className="w-full bg-black/40 border-white/10 text-white rounded-xl py-3.5 px-5 focus:ring-2 focus:ring-brand-pink transition-all placeholder:text-gray-600 text-sm font-bold border outline-none"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-4 bg-brand-pink text-white rounded-xl font-black hover:brightness-110 active:scale-95 transition-all disabled:opacity-50 shadow-[0_4px_0_rgb(160,20,80)]"
          >
            {loading ? 'Authenticating...' : 'Enter Dashboard'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLoginPage;
