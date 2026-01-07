import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { AiOutlineMail, AiOutlineLock, AiOutlineUser } from 'react-icons/ai';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) return;

    setIsAuthenticating(true);
    try {
      await signup(email, password, name);
      navigate('/');
    } catch (err) {
      console.error(err);
    } finally {
      setIsAuthenticating(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white/5 backdrop-blur-xl p-10 rounded-[40px] shadow-2xl border border-white/10">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-brand-pink to-brand-pink-light bg-clip-text text-transparent italic drop-shadow-md">
            Create Account 💅
          </h1>
          <p className="text-gray-400 mt-2 text-sm font-medium">Join 21DEV Nails community</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
            <div className="relative">
              <AiOutlineUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Jiya Sharma"
                className="w-full pl-12 pr-4 py-4 bg-black/40 border border-white/10 rounded-2xl focus:ring-2 focus:ring-brand-pink text-white placeholder-gray-600 outline-none transition-all"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          </div>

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
                placeholder="Min 6 characters"
                className="w-full pl-12 pr-4 py-4 bg-black/40 border border-white/10 rounded-2xl focus:ring-2 focus:ring-brand-pink text-white placeholder-gray-600 outline-none transition-all"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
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
            {isAuthenticating ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>

        <div className="mt-10 text-center">
          <p className="text-gray-400 text-sm font-medium">
            Already have an account?{' '}
            <Link to="/login" className="text-brand-pink font-bold hover:underline drop-shadow-[0_0_8px_rgba(234,56,142,0.8)]">
              Log in instead
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
