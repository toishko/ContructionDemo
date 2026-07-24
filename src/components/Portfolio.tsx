import React, { useState } from 'react';
import { PORTFOLIO_ITEMS } from '../data/mockData';
import { PortfolioItem } from '../types';
import { MapPin, Clock, ArrowRight, X } from 'lucide-react';

interface PortfolioProps {
  onOpenEstimator: () => void;
}

export const Portfolio: React.FC<PortfolioProps> = ({ onOpenEstimator }) => {
  const [filter, setFilter] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const categories = [
    { id: 'all', label: 'All Crafts' },
    { id: 'stonework', label: 'Stonework & Patios' },
    { id: 'brickwork', label: 'Brick & Restorations' },
    { id: 'retaining-walls', label: 'Retaining Walls' },
    { id: 'chimneys', label: 'Chimneys' },
    { id: 'concrete', label: 'Concrete & Steps' },
  ];

  const filteredItems = filter === 'all'
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter((item) => item.category === filter);

  return (
    <section id="portfolio" className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-4">
            Recent Masonry Projects
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-6">
            Featured <span className="copper-text-gradient">Workmanship</span> Showcase
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Explore our recently completed residential patios, commercial restorations, and structural masonry projects across New Jersey.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                filter === cat.id
                  ? 'copper-gradient text-slate-950 shadow-md shadow-amber-500/20'
                  : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="glass-panel rounded-3xl overflow-hidden border-slate-800/80 hover:border-amber-500/40 transition-all duration-300 cursor-pointer group hover:-translate-y-1 shadow-xl"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                
                {/* Highlight Badge */}
                <div className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur-md border border-slate-800 text-amber-400 text-xs font-bold px-3 py-1 rounded-full">
                  {item.highlight}
                </div>

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-slate-300">
                  <span className="flex items-center gap-1 font-semibold text-white">
                    <MapPin className="w-3.5 h-3.5 text-amber-500" />
                    {item.location}
                  </span>
                  <span className="flex items-center gap-1 bg-slate-900/80 px-2.5 py-1 rounded-lg text-slate-400">
                    <Clock className="w-3 h-3 text-amber-500" />
                    {item.duration}
                  </span>
                </div>
              </div>

              {/* Title & Scope */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-400 line-clamp-2">
                  {item.scope}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Modal detail overlay */}
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-in fade-in duration-200">
            <div className="glass-panel rounded-3xl max-w-2xl w-full p-6 sm:p-8 relative border-slate-700 shadow-2xl">
              <button
                onClick={() => setSelectedItem(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:text-white flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="h-72 rounded-2xl overflow-hidden mb-6">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="inline-block bg-amber-500/10 text-amber-400 text-xs font-bold px-3 py-1 rounded-full mb-3 border border-amber-500/30">
                {selectedItem.highlight}
              </div>

              <h3 className="text-2xl font-bold text-white mb-3">
                {selectedItem.title}
              </h3>

              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-300 mb-6 bg-slate-900 p-3 rounded-xl border border-slate-800">
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-amber-500" />
                  {selectedItem.location}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4 text-amber-500" />
                  Completion Time: {selectedItem.duration}
                </span>
              </div>

              <p className="text-sm text-slate-300 mb-6 leading-relaxed">
                <strong className="text-white">Project Scope:</strong> {selectedItem.scope}
              </p>

              <div className="flex gap-4 pt-4 border-t border-slate-800">
                <button
                  onClick={() => {
                    setSelectedItem(null);
                    onOpenEstimator();
                  }}
                  className="w-full copper-gradient text-slate-950 font-bold py-3 rounded-xl shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2"
                >
                  <span>Request Quote For Similar Project</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
