import React, { useState, useEffect } from 'react';
import { Plane, Calendar, CreditCard, CheckSquare, Bell, CloudSun, MapPin, Compass, ArrowRight, Sun, CloudRain } from 'lucide-react';
import InteractiveMap from '../components/InteractiveMap';
import { destinationsDb } from './DestinationExplorer';

export default function Dashboard({ user, trips, API_URL, onNavigate }) {
  const [upcomingTrip, setUpcomingTrip] = useState(null);
  const [countdown, setCountdown] = useState({ days: 0, hours: 0 });
  const [stats, setStats] = useState({ totalSpent: 0, totalTrips: 0, itemsPacked: 0, itemsTotal: 0 });
  const [notifications, setNotifications] = useState([]);
  const [mapMarkers, setMapMarkers] = useState([]);
  const [activeWeather, setActiveWeather] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(false);

  const matchedDest = upcomingTrip ? destinationsDb.find(d => 
    upcomingTrip.destination.toLowerCase().includes(d.city.toLowerCase()) || 
    d.city.toLowerCase().includes(upcomingTrip.destination.toLowerCase())
  ) : null;

  // Initialize data
  useEffect(() => {
    if (!trips || trips.length === 0) return;

    // Filter upcoming trips
    const upcoming = trips
      .filter(t => new Date(t.start_date) >= new Date().setHours(0,0,0,0) && t.status !== 'cancelled')
      .sort((a, b) => new Date(a.start_date) - new Date(b.start_date))[0];
    
    setUpcomingTrip(upcoming || trips[0]);
    setStats(prev => ({ ...prev, totalTrips: trips.length }));

    // Generate Map Markers
    const markers = [];
    trips.forEach((t, i) => {
      // Mock latitude/longitude mapping for top travel hubs
      let lat = 35.6762, lng = 139.6503; // Tokyo default
      if (t.destination.toLowerCase().includes('paris')) { lat = 48.8566; lng = 2.3522; }
      else if (t.destination.toLowerCase().includes('sydney')) { lat = -33.8688; lng = 151.2093; }
      else if (t.destination.toLowerCase().includes('cape town')) { lat = -33.9249; lng = 18.4241; }
      else if (t.destination.toLowerCase().includes('new york')) { lat = 40.7128; lng = -74.0060; }
      else if (t.destination.toLowerCase().includes('london')) { lat = 51.5074; lng = -0.1278; }
      else {
        // Fallback random-offset near equator/center
        lat = 30 + (i * 5) % 20;
        lng = -20 + (i * 15) % 60;
      }
      
      markers.push({
        lat, lng,
        title: t.destination,
        label: '✈️',
        desc: `${t.title} (${t.start_date})`
      });
    });
    setMapMarkers(markers);

    // Calculate budget & checklist stats
    const fetchStats = async () => {
      let accumSpent = 0;
      let packedCount = 0;
      let totalItems = 0;

      for (const t of trips) {
        try {
          const res = await fetch(`${API_URL}/api/trips/${t.id}`, {
            headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
          });
          if (res.ok) {
            const details = await res.json();
            // sum expenses
            if (details.expenses) {
              details.expenses.forEach(e => accumSpent += e.amount);
            }
            // sum checklist items
            if (details.packingList) {
              details.packingList.forEach(item => {
                totalItems++;
                if (item.packed) packedCount++;
              });
            }
          }
        } catch (e) {
          console.error(e);
        }
      }

      setStats({
        totalSpent: accumSpent,
        totalTrips: trips.length,
        itemsPacked: packedCount,
        itemsTotal: totalItems
      });
    };

    fetchStats();

    // Mock Notifications
    setNotifications([
      { id: 1, type: 'visa', text: 'Reminder: Check Japanese eVisa processing periods (takes 5-7 business days).', unread: true },
      { id: 2, type: 'weather', text: 'Heavy rains projected in Paris over the next 48 hours. Pack accordingly.', unread: false },
      { id: 3, type: 'checklist', text: 'Wanderlust Tip: Keep digital copies of your passport stored securely in the app.', unread: false }
    ]);
  }, [trips]);

  // Countdown timer logic
  useEffect(() => {
    if (!upcomingTrip) return;

    const timer = setInterval(() => {
      const start = new Date(upcomingTrip.start_date).getTime();
      const now = new Date().getTime();
      const diff = start - now;

      if (diff <= 0) {
        setCountdown({ days: 0, hours: 0 });
        clearInterval(timer);
      } else {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        setCountdown({ days, hours });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [upcomingTrip]);

  // Fetch Weather for Active Destination (Open-Meteo API)
  useEffect(() => {
    if (!upcomingTrip) return;
    
    const fetchWeather = async () => {
      setWeatherLoading(true);
      try {
        let lat = 35.6762, lng = 139.6503; // Default Tokyo
        const dest = upcomingTrip.destination.toLowerCase();
        if (dest.includes('paris')) { lat = 48.8566; lng = 2.3522; }
        else if (dest.includes('sydney')) { lat = -33.8688; lng = 151.2093; }
        else if (dest.includes('cape town')) { lat = -33.9249; lng = 18.4241; }
        else if (dest.includes('new york')) { lat = 40.7128; lng = -74.0060; }
        else if (dest.includes('london')) { lat = 51.5074; lng = -0.1278; }

        const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current_weather=true&temperature_unit=celsius`);
        if (response.ok) {
          const data = await response.json();
          setActiveWeather(data.current_weather);
        }
      } catch (err) {
        console.error('Weather load fail:', err);
      } finally {
        setWeatherLoading(false);
      }
    };

    fetchWeather();
  }, [upcomingTrip]);

  return (
    <div className="space-y-8 animate-fade-in p-6 max-w-7xl mx-auto">
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-display text-slate-900 dark:text-white">
            Welcome back, {user.fullName || 'Traveler'}!
          </h1>
          <p className="text-slate-500 dark:text-slate-400">
            Here's a breakdown of your current global expeditions and checklists.
          </p>
        </div>
        <button 
          onClick={() => onNavigate('trip-planner')}
          className="glass-button flex items-center justify-center gap-2 self-start md:self-auto"
        >
          <Plane className="h-4.5 w-4.5 rotate-45" />
          <span>Plan New Trip</span>
        </button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card rounded-2xl p-6 flex items-center gap-5">
          <div className="p-4 rounded-xl bg-primary-500/10 border border-primary-500/20 text-primary-500 dark:text-primary-400">
            <Plane className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs text-slate-500 font-semibold tracking-wide uppercase">Planned Trips</span>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{stats.totalTrips}</h3>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6 flex items-center gap-5">
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400">
            <CreditCard className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs text-slate-500 font-semibold tracking-wide uppercase">Total Expenses</span>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
              ${stats.totalSpent.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </h3>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6 flex items-center gap-5">
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400">
            <CheckSquare className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs text-slate-500 font-semibold tracking-wide uppercase">Items Packed</span>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
              {stats.itemsPacked} / {stats.itemsTotal}
            </h3>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6 flex items-center gap-5">
          <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-600 dark:text-purple-400">
            <Compass className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs text-slate-500 font-semibold tracking-wide uppercase">Visa Portals</span>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">Instant Checks</h3>
          </div>
        </div>
      </div>

      {/* Countdown & Weather Dashboard Row */}
      {upcomingTrip ? (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Countdown & Highlights */}
          <div className="lg:col-span-2 rounded-2xl overflow-hidden glass-panel border-slate-200/50 dark:border-slate-800/50 flex flex-col justify-between">
            <div className="relative h-48 bg-slate-900">
              <img 
                src={upcomingTrip.cover_image} 
                alt={upcomingTrip.destination} 
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/30 to-transparent"></div>
              
              <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                <div>
                  <span className="bg-primary-600 text-white font-bold text-xs px-2.5 py-1 rounded-full uppercase tracking-wider">
                    Next Adventure
                  </span>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-white mt-2 font-display">
                    {upcomingTrip.title}
                  </h2>
                  <div className="flex items-center gap-1.5 text-slate-300 text-sm mt-1">
                    <MapPin className="h-4 w-4 text-primary-400" />
                    <span>{upcomingTrip.destination}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-6 bg-white/40 dark:bg-slate-900/40">
              {/* Countdown Numbers */}
              <div className="space-y-2">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Time Until Departure</span>
                <div className="flex gap-4">
                  <div className="text-center">
                    <div className="bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2 font-bold text-2xl text-slate-900 dark:text-white min-w-[70px]">
                      {countdown.days}
                    </div>
                    <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block mt-1">Days</span>
                  </div>
                  <div className="text-center">
                    <div className="bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2 font-bold text-2xl text-slate-900 dark:text-white min-w-[70px]">
                      {countdown.hours}
                    </div>
                    <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block mt-1">Hours</span>
                  </div>
                </div>
              </div>

              {/* Trip dates & weather summary */}
              <div className="flex flex-col justify-between">
                <div className="space-y-1.5">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Itinerary Schedule</span>
                  <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <Calendar className="h-4.5 w-4.5 text-slate-400" />
                    <span className="text-sm font-semibold">{upcomingTrip.start_date} to {upcomingTrip.end_date}</span>
                  </div>
                </div>
                
                <button 
                  onClick={() => {
                    onNavigate('itinerary');
                  }} 
                  className="mt-4 text-sm font-semibold text-primary-500 hover:text-primary-400 flex items-center gap-1 group self-start"
                >
                  <span>Open Daily Planner</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>

          {/* Quick Weather Widget */}
          <div className="glass-panel border-slate-200/50 dark:border-slate-800/50 rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">Local Forecast</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Real-time weather forecast</p>
                </div>
                <CloudSun className="h-7 w-7 text-primary-500 dark:text-primary-400" />
              </div>

              {weatherLoading ? (
                <div className="py-8 flex items-center justify-center">
                  <div className="h-6 w-6 border-2 border-primary-500/20 border-t-primary-500 rounded-full animate-spin"></div>
                </div>
              ) : activeWeather ? (
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary-500/10 rounded-2xl text-primary-500">
                      {activeWeather.temperature > 15 ? <Sun className="h-10 w-10 animate-spin-slow" /> : <CloudRain className="h-10 w-10" />}
                    </div>
                    <div>
                      <h4 className="text-4xl font-extrabold text-slate-900 dark:text-white font-display">
                        {activeWeather.temperature}°C
                      </h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                        Wind Speed: {activeWeather.windspeed} km/h
                      </p>
                    </div>
                  </div>
                  <div className="p-3.5 bg-slate-100/50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    Forecast coordinates matching {upcomingTrip.destination}. Dress light and keep check of changing wind speed trends.
                  </div>
                </div>
              ) : (
                <p className="text-sm text-slate-400 text-center py-8">Select or create a trip to see forecast metrics.</p>
              )}
            </div>
            
            <button 
              onClick={() => onNavigate('explorer')}
              className="w-full text-center py-2.5 border border-slate-200 dark:border-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-950 rounded-xl text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400 transition-colors mt-6"
            >
              Explore Worldwide Hubs
            </button>
          </div>
        </div>

        {/* Curated Sights / Local Attractions block */}
        {matchedDest && (
          <div className="glass-panel border-slate-200/50 dark:border-slate-800/50 rounded-2xl p-6 mt-8">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white flex items-center gap-2">
                  <Compass className="h-5 w-5 text-primary-500 animate-spin-slow" />
                  <span>Curated Sights in {matchedDest.city}</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Highly recommended attractions for your upcoming visit
                </p>
              </div>
              <span className="text-[10px] font-bold px-2.5 py-1 bg-primary-600/10 border border-primary-600/20 text-primary-600 dark:text-primary-400 rounded-full uppercase tracking-wider">
                {matchedDest.attractions.length} Featured Sights
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {matchedDest.attractions.map((att, i) => (
                <div 
                  key={i} 
                  className="glass-card hover:border-primary-500/40 transition-all duration-300 p-5 rounded-xl border border-slate-200/50 dark:border-slate-800/50 flex flex-col justify-between group"
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <span className="h-7 w-7 rounded-lg bg-primary-600/10 dark:bg-primary-600/20 text-primary-600 dark:text-primary-400 flex items-center justify-center font-bold text-xs">
                        #{i + 1}
                      </span>
                      <MapPin className="h-4 w-4 text-slate-400 group-hover:text-primary-600 transition-colors" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white group-hover:text-primary-600 transition-colors">
                        {att.title}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
                        {att.desc}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/60 flex justify-between items-center text-[10px] font-semibold text-slate-400">
                    <span>Coordinates: {att.lat.toFixed(3)}°, {att.lng.toFixed(3)}°</span>
                    <span className="text-primary-600 dark:text-primary-400 opacity-0 group-hover:opacity-100 transition-opacity">Explore &rarr;</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </>
      ) : (
        <div className="glass-panel border-slate-200/50 dark:border-slate-800/50 rounded-2xl p-8 text-center py-12">
          <Plane className="h-12 w-12 text-slate-400 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">No Upcoming Trips Planned</h3>
          <p className="text-slate-500 dark:text-slate-400 mt-2 max-w-md mx-auto">
            Design your custom global tour itinerary, budget limits, visa requirements, and document safety vaults in minutes.
          </p>
          <button 
            onClick={() => onNavigate('trip-planner')}
            className="glass-button mt-6 inline-flex items-center gap-2"
          >
            <span>Get Started</span>
          </button>
        </div>
      )}

      {/* Maps & Notification rows */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Mapping widget */}
        <div className="lg:col-span-2 glass-panel border-slate-200/50 dark:border-slate-800/50 rounded-2xl p-6 flex flex-col">
          <div className="mb-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Wanderlust Explorer Pins</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Interactive destinations plotting grid</p>
          </div>
          <div className="h-[300px] w-full rounded-xl overflow-hidden">
            <InteractiveMap markers={mapMarkers} center={[30, 10]} zoom={1.5} />
          </div>
        </div>

        {/* Notifications and Alerts Feed */}
        <div className="glass-panel border-slate-200/50 dark:border-slate-800/50 rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Notifications & Feeds</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Travel tasks reminders</p>
              </div>
              <Bell className="h-6 w-6 text-primary-500" />
            </div>

            <div className="space-y-4">
              {notifications.map(n => (
                <div 
                  key={n.id} 
                  className={`p-3.5 rounded-xl border transition-all text-xs flex gap-3 ${
                    n.unread 
                      ? 'bg-primary-500/5 border-primary-500/20 text-slate-800 dark:text-slate-200' 
                      : 'bg-slate-100/50 dark:bg-slate-950/20 border-slate-200 dark:border-slate-800 text-slate-500'
                  }`}
                >
                  <div className="w-2.5 h-2.5 rounded-full bg-primary-500 shrink-0 mt-1"></div>
                  <p className="leading-relaxed">{n.text}</p>
                </div>
              ))}
            </div>
          </div>

          <button 
            onClick={() => onNavigate('visa')}
            className="w-full text-center py-2.5 border border-slate-200 dark:border-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-950 rounded-xl text-xs font-semibold tracking-wide text-primary-500 transition-colors mt-6"
          >
            Review Visa Regulations
          </button>
        </div>
      </div>
    </div>
  );
}
