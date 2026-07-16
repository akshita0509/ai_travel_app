import React, { useState, useEffect } from 'react';
import { Plane, Compass, Calendar, Sparkles, CreditCard, Shield, Settings, Menu, X, LogOut, Navigation, Ticket, MessageSquare, Languages, Headphones, Bell, Scale } from 'lucide-react';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import TripPlanner from './pages/TripPlanner';
import DestinationExplorer from './pages/DestinationExplorer';
import Itinerary from './pages/Itinerary';
import BudgetTracker from './pages/BudgetTracker';
import VisaInfo from './pages/VisaInfo';
import ProfileSettings from './pages/ProfileSettings';
import Bookings from './pages/Bookings';
import Feedback from './pages/Feedback';
import Support from './pages/Support';
import Legal from './pages/Legal';

const API_URL = 'http://localhost:5000';

const translationLanguages = [
  { code: 'en', name: 'English' },
  { code: 'af', name: 'Afrikaans' },
  { code: 'sq', name: 'Albanian' },
  { code: 'ar', name: 'Arabic' },
  { code: 'hy', name: 'Armenian' },
  { code: 'az', name: 'Azerbaijani' },
  { code: 'eu', name: 'Basque' },
  { code: 'be', name: 'Belarusian' },
  { code: 'bn', name: 'Bengali' },
  { code: 'bs', name: 'Bosnian' },
  { code: 'bg', name: 'Bulgarian' },
  { code: 'ca', name: 'Catalan' },
  { code: 'ceb', name: 'Cebuano' },
  { code: 'ny', name: 'Chichewa' },
  { code: 'zh-CN', name: 'Chinese (Simplified)' },
  { code: 'zh-TW', name: 'Chinese (Traditional)' },
  { code: 'co', name: 'Corsican' },
  { code: 'hr', name: 'Croatian' },
  { code: 'cs', name: 'Czech' },
  { code: 'da', name: 'Danish' },
  { code: 'nl', name: 'Dutch' },
  { code: 'eo', name: 'Esperanto' },
  { code: 'et', name: 'Estonian' },
  { code: 'tl', name: 'Filipino' },
  { code: 'fi', name: 'Finnish' },
  { code: 'fr', name: 'French' },
  { code: 'fy', name: 'Frisian' },
  { code: 'gl', name: 'Galician' },
  { code: 'ka', name: 'Georgian' },
  { code: 'de', name: 'German' },
  { code: 'el', name: 'Greek' },
  { code: 'gu', name: 'Gujarati' },
  { code: 'ht', name: 'Haitian Creole' },
  { code: 'ha', name: 'Hausa' },
  { code: 'haw', name: 'Hawaiian' },
  { code: 'iw', name: 'Hebrew' },
  { code: 'hi', name: 'Hindi' },
  { code: 'hmn', name: 'Hmong' },
  { code: 'hu', name: 'Hungarian' },
  { code: 'is', name: 'Icelandic' },
  { code: 'ig', name: 'Igbo' },
  { code: 'id', name: 'Indonesian' },
  { code: 'ga', name: 'Irish' },
  { code: 'it', name: 'Italian' },
  { code: 'ja', name: 'Japanese' },
  { code: 'jw', name: 'Javanese' },
  { code: 'kn', name: 'Kannada' },
  { code: 'kk', name: 'Kazakh' },
  { code: 'km', name: 'Khmer' },
  { code: 'rw', name: 'Kinyarwanda' },
  { code: 'ko', name: 'Korean' },
  { code: 'ku', name: 'Kurdish (Kurmanji)' },
  { code: 'ky', name: 'Kyrgyz' },
  { code: 'lo', name: 'Lao' },
  { code: 'la', name: 'Latin' },
  { code: 'lv', name: 'Latvian' },
  { code: 'lt', name: 'Lithuanian' },
  { code: 'lb', name: 'Luxembourgish' },
  { code: 'mk', name: 'Macedonian' },
  { code: 'mg', name: 'Malagasy' },
  { code: 'ms', name: 'Malay' },
  { code: 'ml', name: 'Malayalam' },
  { code: 'mt', name: 'Maltese' },
  { code: 'mi', name: 'Maori' },
  { code: 'mr', name: 'Marathi' },
  { code: 'mn', name: 'Mongolian' },
  { code: 'my', name: 'Myanmar (Burmese)' },
  { code: 'ne', name: 'Nepali' },
  { code: 'no', name: 'Norwegian' },
  { code: 'or', name: 'Odia (Oriya)' },
  { code: 'ps', name: 'Pashto' },
  { code: 'fa', name: 'Persian' },
  { code: 'pl', name: 'Polish' },
  { code: 'pt', name: 'Portuguese' },
  { code: 'pa', name: 'Punjabi' },
  { code: 'ro', name: 'Romanian' },
  { code: 'ru', name: 'Russian' },
  { code: 'sm', name: 'Samoan' },
  { code: 'gd', name: 'Scots Gaelic' },
  { code: 'sr', name: 'Serbian' },
  { code: 'st', name: 'Sesotho' },
  { code: 'sn', name: 'Shona' },
  { code: 'sd', name: 'Sindhi' },
  { code: 'si', name: 'Sinhala' },
  { code: 'sk', name: 'Slovak' },
  { code: 'sl', name: 'Slovenian' },
  { code: 'so', name: 'Somali' },
  { code: 'es', name: 'Spanish' },
  { code: 'su', name: 'Sundanese' },
  { code: 'sw', name: 'Swahili' },
  { code: 'sv', name: 'Swedish' },
  { code: 'tg', name: 'Tajik' },
  { code: 'ta', name: 'Tamil' },
  { code: 'tt', name: 'Tatar' },
  { code: 'te', name: 'Telugu' },
  { code: 'th', name: 'Thai' },
  { code: 'tr', name: 'Turkish' },
  { code: 'tk', name: 'Turkmen' },
  { code: 'uk', name: 'Ukrainian' },
  { code: 'ur', name: 'Urdu' },
  { code: 'ug', name: 'Uyghur' },
  { code: 'uz', name: 'Uzbek' },
  { code: 'vi', name: 'Vietnamese' },
  { code: 'cy', name: 'Welsh' },
  { code: 'xh', name: 'Xhosa' },
  { code: 'yi', name: 'Yiddish' },
  { code: 'yo', name: 'Yoruba' },
  { code: 'zu', name: 'Zulu' }
];

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [user, setUser] = useState(null);
  const [trips, setTrips] = useState([]);
  const [activeTripId, setActiveTripId] = useState(null);
  const [activeTrip, setActiveTrip] = useState(null);
  const [activePage, setActivePage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [theme, setTheme] = useState('light');
  const [authLoading, setAuthLoading] = useState(!!token);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [langSearch, setLangSearch] = useState('');
  const [currentLangName, setCurrentLangName] = useState('English');

  const handleTranslate = (langCode) => {
    if (typeof window === 'undefined') return;
    document.cookie = `googtrans=/en/${langCode}; path=/;`;
    document.cookie = `googtrans=/en/${langCode}; path=/; domain=localhost;`;
    
    const selectEl = document.querySelector('.goog-te-combo');
    if (selectEl) {
      selectEl.value = langCode;
      selectEl.dispatchEvent(new Event('change'));
    }
    window.location.reload();
  };

  // Initialize theme (permanently locked to light mode)
  useEffect(() => {
    setTheme('light');
    localStorage.setItem('theme', 'light');
    document.documentElement.classList.remove('dark');
  }, []);

  // Fetch session user details
  useEffect(() => {
    if (!token) {
      setAuthLoading(false);
      return;
    }

    const fetchMe = async () => {
      try {
        const response = await fetch(`${API_URL}/api/auth/me`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (response.ok) {
          const data = await response.json();
          setUser(data);
          // Force light mode
          setTheme('light');
          document.documentElement.classList.remove('dark');
          // Fetch trips
          fetchTrips(token);
        } else {
          // Token expired or invalid
          handleLogout();
        }
      } catch (err) {
        console.error('Session validation error:', err);
      } finally {
        setAuthLoading(false);
      }
    };

    fetchMe();
  }, [token]);

  // Fetch Trips helper
  const fetchTrips = async (authToken) => {
    try {
      const response = await fetch(`${API_URL}/api/trips`, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setTrips(data);
        if (data.length > 0 && !activeTripId) {
          // Default select the first upcoming trip
          setActiveTripId(data[0].id);
        }
      }
    } catch (err) {
      console.error('Fetch trips error:', err);
    }
  };

  // Fetch individual trip details on activeTripId change
  useEffect(() => {
    if (!activeTripId || !token) {
      setActiveTrip(null);
      return;
    }

    const fetchDetails = async () => {
      try {
        const response = await fetch(`${API_URL}/api/trips/${activeTripId}`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (response.ok) {
          const data = await response.json();
          setActiveTrip(data);
        }
      } catch (err) {
        console.error('Fetch trip details error:', err);
      }
    };

    fetchDetails();
  }, [activeTripId, token]);

  const handleUpdateTripDetails = async (tripId) => {
    try {
      const response = await fetch(`${API_URL}/api/trips/${tripId}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        if (activeTripId === tripId) {
          setActiveTrip(data);
        }
        // Also refresh general list
        fetchTrips(token);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogin = (newToken, newUser) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
    setUser(newUser);
    setActivePage('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken('');
    setUser(null);
    setTrips([]);
    setActiveTripId(null);
    setActiveTrip(null);
    setActivePage('dashboard');
  };

  // Theme permanently locked to light mode — toggleTheme removed

  // Navigator callback template-connector
  const handleCreateTripFromTemplate = (destName) => {
    // Navigate and set input placeholder callback (simulated by passing parameter)
    // Simply select trip planner page
    setActivePage('trip-planner');
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="h-10 w-10 border-4 border-primary-500/20 border-t-primary-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!token || !user) {
    return <Auth onLogin={handleLogin} API_URL={API_URL} />;
  }

  // Sidebar Menu Items with per-item accent colors
  const menuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: Navigation, color: 'text-sky-500', activeBg: 'bg-gradient-to-r from-sky-500 to-blue-600' },
    { id: 'trip-planner', name: 'Trip Planner', icon: Calendar, color: 'text-violet-500', activeBg: 'bg-gradient-to-r from-violet-500 to-purple-600' },
    { id: 'explorer', name: 'Destination Explorer', icon: Compass, color: 'text-emerald-500', activeBg: 'bg-gradient-to-r from-emerald-500 to-teal-600' },
    { id: 'itinerary', name: 'AI Itinerary', icon: Sparkles, color: 'text-amber-500', activeBg: 'bg-gradient-to-r from-amber-500 to-orange-500' },
    { id: 'budget', name: 'Budget Tracker', icon: CreditCard, color: 'text-rose-500', activeBg: 'bg-gradient-to-r from-rose-500 to-pink-600' },
    { id: 'bookings', name: 'Bookings & Payments', icon: Ticket, color: 'text-indigo-500', activeBg: 'bg-gradient-to-r from-indigo-500 to-blue-600' },
    { id: 'visa', name: 'Visa Information', icon: Shield, color: 'text-cyan-600', activeBg: 'bg-gradient-to-r from-cyan-500 to-sky-600' },
    { id: 'feedback', name: 'Feedback & Ratings', icon: MessageSquare, color: 'text-orange-500', activeBg: 'bg-gradient-to-r from-orange-500 to-amber-500' },
    { id: 'support', name: 'Support & Helpline', icon: Headphones, color: 'text-fuchsia-500', activeBg: 'bg-gradient-to-r from-fuchsia-500 to-violet-600' },
    { id: 'legal', name: 'Legal & Policies', icon: Scale, color: 'text-blue-gray-500', activeBg: 'bg-gradient-to-r from-slate-500 to-blue-700' },
    { id: 'settings', name: 'Settings', icon: Settings, color: 'text-slate-500', activeBg: 'bg-gradient-to-r from-slate-600 to-slate-700' },
  ];

  const getPageTitle = () => {
    const activeItem = menuItems.find(item => item.id === activePage);
    return activeItem ? activeItem.name : 'MOJO';
  };

  return (
    <div 
      className="min-h-screen flex bg-slate-50 dark:bg-[#0a0f24] text-slate-800 dark:text-slate-100 transition-all duration-300"
      style={{
        backgroundImage: theme === 'light' 
          ? "linear-gradient(rgba(255, 255, 255, 0.45), rgba(255, 255, 255, 0.45)), url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1920&q=80')" 
          : 'none',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      
      {/* Sidebar Navigation */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 glass-panel border-r border-slate-200/50 dark:border-slate-800/50 flex flex-col justify-between transform lg:translate-x-0 transition-transform duration-300 lg:static lg:h-screen ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div>
          {/* MOJO Brand Logo */}
          <div className="h-16 flex items-center justify-between px-6 border-b border-slate-200/50 dark:border-slate-800/50">
            <div className="flex items-center gap-1">
              <span className="text-xl font-extrabold font-display tracking-tight text-slate-900 dark:text-white">MY</span>
              <span className="mx-1 p-1.5 bg-gradient-to-br from-primary-500 to-orange-500 rounded-xl text-white shadow-lg shadow-primary-500/30">
                <Compass className="h-5 w-5 rotate-45" />
              </span>
              <span className="text-xl font-extrabold font-display tracking-tight text-slate-900 dark:text-white">OWN</span>
              <span className="ml-2 text-xl font-extrabold font-display tracking-tight bg-gradient-to-r from-primary-600 to-orange-500 bg-clip-text text-transparent">MOJO</span>
            </div>
            <button 
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1.5 hover:bg-slate-100 dark:hover:bg-slate-900 rounded-lg"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1.5">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActivePage(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3.5 px-4 py-3 text-sm font-semibold rounded-xl transition-all duration-200 ${
                    activePage === item.id 
                      ? item.activeBg + ' text-white shadow-md' 
                      : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100/80'
                  }`}
                >
                  <Icon className={`h-5 w-5 shrink-0 ${activePage === item.id ? 'text-white' : item.color}`} />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Profile Card Section */}
        <div className="p-4 border-t border-slate-200/50 dark:border-slate-800/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src={user.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150'} 
              alt={user.fullName} 
              className="w-10 h-10 rounded-full object-cover border border-slate-200/50"
            />
            <div className="max-w-[130px]">
              <h4 className="text-sm font-bold truncate text-slate-800 dark:text-white leading-none">
                {user.fullName}
              </h4>
              <span className="text-[10px] text-slate-400 font-semibold truncate block mt-1.5">
                Active Member
              </span>
            </div>
          </div>
          
          <button 
            onClick={handleLogout}
            className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 rounded-lg transition-colors"
            title="Log Out"
          >
            <LogOut className="h-4.5 w-4.5" />
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        
        {/* Top Header bar */}
        <header className="h-16 flex items-center justify-between px-6 border-b border-slate-200/50 dark:border-slate-800/50 glass-panel lg:bg-transparent dark:lg:bg-transparent select-none z-40 shrink-0">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-900 rounded-xl"
            >
              <Menu className="h-5.5 w-5.5" />
            </button>
            <h2 className="text-xl font-bold font-display text-slate-950 dark:text-white leading-none">
              {getPageTitle()}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            {/* Quick Status DB Indicator */}
            <span className="hidden md:inline-flex items-center text-[10px] font-bold uppercase tracking-wider bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 px-2.5 py-1 rounded-full">
              DB: SQLite Fallback
            </span>


            {/* Translation Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="p-2 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900 rounded-xl transition-colors flex items-center gap-1.5"
                title="Translate Application"
              >
                <Languages className="h-5 w-5" />
                <span className="text-[10px] font-bold uppercase tracking-wider hidden sm:inline">{currentLangName}</span>
              </button>

              {langMenuOpen && (
                <div className="absolute right-0 mt-2 w-72 max-h-96 overflow-hidden rounded-2xl glass-panel border border-slate-200 dark:border-slate-800 shadow-2xl z-[999] flex flex-col animate-scale-in">
                  <div className="p-3 border-b border-slate-200/50 dark:border-slate-800/50 bg-slate-50/50 dark:bg-slate-950/20">
                    <input 
                      type="text"
                      placeholder="Search 100+ languages..."
                      value={langSearch}
                      onChange={(e) => setLangSearch(e.target.value)}
                      className="w-full text-xs glass-input py-1.5 px-3"
                    />
                  </div>
                  <div className="flex-1 overflow-y-auto p-1.5 space-y-0.5 max-h-[300px]">
                    {translationLanguages
                      .filter(l => l.name.toLowerCase().includes(langSearch.toLowerCase()))
                      .map(l => (
                        <button
                          key={l.code}
                          onClick={() => {
                            handleTranslate(l.code);
                            setCurrentLangName(l.name);
                            setLangMenuOpen(false);
                            setLangSearch('');
                          }}
                          className="w-full text-left px-3.5 py-2 text-xs font-semibold rounded-lg hover:bg-primary-600 hover:text-white dark:hover:bg-primary-600 transition-colors flex items-center justify-between text-slate-700 dark:text-slate-350"
                        >
                          <span>{l.name}</span>
                          <span className="text-[9px] font-mono opacity-50 uppercase">{l.code}</span>
                        </button>
                      ))
                    }
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Content Body Pane */}
        <main className="flex-1 overflow-y-auto bg-slate-50/50 dark:bg-[#0b0f19]/30">
          {activePage === 'dashboard' && (
            <Dashboard 
              user={user} 
              trips={trips} 
              API_URL={API_URL} 
              onNavigate={setActivePage} 
            />
          )}
          {activePage === 'trip-planner' && (
            <TripPlanner 
              trips={trips} 
              onSelectTrip={(id) => {
                setActiveTripId(id);
                setActivePage('itinerary');
              }}
              onAddTrip={(newTrip) => setTrips([newTrip, ...trips])}
              onDeleteTrip={(id) => {
                setTrips(trips.filter(t => t.id !== id));
                if (activeTripId === id) {
                  setActiveTripId(null);
                  setActiveTrip(null);
                }
              }}
              API_URL={API_URL}
              onNavigate={setActivePage}
            />
          )}
          {activePage === 'explorer' && (
            <DestinationExplorer 
              onNavigate={setActivePage} 
              onCreateTripFromTemplate={handleCreateTripFromTemplate}
            />
          )}
          {activePage === 'itinerary' && (
            <Itinerary 
              trips={trips}
              activeTripId={activeTripId}
              activeTrip={activeTrip}
              onSelectTrip={setActiveTripId}
              onUpdateTripDetails={handleUpdateTripDetails}
              API_URL={API_URL}
            />
          )}
          {activePage === 'budget' && (
            <BudgetTracker 
              trips={trips}
              activeTripId={activeTripId}
              activeTrip={activeTrip}
              onSelectTrip={setActiveTripId}
              onUpdateTripDetails={handleUpdateTripDetails}
              API_URL={API_URL}
            />
          )}
          {activePage === 'bookings' && (
            <Bookings
              trips={trips}
              activeTripId={activeTripId}
              activeTrip={activeTrip}
              onSelectTrip={setActiveTripId}
              onUpdateTripDetails={handleUpdateTripDetails}
              API_URL={API_URL}
            />
          )}
          {activePage === 'visa' && <VisaInfo />}
          {activePage === 'feedback' && (
            <Feedback 
              API_URL={API_URL}
            />
          )}
          {activePage === 'support' && (
            <Support user={user} />
          )}
          {activePage === 'legal' && (
            <Legal />
          )}
          {activePage === 'settings' && (
            <ProfileSettings 
              user={user} 
              onUpdateUser={setUser} 
              onLogout={handleLogout} 
              API_URL={API_URL} 
            />
          )}
        </main>
      </div>
    </div>
  );
}
