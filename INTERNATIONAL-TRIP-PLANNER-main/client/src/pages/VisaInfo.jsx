import React, { useState } from 'react';
import { ShieldAlert, CheckCircle, Clock, FileText, Globe, Search, AlertCircle } from 'lucide-react';

const visaMatrix = {
  'USA': {
    'Japan': { status: 'Visa Free', duration: '90 Days', time: 'Immediate', docs: ['Passport with 6 months validity', 'Confirmed return ticket'] },
    'France': { status: 'Visa Free', duration: '90 Days', time: 'Immediate', docs: ['Passport with 3 months validity beyond Schengen exit', 'Proof of sufficient funds'] },
    'Australia': { status: 'eVisa (ETA)', duration: '90 Days', time: '24-48 Hours', docs: ['ETA application registration', 'Valid passport'] },
    'South Africa': { status: 'Visa Free', duration: '90 Days', time: 'Immediate', docs: ['Passport with at least 2 blank pages', 'Return ticket'] },
    'India': { status: 'eVisa', duration: '30/60 Days', time: '3-5 Business Days', docs: ['Online eVisa PDF printout', 'Return ticket', 'Recent digital passport photograph'] },
    'Singapore': { status: 'Visa Free', duration: '90 Days', time: 'Immediate', docs: ['SG Arrival Card online registration', 'Passport with 6 months validity'] },
    'United Kingdom': { status: 'Visa Free', duration: '6 Months', time: 'Immediate', docs: ['Passport with 6 months validity', 'Proof of accommodation'] },
    'Italy': { status: 'Visa Free', duration: '90 Days', time: 'Immediate', docs: ['Passport with 3 months validity beyond Schengen exit'] },
    'Egypt': { status: 'Visa on Arrival', duration: '30 Days', time: 'Immediate (At Airport)', docs: ['Passport with 6 months validity', 'US$25 cash for visa sticker'] },
    'Brazil': { status: 'eVisa', duration: '90 Days', time: '3-5 Business Days', docs: ['Online eVisa portal printout', 'Bank statements showing sufficient funds'] }
  },
  'India': {
    'Japan': { status: 'eVisa', duration: '90 Days', time: '5-7 Business Days', docs: ['Online eVisa registration printout', 'Confirmed flight itinerary', '3 months bank statements showing sufficient balance'] },
    'France': { status: 'Visa Required (Schengen)', duration: 'Up to 90 Days', time: '15 Business Days', docs: ['Schengen visa application form', 'Biometric appointment receipt', 'Travel health insurance policy coverage of €30k+', '6 months bank statements', 'NOC letter from employer'] },
    'Australia': { status: 'Visitor Visa (Subclass 600)', duration: 'Up to 12 Months', time: '20-30 Days', docs: ['Visa Application document uploads', 'Payslips and bank logs', 'Detailed day-by-day itinerary plans'] },
    'South Africa': { status: 'eVisa', duration: '90 Days', time: '7-10 Business Days', docs: ['Online application registration', 'Certified bank statements', 'Hotel booking voucher details'] },
    'Singapore': { status: 'eVisa', duration: '30 Days', time: '3 Business Days', docs: ['SG Arrival Card registration', 'Confirmed flight bookings', 'Local sponsor details or hotel details'] },
    'United Kingdom': { status: 'Visa Required', duration: '6 Months', time: '10-15 Business Days', docs: ['UK visa online application form', 'Biometric slot booking receipt', '6 months salary slips & bank logs'] },
    'Italy': { status: 'Visa Required (Schengen)', duration: 'Up to 90 Days', time: '15 Business Days', docs: ['Schengen visa form', '6 months bank logs', 'Travel health insurance policy cover of €30k+'] },
    'Egypt': { status: 'eVisa', duration: '30 Days', time: '5 Business Days', docs: ['Online eVisa registration printout', 'Valid passport', 'Confirmed hotel details'] },
    'Brazil': { status: 'Visa Required', duration: '90 Days', time: '7-10 Business Days', docs: ['Visa application form', 'Confirmed return flights', '3 months bank statements'] }
  },
  'Australia': {
    'Japan': { status: 'Visa Free', duration: '90 Days', time: 'Immediate', docs: ['Passport with 6 months validity', 'Confirmed return ticket'] },
    'France': { status: 'Visa Free', duration: '90 Days', time: 'Immediate', docs: ['Passport with 3 months validity beyond Schengen exit'] },
    'USA': { status: 'eVisa (ESTA)', duration: '90 Days', time: '72 Hours', docs: ['ESTA application submission', 'Biometric passport details'] },
    'India': { status: 'eVisa', duration: '30/60 Days', time: '3-5 Business Days', docs: ['Online eVisa PDF printout', 'Return ticket', 'Recent digital passport photograph'] },
    'Singapore': { status: 'Visa Free', duration: '90 Days', time: 'Immediate', docs: ['SG Arrival Card registration', 'Passport with 6 months validity'] },
    'United Kingdom': { status: 'Visa Free', duration: '6 Months', time: 'Immediate', docs: ['Passport with 6 months validity'] },
    'Italy': { status: 'Visa Free', duration: '90 Days', time: 'Immediate', docs: ['Passport with 3 months validity beyond Schengen exit'] },
    'Egypt': { status: 'eVisa', duration: '30 Days', time: '3-5 Business Days', docs: ['Online eVisa printout', 'Passport with 6 months validity'] },
    'Brazil': { status: 'eVisa', duration: '90 Days', time: '3-5 Business Days', docs: ['Online eVisa registration printout', 'Valid passport'] }
  },
  'United Kingdom': {
    'Japan': { status: 'Visa Free', duration: '90 Days', time: 'Immediate', docs: ['Passport with 6 months validity', 'Confirmed return ticket'] },
    'France': { status: 'Visa Free', duration: '90 Days', time: 'Immediate', docs: ['Passport with 3 months validity beyond Schengen exit'] },
    'USA': { status: 'eVisa (ESTA)', duration: '90 Days', time: '72 Hours', docs: ['ESTA application submission', 'Valid passport'] },
    'India': { status: 'eVisa', duration: '30/60 Days', time: '3-5 Business Days', docs: ['Online eVisa printout', 'Return ticket'] },
    'Singapore': { status: 'Visa Free', duration: '90 Days', time: 'Immediate', docs: ['SG Arrival Card registration'] },
    'Canada': { status: 'Visa Free', duration: '6 Months', time: 'Immediate', docs: ['Valid passport'] },
    'Germany': { status: 'Visa Free', duration: '90 Days', time: 'Immediate', docs: ['Valid passport'] },
    'Thailand': { status: 'Visa Free', duration: '60 Days', time: 'Immediate', docs: ['Passport with 6 months validity'] },
    'Spain': { status: 'Visa Free', duration: '90 Days', time: 'Immediate', docs: ['Valid passport'] }
  },
  'Canada': {
    'Japan': { status: 'Visa Free', duration: '90 Days', time: 'Immediate', docs: ['Passport with 6 months validity'] },
    'France': { status: 'Visa Free', duration: '90 Days', time: 'Immediate', docs: ['Valid passport'] },
    'USA': { status: 'Visa Free', duration: '6 Months', time: 'Immediate', docs: ['Valid Canadian passport'] },
    'Australia': { status: 'eVisa (ETA)', duration: '90 Days', time: '24 Hours', docs: ['ETA registration'] },
    'United Kingdom': { status: 'Visa Free', duration: '6 Months', time: 'Immediate', docs: ['Valid passport'] },
    'Germany': { status: 'Visa Free', duration: '90 Days', time: 'Immediate', docs: ['Valid passport'] },
    'Thailand': { status: 'Visa Free', duration: '60 Days', time: 'Immediate', docs: ['Valid passport'] },
    'Spain': { status: 'Visa Free', duration: '90 Days', time: 'Immediate', docs: ['Valid passport'] }
  },
  'Germany': {
    'Japan': { status: 'Visa Free', duration: '90 Days', time: 'Immediate', docs: ['Passport with 6 months validity'] },
    'France': { status: 'Visa Free (EU)', duration: 'Unlimited', time: 'Immediate', docs: ['National ID / Passport'] },
    'USA': { status: 'eVisa (ESTA)', duration: '90 Days', time: '72 Hours', docs: ['ESTA registration'] },
    'Australia': { status: 'eVisa (ETA)', duration: '90 Days', time: '24 Hours', docs: ['ETA registration'] },
    'United Kingdom': { status: 'Visa Free', duration: '6 Months', time: 'Immediate', docs: ['Valid passport'] },
    'Canada': { status: 'eVisa (eTA)', duration: '6 Months', time: 'Immediate', docs: ['eTA registration'] },
    'Thailand': { status: 'Visa Free', duration: '60 Days', time: 'Immediate', docs: ['Valid passport'] },
    'Spain': { status: 'Visa Free (EU)', duration: 'Unlimited', time: 'Immediate', docs: ['National ID / Passport'] }
  }
};

