import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Mail, Lock, ArrowRight } from 'lucide-react';

const Login = ({ getUser }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`${import.meta.env.VITE_SERVER_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        toast.success(data.message || 'Login successful!');
        if (getUser) getUser();
        navigate('/');
      } else {
        toast.error(data.message || 'Invalid credentials.');
      }
    } catch (error) {
      toast.error('Login error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#121212] flex items-center justify-center px-4 py-16 transition-colors">
      <div className="w-full max-w-md bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-8 md:p-10 rounded-sm shadow-xl space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <p className="text-xs font-semibold uppercase tracking-mega text-[#8C5A4C]">ATELIER PORTAL</p>
          <h1 className="font-serif text-3xl font-semibold text-black dark:text-white">Welcome Back</h1>
          <p className="text-xs text-neutral-500 uppercase tracking-wider">Access your saved bag & exclusive order history</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          {/* Email Field */}
          <div className="space-y-1">
            <label className="text-[10px] font-semibold uppercase tracking-widest text-neutral-600 dark:text-neutral-400">
              Email Address
            </label>
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input
                type="email"
                name="email"
                required
                placeholder="client@nsfashion.com"
                value={formData.email}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-3 bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 text-xs text-black dark:text-white rounded-sm focus:outline-none focus:border-black"
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-semibold uppercase tracking-widest text-neutral-600 dark:text-neutral-400">
                Password
              </label>
              <a href="#" className="text-[10px] uppercase tracking-wider text-neutral-400 hover:text-black dark:hover:text-white">
                Forgot?
              </a>
            </div>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input
                type="password"
                name="password"
                required
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                className="w-full pl-10 pr-10 py-3 bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 text-xs text-black dark:text-white rounded-sm focus:outline-none focus:border-black"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-black text-white dark:bg-white dark:text-black text-xs font-semibold uppercase tracking-widest hover:opacity-90 transition-opacity flex items-center justify-center space-x-2 rounded-sm pt-4"
          >
            <span>{loading ? 'AUTHENTICATING...' : 'SIGN IN TO ACCOUNT'}</span>
            <ArrowRight size={14} />
          </button>
        </form>

        {/* Footer Link */}
        <div className="text-center border-t border-neutral-200 dark:border-neutral-800 pt-6">
          <p className="text-xs text-neutral-500">
            Don't have an account yet?{' '}
            <Link to="/register" className="font-semibold text-black dark:text-white underline">
              Create Client Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;