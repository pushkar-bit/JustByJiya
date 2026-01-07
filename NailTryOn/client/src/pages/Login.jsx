import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { AiOutlineMail, AiOutlineLock } from 'react-icons/ai';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const { login, loginAsGuest } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) return;

    setIsAuthenticating(true);
    try {
      const user = await login(email, password);
      // If admin logs in, redirected handled by App.jsx or here
      if (user.email === 'pushkarj32@gmail.com') {
        navigate('/admin/dashboard');
      } else {
        navigate(from, { replace: true });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsAuthenticating(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white/5 backdrop-blur-xl p-10 rounded-[40px] shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/10">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-brand-pink to-brand-pink-light bg-clip-text text-transparent italic drop-shadow-md">
            Welcome Back ✨
          </h1>
          <p className="text-gray-400 mt-2 text-sm font-medium">Log in to your nail studio</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
            <div className="relative">
              <AiOutlineMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full pl-12 pr-4 py-4 bg-black/40 border border-white/10 rounded-2xl focus:ring-2 focus:ring-brand-pink text-white placeholder-gray-600 outline-none transition-all"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Password</label>
            <div className="relative">
              <AiOutlineLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="password"
                placeholder="••••••••"
                className="w-full pl-12 pr-4 py-4 bg-black/40 border border-white/10 rounded-2xl focus:ring-2 focus:ring-brand-pink text-white placeholder-gray-600 outline-none transition-all"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isAuthenticating}
            className={`w-full py-4 rounded-2xl font-black uppercase tracking-widest text-sm transition-all shadow-lg active:scale-95 ${
              isAuthenticating 
                ? 'bg-gray-800 text-gray-500 animate-pulse cursor-not-allowed' 
                : 'bg-brand-pink text-white shadow-[0_4px_0_rgb(160,20,80)] hover:brightness-110'
            }`}
          >
            {isAuthenticating ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-10 text-center space-y-4">
          <p className="text-gray-400 text-sm font-medium">
            Don't have an account?{' '}
            <Link to="/register" className="text-brand-pink font-bold hover:underline drop-shadow-[0_0_8px_rgba(234,56,142,0.8)]">
              Join the studio
            </Link>
          </p>

          <div className="relative flex items-center justify-center my-6">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-white/10"></span>
            </div>
            <span className="relative px-4 bg-[#050505] text-xs text-gray-500 uppercase tracking-widest font-black">or</span>
          </div>

          <button
            onClick={() => {
              loginAsGuest();
              navigate(from, { replace: true });
            }}
            type="button"
            className="w-full py-4 rounded-2xl font-black uppercase tracking-widest text-sm transition-all border border-white/10 bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white hover:border-white/20 active:scale-95"
          >
            Continue as Guest
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