const passportCountries = ['USA', 'India', 'Australia', 'United Kingdom', 'Canada', 'Germany'];
const destinationCountries = ['Japan', 'France', 'Australia', 'South Africa', 'India', 'USA', 'Singapore', 'United Kingdom', 'Italy', 'Egypt', 'Brazil', 'Canada', 'Germany', 'Thailand', 'Spain'];

export default function VisaInfo() {
  const [origin, setOrigin] = useState('USA');
  const [destination, setDestination] = useState('Japan');

  const checkVisa = () => {
    if (origin === destination) {
      return { status: 'Domestic Travel', duration: 'Unlimited', time: 'N/A', docs: ['National ID / Passport'] };
    }

    if (visaMatrix[origin] && visaMatrix[origin][destination]) {
      return visaMatrix[origin][destination];
    }

    // Default Fallback
    return {
      status: 'Standard Visa Required',
      duration: 'Varies',
      time: '10-15 Business Days',
      docs: ['Passport with 6 months validity', 'Tourist visa application form', 'Confirmed return flight tickets', 'Proof of accommodation booking']
    };
  };

  const visaDetails = checkVisa();

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'visa free':
        return 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400';
      case 'evisa':
      case 'evisa (esta)':
      case 'evisa (eta)':
        return 'bg-primary-500/10 border-primary-500/20 text-primary-500 dark:text-primary-400';
      case 'domestic travel':
        return 'bg-slate-500/10 border-slate-500/20 text-slate-500';
      default:
        return 'bg-amber-500/10 border-amber-500/20 text-amber-600 dark:text-amber-400';
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold font-display text-slate-900 dark:text-white flex items-center gap-2">
          <span>Visa Information Portal</span>
        </h1>
        <p className="text-slate-500 dark:text-slate-400">Query travel requirements and documents check indexes globally</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Form: Selectors */}
        <div className="glass-panel border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5 h-fit">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display flex items-center gap-2">
            <Globe className="h-5 w-5 text-primary-500" />
            <span>Select Route</span>
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1.5">My Passport (Origin)</label>
              <select
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                className="w-full glass-input bg-white dark:bg-slate-950 text-slate-800 dark:text-white"
              >
                {passportCountries.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1.5">Traveling To (Destination)</label>
              <select
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full glass-input bg-white dark:bg-slate-950 text-slate-800 dark:text-white"
              >
                {destinationCountries.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* Right Panel: Results Panel */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-6">
            {/* Main Result Card */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-100 dark:border-slate-800/80 pb-6">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Route Status</span>
                <h3 className="text-2xl font-extrabold text-slate-950 dark:text-white font-display">
                  {origin} to {destination}
                </h3>
              </div>

              <div className={`border rounded-xl px-5 py-3 font-extrabold text-sm uppercase tracking-wider ${getStatusColor(visaDetails.status)}`}>
                {visaDetails.status}
              </div>
            </div>

            {/* Stay Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center gap-3.5 bg-slate-100/50 dark:bg-slate-950/40 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                <CheckCircle className="h-6 w-6 text-emerald-500 shrink-0" />
                <div>
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Max Allowed Stay</span>
                  <span className="text-base font-bold text-slate-800 dark:text-slate-200">{visaDetails.duration}</span>
                </div>
              </div>

              <div className="flex items-center gap-3.5 bg-slate-100/50 dark:bg-slate-950/40 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                <Clock className="h-6 w-6 text-primary-500 shrink-0" />
                <div>
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Est. Processing Time</span>
                  <span className="text-base font-bold text-slate-800 dark:text-slate-200">{visaDetails.time}</span>
                </div>
              </div>
            </div>

            {/* Checklist of required files */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-950 dark:text-white flex items-center gap-2">
                <FileText className="h-4.5 w-4.5 text-primary-500" />
                <span>Required Documentation Checklist</span>
              </h4>

              <div className="grid grid-cols-1 gap-2.5">
                {visaDetails.docs.map((doc, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 bg-slate-100/30 dark:bg-slate-950/20 border border-slate-200/50 dark:border-slate-800/50 p-3 rounded-xl">
                    <input 
                      type="checkbox" 
                      className="mt-0.5 rounded border-slate-300 dark:border-slate-700 text-primary-600 focus:ring-primary-500"
                    />
                    <span className="text-xs text-slate-700 dark:text-slate-300 leading-normal">{doc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Warning advisory */}
            <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-xl flex gap-3 text-xs text-slate-600 dark:text-slate-400">
              <AlertCircle className="h-5 w-5 text-amber-500 shrink-0" />
              <p className="leading-relaxed">
                Advisory Note: Visa guidelines can fluctuate rapidly without warning. Double-check official consulate portals prior to booking non-refundable international flights.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
