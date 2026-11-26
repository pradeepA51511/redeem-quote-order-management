import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { Leaf, Lock, User, ShieldCheck, ArrowRight, Info } from 'lucide-react';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [isLoading, setIsLoading] = useState(false);
  
  const login = useStore((state) => state.login);
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/admin/dashboard';

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      const result = login(username.trim(), password);
      setIsLoading(false);

      if (result.success) {
        toast.success(`Welcome back, ${result.user.name}!`);
        navigate(from, { replace: true });
      } else {
        toast.error(result.error || 'Authentication failed');
      }
    }, 400);
  };

  const handleSelectRole = (u, p) => {
    setUsername(u);
    setPassword(p);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-3">
        <Link to="/" className="inline-flex items-center space-x-2.5 group">
          <div className="w-12 h-12 rounded-2xl bg-brand-600 flex items-center justify-center text-white shadow-lg shadow-brand-600/30">
            <Leaf className="w-6 h-6" />
          </div>
          <span className="text-2xl font-black tracking-tight text-gray-900 dark:text-white">
            REDEEM <span className="text-brand-600 dark:text-brand-400">OMS</span>
          </span>
        </Link>
        <h2 className="text-xl font-extrabold text-gray-900 dark:text-white">
          Staff & Management Login
        </h2>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Sign in to manage quote requests, commercial pricing, orders, and reports.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4 sm:px-0">
        <div className="bg-white dark:bg-gray-900 py-8 px-6 sm:px-10 shadow-xl rounded-3xl border border-gray-200 dark:border-gray-800 space-y-6">
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                Username
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-gray-400">
                  <User className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
                  placeholder="admin or manager"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                Password
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-gray-400">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
                  placeholder="admin123 or manager123"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-2 py-3 px-4 rounded-xl font-bold text-sm text-white bg-brand-600 hover:bg-brand-700 shadow-md shadow-brand-600/30 transition-all flex items-center justify-center gap-2"
            >
              <span>{isLoading ? 'Verifying Session...' : 'Sign In to Portal'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Demo Login Credentials Box */}
          <div className="pt-4 border-t border-gray-100 dark:border-gray-800 space-y-3">
            <div className="flex items-center gap-1.5 text-xs font-bold text-gray-700 dark:text-gray-300">
              <Info className="w-4 h-4 text-brand-600" />
              <span>Demo Role Credentials (Click to autofill):</span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                onClick={() => handleSelectRole('admin', 'admin123')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  username === 'admin' 
                    ? 'border-brand-500 bg-brand-50 dark:bg-brand-950/60 text-brand-900 dark:text-brand-300 font-bold' 
                    : 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/60 text-gray-700 dark:text-gray-300'
                }`}
              >
                <p className="font-bold">Staff Role</p>
                <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">admin / admin123</p>
                <p className="text-[10px] text-emerald-600 dark:text-emerald-400 mt-1">Quotes & Orders</p>
              </button>

              <button
                type="button"
                onClick={() => handleSelectRole('manager', 'manager123')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  username === 'manager' 
                    ? 'border-purple-500 bg-purple-50 dark:bg-purple-950/60 text-purple-900 dark:text-purple-300 font-bold' 
                    : 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/60 text-gray-700 dark:text-gray-300'
                }`}
              >
                <p className="font-bold">Manager Role</p>
                <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">manager / manager123</p>
                <p className="text-[10px] text-purple-600 dark:text-purple-400 mt-1">Full + Reports/Settings</p>
              </button>
            </div>

            <p className="text-[11px] text-gray-400 dark:text-gray-500 text-center leading-relaxed">
              * Note: In this academic/demo version, authentication is simulated and stored client-side in localStorage.
            </p>
          </div>

        </div>

        <div className="text-center mt-6">
          <Link to="/" className="text-xs font-semibold text-gray-500 hover:text-brand-600 dark:hover:text-brand-400">
            ← Return to Public Website
          </Link>
        </div>

      </div>

    </div>
  );
}
