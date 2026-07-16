import React, { useState } from 'react';
import { Search, Compass, MapPin, Calendar, ShieldCheck, DollarSign, Clock, BookOpen, AlertCircle } from 'lucide-react';
import InteractiveMap from '../components/InteractiveMap';

export const destinationsDb = [
  {
    id: 1,
    city: 'Tokyo',
    country: 'Japan',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?auto=format&fit=crop&w=800&q=80',
    desc: 'A futuristic megalopolis blending ancient temples with towering neon skyscrapers and sushi stalls.',
    lat: 35.6762, lng: 139.6503,
    safety: 'Excellent (Class A)',
    costLevel: '$$$',
    bestMonths: 'March - May (Cherry Blossoms)',
    attractions: [
      { lat: 35.7148, lng: 139.7967, title: 'Sensō-ji Temple', desc: 'Tokyo\'s oldest temple.' },
      { lat: 35.6586, lng: 139.7454, title: 'Tokyo Tower', desc: 'Classic landmark observatory.' },
      { lat: 35.6600, lng: 139.7290, title: 'Shibuya Crossing', desc: 'World\'s busiest crosswalk.' }
    ],
    customs: 'Always bow slightly during greetings. Refrain from eating while walking in streets. Avoid tipping in restaurants.',
    visaInfo: 'Visa-free for 90 days for major EU/US passport holders. Simple eVisa program available for tourists.'
  },
  {
    id: 2,
    city: 'Paris',
    country: 'France',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80',
    desc: 'The global capital of romance, cuisine, high fashion, and monumental art history.',
    lat: 48.8566, lng: 2.3522,
    safety: 'Good (Class B)',
    costLevel: '$$$$',
    bestMonths: 'June - August (Warm Summer)',
    attractions: [
      { lat: 48.8584, lng: 2.2945, title: 'Eiffel Tower', desc: 'Ultimate Parisian landmark.' },
      { lat: 48.8606, lng: 2.3376, title: 'Louvre Museum', desc: 'Home to the Mona Lisa.' },
      { lat: 48.8867, lng: 2.3431, title: 'Sacré-Cœur', desc: 'Stunning hilltop basilica.' }
    ],
    customs: 'Say "Bonjour" upon entering any local shop. Keep low speaking volumes in bistros.',
    visaInfo: 'Schengen Area regulations apply. Visa-free for EU citizens, 90-day visa-free for US/Canada.'
  },
  {
    id: 3,
    city: 'Sydney',
    country: 'Australia',
    image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=800&q=80',
    desc: 'A gorgeous harbor city defined by surfing cultures, beachside walks, and iconic design.',
    lat: -33.8688, lng: 151.2093,
    safety: 'Excellent (Class A)',
    costLevel: '$$$',
    bestMonths: 'September - November (Spring)',
    attractions: [
      { lat: -33.8568, lng: 151.2153, title: 'Sydney Opera House', desc: 'World-famous performing arts center.' },
      { lat: -33.8523, lng: 151.2108, title: 'Sydney Harbour Bridge', desc: 'Iconic steel arch bridge.' },
      { lat: -33.8915, lng: 151.2767, title: 'Bondi Beach', desc: 'Surfers and sun-bathers paradise.' }
    ],
    customs: 'Tap-on and tap-off on Opal transit cards. Wear sunblock at all times due to high UV indexes.',
    visaInfo: 'All travelers require an ETA (Electronic Travel Authority) before flight check-in.'
  },
  {
    id: 4,
    city: 'Cape Town',
    country: 'South Africa',
    image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=800&q=80',
    desc: 'Where dramatic mountains crash into double oceans, boasting vineyards and penguin reserves.',
    lat: -33.9249, lng: 18.4241,
    safety: 'Moderate (Class C)',
    costLevel: '$$',
    bestMonths: 'November - February (Warm/Dry)',
    attractions: [
      { lat: -33.9628, lng: 18.4098, title: 'Table Mountain', desc: 'Cableway rides to flat-top summit.' },
      { lat: -34.3568, lng: 18.4975, title: 'Cape of Good Hope', desc: 'Breathtaking coastal views.' },
      { lat: -34.1972, lng: 18.4278, title: 'Boulders Beach', desc: 'Colony of African penguins.' }
    ],
    customs: 'Carry small amounts of cash for gratuities. Refrain from walking alone at night in unlit districts.',
    visaInfo: '90-day visa-on-arrival is granted to citizens of EU, UK, US, and Australia.'
  },
  {
    id: 5,
    city: 'New York',
    country: 'United States',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800&q=80',
    desc: 'The concrete jungle of broadways, yellow cabs, giant green parks, and non-stop street vendors.',
    lat: 40.7128, lng: -74.0060,
    safety: 'Good (Class B)',
    costLevel: '$$$$',
    bestMonths: 'September - November (Fall Leaves)',
    attractions: [
      { lat: 40.7580, lng: -73.9855, title: 'Times Square', desc: 'The hub of theater and flashing billboards.' },
      { lat: 40.7829, lng: -73.9654, title: 'Central Park', desc: 'Massive urban park oasis.' },
      { lat: 40.6892, lng: -74.0445, title: 'Statue of Liberty', desc: 'Historic beacon of freedom.' }
    ],
    customs: 'Tipping 18-20% at restaurants is customary. Stand on the right, walk on the left of escalators.',
    visaInfo: 'ESTA registration required for Visa Waiver Program countries. Others require a B1/B2 tourist visa.'
  },
  {
    id: 6,
    city: 'Rome',
    country: 'Italy',
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80',
    desc: 'The Eternal City, boasting nearly 3,000 years of globally influential art, architecture, and ruins.',
    lat: 41.9028, lng: 12.4964,
    safety: 'Good (Class B)',
    costLevel: '$$$',
    bestMonths: 'April - June (Spring)',
    attractions: [
      { lat: 41.8902, lng: 12.4922, title: 'Colosseum', desc: 'Ancient gladiator amphitheater.' },
      { lat: 41.9009, lng: 12.4833, title: 'Trevi Fountain', desc: 'Stunning baroque water display.' },
      { lat: 41.9070, lng: 12.4536, title: 'Vatican Museums', desc: 'Home to the Sistine Chapel.' }
    ],
    customs: 'Cover shoulders and knees when visiting churches. Do not order cappuccino after 11:00 AM.',
    visaInfo: 'Schengen Area regulations apply. Visa-free for EU citizens and 90-day visa waiver for US/Australia.'
  },
  {
    id: 7,
    city: 'London',
    country: 'United Kingdom',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=800&q=80',
    desc: 'The capital of the United Kingdom, a 21st-century city with history stretching back to Roman times.',
    lat: 51.5074, lng: -0.1278,
    safety: 'Excellent (Class A)',
    costLevel: '$$$$',
    bestMonths: 'May - September (Mild Weather)',
    attractions: [
      { lat: 51.5007, lng: -0.1246, title: 'Big Ben & Parliament', desc: 'Classic neo-Gothic tower.' },
      { lat: 51.5081, lng: -0.0759, title: 'Tower of London', desc: 'Historic castle and crown jewels vault.' },
      { lat: 51.5194, lng: -0.1270, title: 'British Museum', desc: 'Massive world history archive.' }
    ],
    customs: 'Always stand on the right of Tube escalators. Apologizing frequently is standard social practice.',
    visaInfo: 'Visa-free for US, EU, and Australian citizens for up to 6 months. Tourist visa required for others.'
  },
  {
    id: 8,
    city: 'Singapore',
    country: 'Singapore',
    image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=800&q=80',
    desc: 'A global financial hub known for its clean streets, tropical climate, futuristic gardens, and diverse street food.',
    lat: 1.3521, lng: 103.8198,
    safety: 'Excellent (Class A)',
    costLevel: '$$$$',
    bestMonths: 'February - April (Dry Season)',
    attractions: [
      { lat: 1.2816, lng: 103.8636, title: 'Gardens by the Bay', desc: 'Stunning supertree structures and biodomes.' },
      { lat: 1.2838, lng: 103.8591, title: 'Marina Bay Sands', desc: 'SkyPark observation deck.' },
      { lat: 1.2494, lng: 103.8303, title: 'Sentosa Island', desc: 'Resorts, theme parks, and beaches.' }
    ],
    customs: 'Littering, spitting, or chewing gum in public carries heavy fines. Use chopsticks or right hand when eating.',
    visaInfo: 'Visa-free for up to 30 or 90 days for most nationalities. SG Arrival Card registration required.'
  },
  {
    id: 9,
    city: 'Cairo',
    country: 'Egypt',
    image: 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=800&q=80',
    desc: 'Egypt\'s sprawling capital on the Nile River, home to the iconic Giza Pyramids and the grand Egyptian Museum.',
    lat: 30.0444, lng: 31.2357,
    safety: 'Moderate (Class C)',
    costLevel: '$',
    bestMonths: 'October - April (Cool Winter)',
    attractions: [
      { lat: 29.9792, lng: 31.1342, title: 'Pyramids of Giza', desc: 'Last standing ancient world wonder.' },
      { lat: 30.0478, lng: 31.2336, title: 'Egyptian Museum', desc: 'Fascinating collection of pharaonic treasures.' },
      { lat: 30.0477, lng: 31.2622, title: 'Khan el-Khalili', desc: 'Lively historic open-air souk.' }
    ],
    customs: 'Dress conservatively, especially when visiting religious places. Bargaining is standard in bazaars.',
    visaInfo: 'Visa on arrival or eVisa available for over 70 countries, including US, EU, and Australia.'
  },
  {
    id: 10,
    city: 'Rio de Janeiro',
    country: 'Brazil',
    image: 'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?auto=format&fit=crop&w=800&q=80',
    desc: 'A huge seaside city in Brazil, famed for its Copacabana and Ipanema beaches, Christ the Redeemer, and Carnival.',
    lat: -22.9068, lng: -43.1729,
    safety: 'Moderate (Class C)',
    costLevel: '$$',
    bestMonths: 'December - March (Summer/Carnival)',
    attractions: [
      { lat: -22.9519, lng: -43.2105, title: 'Christ the Redeemer', desc: 'Colossal art deco mountaintop statue.' },
      { lat: -22.9492, lng: -43.1546, title: 'Sugarloaf Mountain', desc: 'Panoramic cableway peaks.' },
      { lat: -22.9698, lng: -43.1864, title: 'Copacabana Beach', desc: 'World-famous 4km crescent beach.' }
    ],
    customs: 'Greetings involve warm physical contact. Ensure beachwear is worn only on the beach.',
    visaInfo: 'Visa-free for EU citizens and most South Americans. Tourists from US require eVisa registration.'
  },
  {
    id: 11,
    city: 'Kyoto',
    country: 'Japan',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
    desc: 'Famous for its classical Buddhist temples, gardens, imperial palaces, Shinto shrines and traditional wooden houses.',
    lat: 35.0116, lng: 135.7681,
    safety: 'Excellent (Class A)',
    costLevel: '$$$',
    bestMonths: 'October - November (Autumn Leaves)',
    attractions: [
      { lat: 34.9949, lng: 135.7850, title: 'Kiyomizu-dera', desc: 'Historic temple with scenic wooden deck.' },
      { lat: 35.0394, lng: 135.7292, title: 'Kinkaku-ji', desc: 'Golden Pavilion Zen temple.' },
      { lat: 34.9671, lng: 135.7727, title: 'Fushimi Inari-taisha', desc: 'Famous pathway of thousands of vermilion gates.' }
    ],
    customs: 'Walk on designated lanes. Do not touch geishas or snap photos without consent in Gion.',
    visaInfo: 'Visa-free for 90 days for major EU/US passport holders. Simple eVisa program available for tourists.'
  },
  {
    id: 12,
    city: 'Bangkok',
    country: 'Thailand',
    image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=800&q=80',
    desc: 'A massive city known for ornate shrines, vibrant street life, floating markets, and rich cuisine.',
    lat: 13.7563, lng: 100.5018,
    safety: 'Good (Class B)',
    costLevel: '$',
    bestMonths: 'November - February (Cool/Dry)',
    attractions: [
      { lat: 13.7500, lng: 100.4913, title: 'The Grand Palace', desc: 'Spectacular royal residence complexes.' },
      { lat: 13.7465, lng: 100.4930, title: 'Wat Pho', desc: 'Temple of the giant Reclining Buddha.' },
      { lat: 13.7437, lng: 100.4889, title: 'Wat Arun', desc: 'Iconic riverside porcelain-embellished spires.' }
    ],
    customs: 'Refrain from touching heads or pointing feet. Always show respect to royal family representations.',
    visaInfo: 'Visa-free for up to 30 or 60 days for citizens of over 90 countries. Visa on Arrival for others.'
  },
  {
    id: 13,
    city: 'Barcelona',
    country: 'Spain',
    image: 'https://images.unsplash.com/photo-1583422409516-2895a77efedd?auto=format&fit=crop&w=800&q=80',
    desc: 'The cosmopolitan capital of Catalonia, known for its Gaudí architecture, art, and beaches.',
    lat: 41.3851, lng: 2.1734,
    safety: 'Good (Class B)',
    costLevel: '$$$',
    bestMonths: 'May - June (Sunny Spring)',
    attractions: [
      { lat: 41.4036, lng: 2.1744, title: 'La Sagrada Família', desc: 'Unfinished Gaudí basilica masterpiece.' },
      { lat: 41.4145, lng: 2.1527, title: 'Park Güell', desc: 'Colorful mosaic garden setups.' },
      { lat: 41.3806, lng: 2.1769, title: 'Gothic Quarter', desc: 'Atmospheric medieval narrow labyrinth alleys.' }
    ],
    customs: 'Keep eye contact on personal items in tourist crowds due to petty pickpocketing. Tipping is not required.',
    visaInfo: 'Schengen Area regulations apply. 90-day visa-free for US/Canada. Free movement for EU citizens.'
  },
  {
    id: 14,
    city: 'Munich',
    country: 'Germany',
    image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=800&q=80',
    desc: 'Bavaria\'s capital, home to centuries-old buildings, museums, beer halls, and the annual Oktoberfest.',
    lat: 48.1351, lng: 11.5820,
    safety: 'Excellent (Class A)',
    costLevel: '$$$',
    bestMonths: 'September - October (Oktoberfest)',
    attractions: [
      { lat: 48.1372, lng: 11.5754, title: 'Marienplatz', desc: 'Central square featuring Glockenspiel shows.' },
      { lat: 48.1428, lng: 11.5796, title: 'Residenz Palace', desc: 'Grand historical Bavarian monarchs palace.' },
      { lat: 48.1527, lng: 11.5920, title: 'English Garden', desc: 'Massive park hosting surfing on river waves.' }
    ],
    customs: 'Keep quiet talking volumes in public transport. Sundown quiet hours are legally mandated on Sundays.',
    visaInfo: 'Schengen Area regulations apply. 90-day visa-free for US/Canada/Australia. Free movement for EU.'
  }
];

