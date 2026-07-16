import React, { useState, useEffect } from 'react';
import { Sparkles, Calendar, MapPin, CheckSquare, Trash2, ArrowRight, ShieldCheck, DollarSign, Clock } from 'lucide-react';

export default function Itinerary({ trips, activeTripId, activeTrip, onSelectTrip, onUpdateTripDetails, API_URL }) {
  const [style, setStyle] = useState('culture');
  const [budgetLevel, setBudgetLevel] = useState('mid');
  const [days, setDays] = useState(3);
  const [loading, setLoading] = useState(false);
  const [activeDay, setActiveDay] = useState(1);
  const [completedActivities, setCompletedActivities] = useState({});

  useEffect(() => {
    if (activeTrip && activeTrip.start_date && activeTrip.end_date) {
      const start = new Date(activeTrip.start_date);
      const end = new Date(activeTrip.end_date);
      const diffTime = Math.abs(end - start);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
      setDays(diffDays > 0 ? diffDays : 3);
    }
  }, [activeTrip]);

  const handleGenerate = async () => {
    if (!activeTripId) return;
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/itinerary/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          tripId: activeTripId,
          destination: activeTrip.destination,
          days: days,
          budgetLevel,
          style
        })
      });

      if (response.ok) {
        const data = await response.json();
        // Trigger parent state reload of selected trip to fetch the newly written itineraries
        onUpdateTripDetails(activeTripId);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const toggleActivityComplete = (dayNum, actIndex) => {
    const key = `${dayNum}-${actIndex}`;
    setCompletedActivities(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleDeleteActivity = async (dayId, actIndex) => {
    if (!confirm('Are you sure you want to delete this activity?')) return;
    
    const dayData = activeTrip.itineraries.find(d => d.id === dayId);
    if (!dayData) return;
    
    let parsedActs = [];
    try {
      parsedActs = typeof dayData.activities === 'string' 
        ? JSON.parse(dayData.activities) 
        : dayData.activities;
    } catch(e) {
      console.error(e);
    }
    
    const updatedActs = parsedActs.filter((_, idx) => idx !== actIndex);
    
    try {
      const response = await fetch(`${API_URL}/api/itinerary/${dayId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ activities: updatedActs })
      });
      
      if (response.ok) {
        onUpdateTripDetails(activeTripId);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const getDayItinerary = () => {
    if (!activeTrip || !activeTrip.itineraries) return null;
    return activeTrip.itineraries.find(day => day.day_number === activeDay);
  };

  const currentDayData = getDayItinerary();
  let activitiesList = [];
  if (currentDayData) {
    try {
      activitiesList = typeof currentDayData.activities === 'string'
        ? JSON.parse(currentDayData.activities)
        : currentDayData.activities;
    } catch (e) {
      console.error('Error parsing activities:', e);
    }
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold font-display text-slate-900 dark:text-white flex items-center gap-2">
            <span>AI Itinerary Planner</span>
            <Sparkles className="h-6 w-6 text-primary-500 fill-primary-500/20" />
          </h1>
          <p className="text-slate-500 dark:text-slate-400">Generate, customize, and inspect your travel schedule day by day</p>
        </div>

        {/* Trip Selector Dropdown */}
        <div className="relative">
          <select
            value={activeTripId || ''}
            onChange={(e) => onSelectTrip(Number(e.target.value))}
            className="glass-input pr-10 appearance-none font-semibold text-slate-800 dark:text-white bg-white dark:bg-slate-950"
          >
            <option value="" disabled>Select active trip...</option>
            {trips.map(t => (
              <option key={t.id} value={t.id}>{t.title} ({t.destination})</option>
            ))}
          </select>
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400">
            <Calendar className="h-4.5 w-4.5" />
          </div>
        </div>
      </div>

      {!activeTripId ? (
        <div className="glass-panel border-slate-200 dark:border-slate-800 rounded-2xl p-12 text-center max-w-md mx-auto">
          <Calendar className="h-12 w-12 text-slate-400 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-slate-950 dark:text-white font-display">No Trip Selected</h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-2">
            Select a trip from the dropdown above to view or generate an AI-driven itinerary.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left panel: Generate / Regenerate Controls */}
          <div className="glass-panel border-slate-200 dark:border-slate-800 rounded-2xl p-6 h-fit space-y-6">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white font-display flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary-500" />
              <span>AI Itinerary Settings</span>
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Traveler Style
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['culture', 'food', 'adventure'].map((item) => (
                    <button
                      key={item}
                      onClick={() => setStyle(item)}
                      className={`py-2 text-xs font-bold rounded-lg border uppercase tracking-wider transition-all duration-300 ${
                        style === item 
                          ? 'bg-primary-600 border-primary-600 text-white shadow shadow-primary-600/10' 
                          : 'border-slate-200 dark:border-slate-800/80 text-slate-500 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Budget Tiers
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['budget', 'mid', 'luxury'].map((item) => (
                    <button
                      key={item}
                      onClick={() => setBudgetLevel(item)}
                      className={`py-2 text-xs font-bold rounded-lg border uppercase tracking-wider transition-all duration-300 ${
                        budgetLevel === item 
                          ? 'bg-primary-600 border-primary-600 text-white shadow shadow-primary-600/10' 
                          : 'border-slate-200 dark:border-slate-800/80 text-slate-500 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Duration (Days)
                </label>
                <input
                  type="number"
                  min="1"
                  max="15"
                  value={days}
                  onChange={(e) => setDays(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full glass-input"
                />
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full glass-button flex items-center justify-center gap-2 py-3"
            >
              {loading ? (
                <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <Sparkles className="h-4.5 w-4.5" />
                  <span>Generate Itinerary</span>
                </>
              )}
            </button>
          </div>

          {/* Right panel: Itinerary output display */}
          <div className="lg:col-span-2 space-y-6">
            {!activeTrip.itineraries || activeTrip.itineraries.length === 0 ? (
              <div className="glass-panel border-slate-200 dark:border-slate-800 rounded-2xl p-12 text-center">
                <Sparkles className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-slate-900 dark:text-white font-display">No Itinerary Found</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 max-w-sm mx-auto">
                  Click the "Generate Itinerary" button on the left to build a custom detailed day-by-day plan using AI templates.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Day selector tabs */}
                <div className="flex gap-2 overflow-x-auto pb-2 border-b border-slate-200 dark:border-slate-800">
                  {activeTrip.itineraries.map((day) => (
                    <button
                      key={day.id}
                      onClick={() => setActiveDay(day.day_number)}
                      className={`px-5 py-2.5 rounded-xl font-semibold text-sm transition-all whitespace-nowrap ${
                        activeDay === day.day_number 
                          ? 'bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-white border-b-2 border-primary-500' 
                          : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                      }`}
                    >
                      Day {day.day_number}
                    </button>
                  ))}
                </div>

                {/* Day Activities List */}
                <div className="glass-panel border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-slate-950 dark:text-white font-display">Day {activeDay} Schedule</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">Activities planned for the day</p>
                  </div>

                  {activitiesList.length === 0 ? (
                    <p className="text-sm text-slate-500">No activities scheduled for this day.</p>
                  ) : (
                    <div className="relative border-l-2 border-slate-200 dark:border-slate-800 pl-6 space-y-8 ml-3">
                      {activitiesList.map((act, i) => {
                        const key = `${activeDay}-${i}`;
                        const isDone = completedActivities[key];
                        return (
                          <div key={i} className="relative group">
                            {/* Dot on line */}
                            <span className={`absolute top-1.5 -left-[31px] w-4 h-4 rounded-full border-2 transition-all flex items-center justify-center ${
                              isDone 
                                ? 'bg-emerald-600 border-emerald-600 text-white' 
                                : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700'
                            }`}>
                              {isDone && <CheckSquare className="h-2.5 w-2.5 text-white" />}
                            </span>

                            {/* Card body */}
                            <div className={`p-4 rounded-xl border transition-all ${
                              isDone 
                                ? 'bg-emerald-500/5 border-emerald-500/10 text-slate-500' 
                                : 'bg-slate-100/50 dark:bg-slate-950/20 border-slate-200/50 dark:border-slate-800/50 hover:shadow-md'
                            }`}>
                              <div className="flex justify-between items-start gap-4">
                                <div className="space-y-1">
                                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
                                    <Clock className="h-3.5 w-3.5" />
                                    <span>{act.time}</span>
                                  </div>
                                  <h4 className={`text-base font-bold ${isDone ? 'line-through text-slate-400' : 'text-slate-900 dark:text-white'}`}>
                                    {act.title}
                                  </h4>
                                </div>
                                <div className="text-right flex items-center gap-2">
                                  <span className="text-xs font-semibold bg-primary-500/10 text-primary-500 dark:text-primary-400 px-2.5 py-1 rounded-full">
                                    {act.cost > 0 ? `$${act.cost}` : 'Free'}
                                  </span>
                                  <button
                                    onClick={() => handleDeleteActivity(currentDayData.id, i)}
                                    className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 rounded-lg transition-colors"
                                    title="Delete activity"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </button>
                                </div>
                              </div>

                              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2.5 leading-relaxed">
                                {act.desc}
                              </p>

                              {/* Toggle Done Button */}
                              <button
                                onClick={() => toggleActivityComplete(activeDay, i)}
                                className={`mt-3.5 flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider transition-colors ${
                                  isDone ? 'text-slate-400 hover:text-slate-300' : 'text-primary-500 hover:text-primary-400'
                                }`}
                              >
                                <span>{isDone ? 'Mark as Active' : 'Mark Completed'}</span>
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Day Notes */}
                  {currentDayData.notes && (
                    <div className="p-4 bg-slate-100/50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-500 dark:text-slate-400 mt-6 leading-relaxed">
                      <span className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Local Planner Notes:</span>
                      {currentDayData.notes}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
