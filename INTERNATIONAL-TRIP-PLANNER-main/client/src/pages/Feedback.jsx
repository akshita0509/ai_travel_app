import React, { useState, useEffect } from 'react';
import { Star, MessageSquare, AlertCircle, Check, Loader2, Award } from 'lucide-react';

const categories = ['App Usability', 'Feature Request', 'Bug Report', 'Other'];

export default function Feedback({ API_URL }) {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [category, setCategory] = useState('App Usability');
  const [comment, setComment] = useState('');
  
  const [feedbackList, setFeedbackList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [error, setError] = useState('');

  // Fetch past feedback
  const fetchFeedback = async () => {
    try {
      const response = await fetch(`${API_URL}/api/feedback`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setFeedbackList(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchFeedback();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) {
      setError('Please add a comment before submitting.');
      return;
    }

    setLoading(true);
    setError('');
    setSubmitSuccess(false);

    try {
      const response = await fetch(`${API_URL}/api/feedback`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ rating, category, comment })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to submit feedback');

      setSubmitSuccess(true);
      setComment('');
      setRating(5);
      setCategory('App Usability');
      fetchFeedback(); // Reload feed log
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold font-display text-slate-900 dark:text-white flex items-center gap-2">
          <span>Feedback & Ratings</span>
        </h1>
        <p className="text-slate-500 dark:text-slate-400">Share your experience, suggest features, or report bugs to support Wanderlust</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
        {/* Left Side: Submit Feedback Form */}
        <div className="md:col-span-3 glass-panel border-slate-200 dark:border-slate-800 rounded-2xl p-6 h-fit space-y-5">
          <h3 className="text-lg font-bold text-slate-950 dark:text-white font-display flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-primary-500" />
            <span>Submit a Review</span>
          </h3>

          {submitSuccess && (
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs flex gap-2 items-center">
              <Check className="h-5 w-5 shrink-0" />
              <span>Thank you! Your feedback has been logged successfully.</span>
            </div>
          )}

          {error && (
            <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs flex gap-2 items-center">
              <AlertCircle className="h-5 w-5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Interactive Rating Stars */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wide">Overall Rating</label>
              <div className="flex gap-2.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="p-1 hover:scale-110 active:scale-95 transition-transform"
                  >
                    <Star
                      className={`h-7 w-7 transition-colors ${
                        star <= (hoverRating || rating)
                          ? 'fill-amber-500 text-amber-500'
                          : 'text-slate-300 dark:text-slate-700'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Category Tags */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wide">Category</label>
              <div className="grid grid-cols-2 gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`py-2 text-xs font-bold rounded-lg border uppercase tracking-wider transition-all duration-200 ${
                      category === cat
                        ? 'bg-primary-600 border-primary-600 text-white shadow shadow-primary-600/10'
                        : 'border-slate-200 dark:border-slate-800 text-slate-500 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Comments Field */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wide">Comments</label>
              <textarea
                required
                rows="4"
                placeholder="What did you like? What features would you like to see added?"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full glass-input text-xs resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full glass-button py-3 text-sm font-semibold flex justify-center items-center gap-2"
            >
              {loading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <>
                  <Award className="h-4.5 w-4.5" />
                  <span>Submit Feedback</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right Side: Feed History Log */}
        <div className="md:col-span-2 space-y-5 flex flex-col">
          <div>
            <h3 className="text-lg font-bold text-slate-950 dark:text-white font-display">Feedback Log</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">History of reviews submitted</p>
          </div>

          <div className="flex-1 overflow-y-auto max-h-[460px] pr-1 space-y-4">
            {feedbackList.length === 0 ? (
              <div className="text-center py-12 text-slate-400 glass-panel border-slate-200 dark:border-slate-800 rounded-2xl">
                <MessageSquare className="h-8 w-8 mx-auto mb-2 text-slate-300" />
                <p className="text-xs">No previous submissions found.</p>
              </div>
            ) : (
              feedbackList.map((fb) => (
                <div key={fb.id} className="glass-panel border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-3 shadow-sm hover:shadow transition-shadow">
                  <div className="flex justify-between items-center">
                    {/* Stars log */}
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`h-3.5 w-3.5 ${
                            star <= fb.rating
                              ? 'fill-amber-500 text-amber-500'
                              : 'text-slate-300 dark:text-slate-700'
                          }`}
                        />
                      ))}
                    </div>

                    <span className="text-[9px] font-bold uppercase tracking-wider bg-primary-500/10 text-primary-500 dark:text-primary-400 px-2 py-0.5 rounded border border-primary-500/15">
                      {fb.category}
                    </span>
                  </div>

                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-semibold italic">
                    "{fb.comment}"
                  </p>

                  <span className="text-[9px] font-bold text-slate-400 tracking-wide block text-right">
                    {new Date(fb.created_at).toLocaleDateString()}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