export default function DestinationExplorer({ onNavigate, onCreateTripFromTemplate }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDest, setSelectedDest] = useState(null);

  const filteredDestinations = destinationsDb.filter(d => 
    d.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.country.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold font-display text-slate-900 dark:text-white">Destination Explorer</h1>
          <p className="text-slate-500 dark:text-slate-400">Search and discover key metrics for popular worldwide travel hubs</p>
        </div>

        {/* Search Bar */}
        <div className="relative max-w-md w-full">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
            <Search className="h-5 w-5" />
          </span>
          <input
            type="text"
            placeholder="Search by city or country..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full glass-input pl-11"
          />
        </div>
      </div>

      {/* Destinations List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredDestinations.map(dest => (
          <div 
            key={dest.id}
            onClick={() => setSelectedDest(dest)}
            className="glass-card rounded-2xl overflow-hidden cursor-pointer flex flex-col group"
          >
            <div className="h-52 bg-slate-900 overflow-hidden relative">
              <img 
                src={dest.image} 
                alt={dest.city} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent"></div>
              
              <div className="absolute bottom-4 left-4">
                <span className="text-white text-xs font-bold bg-primary-600 px-2.5 py-1 rounded-full uppercase tracking-wider">
                  {dest.country}
                </span>
                <h3 className="text-2xl font-extrabold text-white mt-1 font-display">
                  {dest.city}
                </h3>
              </div>
            </div>

            <div className="p-6 flex flex-col justify-between flex-1 space-y-4">
              <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                {dest.desc}
              </p>

              <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-slate-500 border-t border-slate-100 dark:border-slate-800/80 pt-4">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4.5 w-4.5 text-emerald-500" />
                  <span>Safety: {dest.safety.split(' ')[0]}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <DollarSign className="h-4.5 w-4.5 text-amber-500" />
                  <span>Exp: {dest.costLevel}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Detail Overlay */}
      {selectedDest && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-[9999] flex items-center justify-center p-4">
          <div className="glass-panel border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto p-8 shadow-2xl relative grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Left Content */}
            <div className="space-y-6">
              <div className="relative h-60 rounded-xl overflow-hidden shadow-md">
                <img 
                  src={selectedDest.image} 
                  alt={selectedDest.city} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent"></div>
                <div className="absolute bottom-5 left-5">
                  <span className="text-white text-xs font-bold bg-primary-600 px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {selectedDest.country}
                  </span>
                  <h2 className="text-3xl font-extrabold text-white mt-2 font-display">
                    {selectedDest.city}
                  </h2>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                  {selectedDest.desc}
                </p>

                {/* Grid stats */}
                <div className="grid grid-cols-2 gap-4 border-t border-b border-slate-200 dark:border-slate-800 py-4">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Safety Grade</span>
                    <div className="flex items-center gap-1 text-sm font-semibold text-slate-800 dark:text-slate-200">
                      <ShieldCheck className="h-4 w-4 text-emerald-500" />
                      <span>{selectedDest.safety}</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Expense Level</span>
                    <div className="flex items-center gap-1 text-sm font-semibold text-slate-800 dark:text-slate-200">
                      <DollarSign className="h-4 w-4 text-amber-500" />
                      <span>{selectedDest.costLevel} (Standard Scale)</span>
                    </div>
                  </div>
                  <div className="space-y-1 col-span-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Best Months to Visit</span>
                    <div className="flex items-center gap-1 text-sm font-semibold text-slate-800 dark:text-slate-200">
                      <Calendar className="h-4 w-4 text-primary-500" />
                      <span>{selectedDest.bestMonths}</span>
                    </div>
                  </div>
                </div>

                {/* Customs */}
                <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/10 text-xs">
                  <div className="flex items-center gap-1.5 font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-1.5">
                    <BookOpen className="h-4 w-4" />
                    <span>Local Customs</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{selectedDest.customs}</p>
                </div>

                {/* Visa portal */}
                <div className="p-4 rounded-xl bg-primary-500/5 border border-primary-500/10 text-xs">
                  <div className="flex items-center gap-1.5 font-bold text-primary-600 dark:text-primary-400 uppercase tracking-wider mb-1.5">
                    <AlertCircle className="h-4 w-4" />
                    <span>Visa Regulations</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{selectedDest.visaInfo}</p>
                </div>
              </div>
            </div>

            {/* Right Map & Actions */}
            <div className="flex flex-col justify-between space-y-6">
              <div className="flex flex-col flex-1">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Popular Local Attractions</span>
                <div className="h-72 w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
                  <InteractiveMap 
                    markers={selectedDest.attractions} 
                    center={[selectedDest.lat, selectedDest.lng]} 
                    zoom={12} 
                  />
                </div>
                <div className="mt-3 grid grid-cols-1 gap-2.5">
                  {selectedDest.attractions.map((att, i) => (
                    <div key={i} className="text-xs flex items-start gap-2 bg-slate-100/50 dark:bg-slate-950/20 p-2.5 rounded-lg border border-slate-200/50 dark:border-slate-800/50">
                      <span className="bg-primary-500/10 text-primary-500 rounded p-1 font-bold text-[9px] leading-none mt-0.5">#{i+1}</span>
                      <div>
                        <span className="font-bold text-slate-800 dark:text-slate-200">{att.title}</span>
                        <p className="text-slate-500 mt-0.5 text-[10px]">{att.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <button
                  onClick={() => setSelectedDest(null)}
                  className="flex-1 glass-button-secondary py-3 text-sm font-semibold border-slate-200 dark:border-slate-800"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    onCreateTripFromTemplate(selectedDest.city + ', ' + selectedDest.country);
                    setSelectedDest(null);
                    onNavigate('trip-planner');
                  }}
                  className="flex-1 glass-button py-3 text-sm font-semibold"
                >
                  Plan A Trip Here
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
