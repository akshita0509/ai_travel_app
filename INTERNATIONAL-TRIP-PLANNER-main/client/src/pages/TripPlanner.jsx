import React, { useState } from 'react';
import { Calendar, MapPin, Tag, Plus, Check, Trash2, FileText, Upload, Clock, AlertCircle } from 'lucide-react';

export default function TripPlanner({ trips, onSelectTrip, onAddTrip, onDeleteTrip, API_URL, onNavigate }) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [title, setTitle] = useState('');
  const [destination, setDestination] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCreateTrip = async (e) => {
    e.preventDefault();
    if (!title || !destination || !startDate || !endDate) return;
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_URL}/api/trips`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ title, destination, startDate, endDate, coverImage }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to create trip');

      onAddTrip(data);
      setShowAddModal(false);
      setTitle('');
      setDestination('');
      setStartDate('');
      setEndDate('');
      setCoverImage('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!confirm('Are you sure you want to delete this trip? All expenses, packing lists, and itineraries will be permanently deleted.')) return;

    try {
      const response = await fetch(`${API_URL}/api/trips/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      if (response.ok) {
        onDeleteTrip(id);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold font-display text-slate-900 dark:text-white">Trip Planner</h1>
          <p className="text-slate-500 dark:text-slate-400">Create, organize, and inspect your travel itineraries</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="glass-button flex items-center gap-2"
        >
          <Plus className="h-5 w-5" />
          <span>New Trip</span>
        </button>
      </div>

      {/* Grid of trips */}
      {trips.length === 0 ? (
        <div className="glass-panel border-slate-200 dark:border-slate-800 rounded-2xl p-12 text-center max-w-md mx-auto">
          <Calendar className="h-12 w-12 text-slate-400 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-slate-950 dark:text-white">No Trips Found</h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-2">
            Kick off your global trip details. Build an upcoming travel entry right away.
          </p>
          <button
            onClick={() => setShowAddModal(true)}
            className="glass-button mt-6"
          >
            Create My First Trip
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trips.map((trip) => {
            const isCompleted = new Date(trip.end_date) < new Date();
            return (
              <div
                key={trip.id}
                className="glass-card rounded-2xl overflow-hidden flex flex-col group h-full justify-between"
              >
                <div
                  onClick={() => onSelectTrip(trip.id)}
                  className="cursor-pointer flex-1"
                >
                  {/* Trip image */}
                  <div className="relative h-44 bg-slate-900 overflow-hidden">
                    <img
                      src={trip.cover_image}
                      alt={trip.destination}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent"></div>
                    
                    {/* Status Badge */}
                    <div className="absolute top-4 right-4">
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                        isCompleted 
                          ? 'bg-slate-700 text-white' 
                          : 'bg-emerald-600 text-white glow-forest'
                      }`}>
                        {isCompleted ? 'Completed' : 'Upcoming'}
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-primary-500 transition-colors font-display">
                        {trip.title}
                      </h3>
                      <div className="flex items-center gap-1.5 text-slate-500 text-sm mt-1">
                        <MapPin className="h-4 w-4 text-primary-500" />
                        <span>{trip.destination}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                      <Calendar className="h-4.5 w-4.5 text-slate-400" />
                      <span>{trip.start_date} to {trip.end_date}</span>
                    </div>
                  </div>
                </div>

                {/* Footer Controls */}
                <div className="p-6 pt-0 flex justify-between items-center border-t border-slate-100 dark:border-slate-800/80 mt-4">
                  <button
                    onClick={() => onSelectTrip(trip.id)}
                    className="text-xs font-semibold text-primary-500 hover:text-primary-400 group-hover:underline"
                  >
                    Manage Trip Details
                  </button>
                  <button
                    onClick={(e) => handleDelete(trip.id, e)}
                    className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 rounded-lg transition-colors"
                    title="Delete Trip"
                  >
                    <Trash2 className="h-4.5 w-4.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Creation Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-[9999] flex items-center justify-center p-4">
          <div className="glass-panel border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-lg p-8 shadow-2xl relative">
            <h3 className="text-2xl font-bold text-slate-950 dark:text-white mb-6 font-display">Plan New Trip</h3>
            
            {error && (
              <div className="mb-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm flex gap-2 items-center">
                <AlertCircle className="h-5 w-5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleCreateTrip} className="space-y-5">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Trip Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Kyoto Cherry Blossoms 2026"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full glass-input"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Destination City & Country</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Kyoto, Japan"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full glass-input"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Start Date</label>
                  <input
                    type="date"
                    required
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full glass-input"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">End Date</label>
                  <input
                    type="date"
                    required
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full glass-input"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Cover Image URL (Optional)</label>
                <input
                  type="url"
                  placeholder="e.g. https://unsplash.com/photos/..."
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  className="w-full glass-input"
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 glass-button-secondary py-3 text-sm font-semibold border-slate-200 dark:border-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 glass-button py-3 text-sm font-semibold flex justify-center items-center"
                >
                  {loading ? (
                    <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    'Create Trip'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
