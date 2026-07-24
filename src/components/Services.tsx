import React from 'react';
import { Sparkles, Layers, ShieldCheck, Flame, Hammer, CheckCircle2, ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/mockData';

interface ServicesProps {
  onOpenEstimator: (serviceId?: string) => void;
}

const iconMap: Record<string, React.ElementType> = {
  Sparkles,
  Layers,
  ShieldCheck,
  Flame,
  Hammer,
};

export const Services: React.FC<ServicesProps> = ({ onOpenEstimator }) => {
  return (
    <section id="services" className="py-24 bg-slate-950 relative overflow-hidden">
      
      {/* Background glow accent */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-amber-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-4">
            Master Masonry Services
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-6">
            Precision Stonework & <br />
            <span className="copper-text-gradient">Structural Solutions</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Every brick set and stone laid is backed by engineering standards, premium mortar blends, and uncompromised craftsmanship.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => {
            const IconComponent = iconMap[service.iconName] || Hammer;
            return (
              <div
                key={service.id}
                className="glass-panel rounded-3xl overflow-hidden border-slate-800/80 hover:border-amber-500/40 transition-all duration-300 flex flex-col group hover:-translate-y-1 shadow-xl"
              >
                {/* Image Container */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={service.imageUrl}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                  
                  {/* Badge */}
                  {service.badge && (
                    <div className="absolute top-4 right-4 bg-amber-500 text-slate-950 text-xs font-black px-3 py-1 rounded-full shadow-lg">
                      {service.badge}
                    </div>
                  )}

                  {/* Icon Badge */}
                  <div className="absolute bottom-4 left-4 w-12 h-12 rounded-2xl copper-gradient flex items-center justify-center text-slate-950 shadow-lg shadow-amber-500/20">
                    <IconComponent className="w-6 h-6" />
                  </div>
                </div>

                {/* Service Details */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-amber-400 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-slate-300 text-sm leading-relaxed mb-6">
                      {service.shortDesc}
                    </p>

                    {/* Feature List */}
                    <ul className="space-y-2.5 mb-8">
                      {service.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Button */}
                  <button
                    onClick={() => onOpenEstimator(service.id)}
                    className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-amber-500 hover:text-slate-950 border border-slate-800 hover:border-amber-500 text-xs font-bold text-white transition-all flex items-center justify-center gap-2 group/btn"
                  >
                    <span>Get Quote for {service.title.split(' ')[0]}</span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
