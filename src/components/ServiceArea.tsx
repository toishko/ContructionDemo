import React, { useState } from 'react';
import { MapPin, Search, CheckCircle2, XCircle } from 'lucide-react';
import { SERVICE_TOWNS } from '../data/mockData';

export const ServiceArea: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searched, setSearched] = useState(false);

  const matched = SERVICE_TOWNS.some(
    (town) => town.toLowerCase().includes(searchTerm.toLowerCase().trim())
  );

  return (
    <section id="service-area" className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="glass-panel rounded-3xl p-8 sm:p-12 border-slate-800 relative overflow-hidden shadow-2xl">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Text & Search Box */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-4">
                Service Area & Local Coverage
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-4">
                Serving Northern New Jersey & <br />
                <span className="copper-text-gradient">Surrounding Counties</span>
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-8">
                We provide full residential and commercial masonry services across Bergen, Hudson, Passaic, and Essex counties.
              </p>

              {/* City Search Bar */}
              <div className="mb-6">
                <div className="relative max-w-md">
                  <input
                    type="text"
                    placeholder="Enter your town or zip code (e.g. Hoboken, 07093)"
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                      setSearched(e.target.value.length > 2);
                    }}
                    className="w-full bg-slate-900 border border-slate-700 rounded-2xl pl-11 pr-4 py-3.5 text-sm text-white focus:border-amber-500 focus:outline-none"
                  />
                  <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                </div>

                {searched && (
                  <div className="mt-3 max-w-md">
                    {matched ? (
                      <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/30">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Great news! We provide daily masonry services in "{searchTerm}".</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-xs font-bold text-amber-400 bg-amber-500/10 p-3 rounded-xl border border-amber-500/30">
                        <XCircle className="w-4 h-4" />
                        <span>We service nearby regions! Call us to confirm your specific address.</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Popular Towns List */}
              <div className="flex flex-wrap gap-2">
                {SERVICE_TOWNS.map((town) => (
                  <span
                    key={town}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300"
                  >
                    <MapPin className="w-3 h-3 text-amber-500" />
                    {town}
                  </span>
                ))}
              </div>
            </div>

            {/* Map Representation Graphic */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm aspect-square rounded-3xl bg-slate-900 border border-slate-800 p-6 flex flex-col items-center justify-center text-center shadow-2xl">
                <div className="w-20 h-20 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-4 animate-pulse">
                  <MapPin className="w-10 h-10" />
                </div>
                <h4 className="text-xl font-bold text-white mb-2">Primary Service Radius</h4>
                <p className="text-xs text-slate-400 mb-4">
                  Within 35 Miles of West New York, NJ
                </p>
                <div className="w-full bg-slate-950 p-3 rounded-xl border border-slate-800 text-[11px] font-semibold text-slate-300">
                  ⚡ Emergency Masonry & Storm Damage Repair Available 24/7
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
