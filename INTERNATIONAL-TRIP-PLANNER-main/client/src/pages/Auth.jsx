import React, { useState } from 'react';
import { Mail, Lock, User, Eye, EyeOff, MapPin, Compass } from 'lucide-react';

export default function Auth({ onLogin, API_URL }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
    const payload = isLogin 
      ? { email, password } 
      : { email, password, fullName };

    try {
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong');
      }

      onLogin(data.token, data.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div 
      className="min-h-screen relative flex items-center justify-center bg-slate-955 bg-cover bg-center overflow-hidden font-sans py-12 px-4 sm:px-6 lg:px-8"
      style={{ backgroundImage: `url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1920&q=80')` }}
    >
      {/* Dark overlay mask */}
      <div className="absolute inset-0 bg-slate-950/75 backdrop-blur-[2px]"></div>

      {/* Decorative Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-primary-600/10 blur-[120px] animate-pulse-slow"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-emerald-600/10 blur-[120px] animate-pulse-slow"></div>

      <div className="max-w-md w-full z-10">
        {/* MOJO Brand */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-gradient-to-br from-primary-500/20 to-orange-500/20 border border-primary-500/20 mb-4 animate-float">
            <Compass className="h-10 w-10 text-primary-400" />
          </div>
          <h2 className="text-5xl font-extrabold tracking-tight text-white font-display flex items-center justify-center gap-2">
            <span>MY</span>
            <span className="p-1.5 bg-gradient-to-br from-primary-500 to-orange-500 rounded-xl text-white shadow-lg shadow-primary-500/30">
              <Compass className="h-8 w-8 rotate-45" />
            </span>
            <span className="bg-gradient-to-r from-primary-400 to-orange-400 bg-clip-text text-transparent">MOJO</span>
          </h2>
          <p className="mt-1 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
            My Own Journey Organiser
          </p>
          <p className="mt-2 text-sm text-slate-400">
            Your global journey begins here
          </p>
        </div>

        {/* Auth Box */}
        <div className="glass-panel rounded-2xl border-slate-800 p-8 shadow-2xl bg-slate-900/60">
          {/* Tab Selector */}
          <div className="flex bg-slate-950/60 p-1.5 rounded-xl border border-slate-800/80 mb-8">
            <button
              onClick={() => { setIsLogin(true); setError(''); }}
              className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all duration-300 ${
                isLogin 
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/15' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => { setIsLogin(false); setError(''); }}
              className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all duration-300 ${
                !isLogin 
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/15' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Register
            </button>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-sm text-rose-400">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {!isLogin && (
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500">
                    <User className="h-5 w-5" />
                  </span>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full bg-slate-950/40 border border-slate-800/80 text-white focus:border-primary-500 focus:ring-1 focus:ring-primary-500 rounded-xl pl-11 pr-4 py-3 outline-none transition-all"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500">
                  <Mail className="h-5 w-5" />
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-slate-950/40 border border-slate-800/80 text-white focus:border-primary-500 focus:ring-1 focus:ring-primary-500 rounded-xl pl-11 pr-4 py-3 outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Password
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500">
                  <Lock className="h-5 w-5" />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-950/40 border border-slate-800/80 text-white focus:border-primary-500 focus:ring-1 focus:ring-primary-500 rounded-xl pl-11 pr-12 py-3 outline-none transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-500 hover:text-slate-300"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full relative overflow-hidden bg-primary-600 hover:bg-primary-500 disabled:bg-primary-800 text-white font-semibold rounded-xl py-3.5 shadow-lg shadow-primary-600/15 hover:shadow-xl hover:shadow-primary-600/25 active:scale-[0.98] transition-all flex items-center justify-center"
            >
              {loading ? (
                <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : isLogin ? (
                'Sign In'
              ) : (
                'Create Account'
              )}
            </button>
          </form>
        </div>

        {/* Demo Credentials Alert */}
        <div className="mt-6 text-center text-xs text-slate-500">
          <p>Demo Account: <span className="text-primary-400">traveler@example.com</span> / Password: <span className="text-primary-400">password123</span></p>
        </div>
      </div>
    </div>
  );
}
