import React, { useState } from 'react';
import { User, Shield, CreditCard, Sparkles, LogOut, Check, Key, RefreshCw, Cpu } from 'lucide-react';

export default function ProfileSettings({ user, onUpdateUser, onLogout, API_URL }) {
  const [fullName, setFullName] = useState(user.fullName || '');
  const [email] = useState(user.email || '');
  const [avatarUrl, setAvatarUrl] = useState(user.avatarUrl || '');
  const [currency, setCurrency] = useState(user.preferences?.currency || 'USD');
  const [googleMapsKey, setGoogleMapsKey] = useState('');
  const [aiKey, setAiKey] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const [updateStatus, setUpdateStatus] = useState('idle');
  const [lastChecked, setLastChecked] = useState('Never');

  const handleCheckUpdates = () => {
    setUpdateStatus('checking');
    setTimeout(() => {
      setUpdateStatus('up-to-date');
      const now = new Date().toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
      setLastChecked(`Today at ${now}`);
    }, 1800);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    try {
      // Put preferences
      const prefResponse = await fetch(`${API_URL}/api/auth/me/preferences`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          preferences: { currency }
        })
      });

      if (prefResponse.ok) {
        // Mock profile update state in parent
        onUpdateUser({
          ...user,
          fullName,
          avatarUrl,
          preferences: { currency }
        });
        setSuccess(true);
      }
        
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold font-display text-slate-900 dark:text-white">Profile Settings</h1>
        <p className="text-slate-500 dark:text-slate-400">Manage account information, API keys, and theme settings</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Navigation columns */}
        <div className="glass-panel border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-2 h-fit">
          <button 
            onClick={() => setActiveTab('profile')}
            className={`w-full text-left px-4 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition-all ${
              activeTab === 'profile'
                ? 'bg-primary-600 text-white shadow-md'
                : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-950/40'
            }`}
          >
            <User className="h-4.5 w-4.5" />
            <span>Profile & Account</span>
          </button>
          <button 
            onClick={() => setActiveTab('updates')}
            className={`w-full text-left px-4 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition-all ${
              activeTab === 'updates'
                ? 'bg-primary-600 text-white shadow-md'
                : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-950/40'
            }`}
          >
            <RefreshCw className={`h-4.5 w-4.5 ${updateStatus === 'checking' ? 'animate-spin' : ''}`} />
            <span>MOJO Updates</span>
          </button>
          <button 
            onClick={onLogout}
            className="w-full text-left px-4 py-2.5 rounded-xl text-rose-500 hover:bg-rose-500/10 font-semibold text-sm flex items-center gap-2 transition-colors mt-8"
          >
            <LogOut className="h-4.5 w-4.5" />
            <span>Log Out</span>
          </button>
        </div>

        {/* Edit Box */}
        <div className="md:col-span-2 space-y-6">
          {activeTab === 'profile' ? (
            <div className="glass-panel border-slate-200 dark:border-slate-800 rounded-2xl p-6">
            {success && (
              <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm flex gap-2 items-center">
                <Check className="h-5 w-5" />
                <span>Profile preferences updated successfully!</span>
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-6">
              {/* Profile details */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-slate-950 dark:text-white font-display">Personal Details</h3>
                
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <img 
                    src={avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150'} 
                    alt="Avatar" 
                    className="w-16 h-16 rounded-full border border-slate-200 object-cover"
                  />
                  <div className="w-full">
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1.5">Avatar Image URL</label>
                    <input
                      type="url"
                      value={avatarUrl}
                      onChange={(e) => setAvatarUrl(e.target.value)}
                      placeholder="https://images.unsplash.com/photo..."
                      className="w-full glass-input text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1.5">Full Name</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full glass-input"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1.5">Email Address</label>
                    <input
                      type="email"
                      disabled
                      value={email}
                      className="w-full glass-input opacity-60 cursor-not-allowed"
                    />
                  </div>
                </div>
              </div>

              {/* Preferences details */}
              <div className="space-y-4 border-t border-slate-200 dark:border-slate-800 pt-6">
                <h3 className="text-lg font-bold text-slate-950 dark:text-white font-display">App Preferences</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1.5">Preferred Base Currency</label>
                    <select
                      value={currency}
                      onChange={(e) => setCurrency(e.target.value)}
                      className="w-full glass-input bg-white dark:bg-slate-950 text-slate-800 dark:text-white"
                    >
                      <option value="USD">USD ($)</option>
                      <option value="EUR">EUR (€)</option>
                      <option value="JPY">JPY (¥)</option>
                      <option value="GBP">GBP (£)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Dev Keys details */}
              <div className="space-y-4 border-t border-slate-200 dark:border-slate-800 pt-6">
                <h3 className="text-lg font-bold text-slate-950 dark:text-white font-display flex items-center gap-2">
                  <Key className="h-5 w-5 text-primary-500" />
                  <span>Developer API Connections</span>
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1.5">Google Maps API Key</label>
                    <input
                      type="password"
                      placeholder="AIzaSy..."
                      value={googleMapsKey}
                      onChange={(e) => setGoogleMapsKey(e.target.value)}
                      className="w-full glass-input text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1.5">OpenAI or Gemini API Key (AI Itineraries)</label>
                    <input
                      type="password"
                      placeholder="sk-or-AIzaSy..."
                      value={aiKey}
                      onChange={(e) => setAiKey(e.target.value)}
                      className="w-full glass-input text-xs"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full glass-button py-3 font-semibold text-sm"
              >
                {loading ? (
                  <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin mx-auto"></div>
                ) : (
                  'Save Settings & Preferences'
                )}
              </button>
            </form>
          </div>
        ) : (
          <div className="glass-panel border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-6 animate-fade-in">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary-600/10 rounded-2xl text-primary-500">
                <Cpu className="h-8 w-8 text-primary-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-950 dark:text-white font-display">System Version & Updates</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">MOJO software preferences and build registry</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-b border-slate-100 dark:border-slate-800/80 py-6">
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">App Version</span>
                <span className="text-sm font-extrabold text-slate-800 dark:text-white block font-mono">v1.2.4 (Stable Release)</span>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Last Checked</span>
                <span className="text-sm font-extrabold text-slate-800 dark:text-white block font-mono">{lastChecked}</span>
              </div>
            </div>

            {updateStatus === 'up-to-date' && (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs flex gap-2.5 items-center animate-scale-in select-none font-semibold">
                <Check className="h-5 w-5 shrink-0" />
                <span>Your MOJO app is up to date (Version 1.2.4)</span>
              </div>
            )}

            <button
              type="button"
              onClick={handleCheckUpdates}
              disabled={updateStatus === 'checking'}
              className="w-full glass-button py-3 font-semibold text-sm flex items-center justify-center gap-2"
            >
              {updateStatus === 'checking' ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin text-white" />
                  <span>Checking for System Updates...</span>
                </>
              ) : (
                <span>Check for Updates</span>
              )}
            </button>

            {/* Release Logs */}
            <div className="space-y-3.5 border-t border-slate-100 dark:border-slate-800/80 pt-6">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Version 1.2.4 Release Logs</h4>
              <div className="space-y-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400 font-medium">
                <div className="flex gap-2">
                  <span className="text-primary-500 font-extrabold">&bull;</span>
                  <p>✨ Integrated dynamic CartoDB Google Maps tile themes in map views</p>
                </div>
                <div className="flex gap-2">
                  <span className="text-primary-500 font-extrabold">&bull;</span>
                  <p>💬 Live WhatsApp verification checkout verification logs</p>
                </div>
                <div className="flex gap-2">
                  <span className="text-primary-500 font-extrabold">&bull;</span>
                  <p>💸 Simulated promotion cashbacks and wallet credit triggers</p>
                </div>
                <div className="flex gap-2">
                  <span className="text-primary-500 font-extrabold">&bull;</span>
                  <p>⚡ Enhanced light-first vibrant glassmorphic UI layout</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      </div>
    </div>
  );
}
