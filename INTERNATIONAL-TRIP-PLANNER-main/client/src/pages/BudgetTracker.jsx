import React, { useState, useEffect } from 'react';
import { CreditCard, Plus, Trash2, Calendar, Sparkles, RefreshCw, DollarSign, Wallet, Percent, Receipt } from 'lucide-react';

const categories = ['Flights', 'Accommodation', 'Food', 'Activities', 'Shopping', 'Other'];

export default function BudgetTracker({ trips, activeTripId, activeTrip, onSelectTrip, onUpdateTripDetails, API_URL }) {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [currency, setCurrency] = useState('USD');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  
  // Currency Converter states
  const [convertAmount, setConvertAmount] = useState('100');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');
  const [convertedResult, setConvertedResult] = useState(0);
  const [exchangeRates, setExchangeRates] = useState({ USD: 1, EUR: 0.92, JPY: 155.4, GBP: 0.79 });
  const [ratesLoading, setRatesLoading] = useState(false);

  // Fetch exchange rates from free open API
  useEffect(() => {
    const fetchRates = async () => {
      setRatesLoading(true);
      try {
        const res = await fetch('https://open.er-api.com/v6/latest/USD');
        if (res.ok) {
          const data = await res.json();
          setExchangeRates(data.rates);
        }
      } catch (err) {
        console.warn('Currency API failed, using fallbacks', err);
      } finally {
        setRatesLoading(false);
      }
    };
    fetchRates();
  }, []);

  // Update conversion value
  useEffect(() => {
    if (!exchangeRates) return;
    const amountNum = parseFloat(convertAmount) || 0;
    const usdVal = amountNum / (exchangeRates[fromCurrency] || 1);
    const converted = usdVal * (exchangeRates[toCurrency] || 1);
    setConvertedResult(converted);
  }, [convertAmount, fromCurrency, toCurrency, exchangeRates]);

  const handleAddExpense = async (e) => {
    e.preventDefault();
    if (!activeTripId || !description || !amount) return;

    try {
      const response = await fetch(`${API_URL}/api/tracker/${activeTripId}/expenses`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ description, amount, currency, category, date })
      });

      if (response.ok) {
        onUpdateTripDetails(activeTripId);
        setDescription('');
        setAmount('');
        setCategory('Food');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteExpense = async (expenseId) => {
    if (!confirm('Are you sure you want to delete this expense?')) return;

    try {
      const response = await fetch(`${API_URL}/api/tracker/${activeTripId}/expenses/${expenseId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      if (response.ok) {
        onUpdateTripDetails(activeTripId);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Aggregated analytics
  const expensesList = activeTrip?.expenses || [];
  const totalSpent = expensesList.reduce((sum, exp) => sum + exp.amount, 0);

  // Group expenses by category
  const categoryTotals = categories.reduce((acc, cat) => {
    acc[cat] = expensesList.filter(e => e.category === cat).reduce((sum, e) => sum + e.amount, 0);
    return acc;
  }, {});

  const maxCategoryTotal = Math.max(...Object.values(categoryTotals), 1);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold font-display text-slate-900 dark:text-white flex items-center gap-2">
            <span>Budget & Expense Tracker</span>
          </h1>
          <p className="text-slate-500 dark:text-slate-400">Track and manage expenditures with visual category charts</p>
        </div>

        {/* Trip selector */}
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
          <CreditCard className="h-12 w-12 text-slate-400 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-slate-950 dark:text-white font-display">No Trip Selected</h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-2">
            Select a trip from the dropdown above to view or log expenditures.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left panel: Add logs & exchange converter */}
          <div className="space-y-8 h-fit">
            {/* Quick Log Form */}
            <div className="glass-panel border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display flex items-center gap-2">
                <Receipt className="h-5 w-5 text-primary-500" />
                <span>Log New Expense</span>
              </h3>

              <form onSubmit={handleAddExpense} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1.5">Description</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Souvenirs, Hotel deposit"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full glass-input"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1.5">Amount</label>
                    <input
                      type="number"
                      required
                      min="0.01"
                      step="0.01"
                      placeholder="0.00"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full glass-input"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1.5">Currency</label>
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

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1.5">Category</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full glass-input bg-white dark:bg-slate-950 text-slate-800 dark:text-white"
                    >
                      {categories.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1.5">Date</label>
                    <input
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full glass-input"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full glass-button flex items-center justify-center gap-2 py-3"
                >
                  <Plus className="h-4.5 w-4.5" />
                  <span>Log Expense</span>
                </button>
              </form>
            </div>

            {/* Currency Converter Widget */}
            <div className="glass-panel border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display flex items-center gap-2">
                <RefreshCw className="h-5 w-5 text-primary-500" />
                <span>Currency Converter</span>
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1.5">Amount to Convert</label>
                  <input
                    type="number"
                    value={convertAmount}
                    onChange={(e) => setConvertAmount(e.target.value)}
                    className="w-full glass-input"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1.5">From</label>
                    <select
                      value={fromCurrency}
                      onChange={(e) => setFromCurrency(e.target.value)}
                      className="w-full glass-input bg-white dark:bg-slate-950 text-slate-800 dark:text-white"
                    >
                      {Object.keys(exchangeRates).map(cur => <option key={cur} value={cur}>{cur}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1.5">To</label>
                    <select
                      value={toCurrency}
                      onChange={(e) => setToCurrency(e.target.value)}
                      className="w-full glass-input bg-white dark:bg-slate-950 text-slate-800 dark:text-white"
                    >
                      {Object.keys(exchangeRates).map(cur => <option key={cur} value={cur}>{cur}</option>)}
                    </select>
                  </div>
                </div>

                <div className="p-4 bg-slate-100/50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 rounded-xl text-center">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Converted Value</span>
                  <div className="text-2xl font-extrabold text-slate-950 dark:text-white font-display">
                    {convertedResult.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} {toCurrency}
                  </div>
                  <span className="text-[9px] text-slate-500 mt-1 block">Live API exchange references</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right panel: Aggregated Charts and History list */}
          <div className="lg:col-span-2 space-y-8">
            {/* Visual Analytics */}
            <div className="glass-panel border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-xl font-bold text-slate-950 dark:text-white font-display">Budget Visualizer</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">Spend breakdown by Category</p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Total Expenses</span>
                  <h4 className="text-2xl font-black text-primary-500 dark:text-primary-400 font-display mt-0.5">
                    ${totalSpent.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </h4>
                </div>
              </div>

              {/* Custom charts bars */}
              {expensesList.length === 0 ? (
                <p className="text-sm text-slate-400 text-center py-6">Log an expense to populate category reports.</p>
              ) : (
                <div className="space-y-4">
                  {categories.map(cat => {
                    const total = categoryTotals[cat];
                    const percentage = Math.round((total / totalSpent) * 100) || 0;
                    return (
                      <div key={cat} className="space-y-1.5">
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-slate-800 dark:text-slate-200">{cat}</span>
                          <span className="text-slate-500">${total.toFixed(2)} ({percentage}%)</span>
                        </div>
                        <div className="w-full h-3 bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800/80 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-primary-600 rounded-full transition-all duration-500 shadow-sm"
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Expense logs list */}
            <div className="glass-panel border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
              <div>
                <h3 className="text-xl font-bold text-slate-950 dark:text-white font-display">Expense Logs</h3>
                <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">Audit list of registered receipts</p>
              </div>

              {expensesList.length === 0 ? (
                <p className="text-sm text-slate-400 text-center py-8">No expenses logged for this trip yet.</p>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
                  {expensesList.map(exp => (
                    <div key={exp.id} className="py-3.5 flex justify-between items-center gap-4 group">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-primary-500/10 rounded-xl text-primary-500 shrink-0">
                          <CreditCard className="h-4.5 w-4.5" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-none">
                            {exp.description}
                          </h4>
                          <div className="flex gap-2 items-center text-[10px] font-semibold text-slate-400 mt-1.5 uppercase tracking-wide">
                            <span>{exp.category}</span>
                            <span>•</span>
                            <span>{exp.date}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <span className="text-sm font-extrabold text-slate-800 dark:text-slate-200">
                          ${exp.amount.toFixed(2)}
                        </span>
                        <button
                          onClick={() => handleDeleteExpense(exp.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 rounded-lg transition-all"
                          title="Remove log"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
