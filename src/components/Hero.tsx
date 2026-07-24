import React from 'react';
import { Star, ShieldCheck, CheckCircle2, ArrowRight, Phone, Calculator, Clock } from 'lucide-react';
import { COMPANY_INFO } from '../data/mockData';

interface HeroProps {
  onOpenEstimator: (serviceId?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenEstimator }) => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden slate-mesh-bg">
      {/* Dynamic Background Image overlay with dark gradient mask */}
      <div className="absolute inset-0 z-0 opacity-25 mix-blend-overlay">
        <img
          src="https://images.unsplash.com/photo-1590059301642-d67b07c87c70?q=80&w=2000&auto=format&fit=crop"
          alt="Custom Masonry Background"
          className="w-full h-full object-cover object-center scale-105 transform animate-pulse duration-[10000ms]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline & Value Prop */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 backdrop-blur-md mb-6">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-xs font-bold text-amber-300 tracking-wide">
                4.9 Star Rated Masonry Contractor in NJ
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.1] mb-6">
              Unmatched Stone, Brick & <br className="hidden sm:block" />
              <span className="copper-text-gradient">Structural Masonry</span> Craftsmanship
            </h1>

            {/* Sub-headline */}
            <p className="text-slate-300 text-base sm:text-lg lg:text-xl font-normal leading-relaxed mb-8 max-w-2xl">
              From custom flagstone patios and outdoor fire pits to historic brick repointing and structural retaining walls. Built to endure generations with a <strong className="text-amber-400 font-semibold">{COMPANY_INFO.guaranteeYears}</strong>.
            </p>

            {/* Feature Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10 w-full max-w-xl">
              {[
                'Licensed, Bonded & Fully Insured',
                'Free On-Site Written Estimates',
                'Master Craftsmen (18+ Yrs Experience)',
                'Clean Site Guarantee & Timely Delivery',
              ].map((feature, index) => (
                <div key={index} className="flex items-center gap-2 text-xs sm:text-sm text-slate-300 bg-slate-900/60 border border-slate-800/80 px-3 py-2 rounded-lg backdrop-blur-sm">
                  <CheckCircle2 className="w-4 h-4 text-amber-500 flex-shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              <button
                onClick={() => onOpenEstimator()}
                className="copper-gradient hover:opacity-95 text-slate-950 font-black text-base px-8 py-4 rounded-xl shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 flex items-center justify-center gap-3 transition-all transform hover:-translate-y-0.5"
              >
                <Calculator className="w-5 h-5 text-slate-950" />
                <span>Calculate Your Free Estimate</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <a
                href={`tel:${COMPANY_INFO.phoneClean}`}
                className="flex items-center justify-center gap-3 bg-slate-900/90 hover:bg-slate-800 text-white font-bold text-base px-6 py-4 rounded-xl border border-slate-700/80 hover:border-amber-500/50 transition-all backdrop-blur-md"
              >
                <Phone className="w-5 h-5 text-amber-500" />
                <span>Call {COMPANY_INFO.phone}</span>
              </a>
            </div>

            {/* License Note */}
            <div className="flex items-center gap-2 mt-6 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Verified License: <strong className="text-slate-300">{COMPANY_INFO.license}</strong></span>
            </div>

          </div>

          {/* Right Column: Quick Estimate Card Widget */}
          <div className="lg:col-span-5">
            <div className="glass-panel p-6 sm:p-8 rounded-3xl relative overflow-hidden shadow-2xl border-slate-700/50">
              
              {/* Card Header */}
              <div className="flex items-center justify-between pb-6 mb-6 border-b border-slate-800">
                <div>
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <span>Quick Quote Request</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">Receive a detailed estimate within 24 hours</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <Clock className="w-5 h-5" />
                </div>
              </div>

              {/* Form Options */}
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">
                    What project do you need completed?
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'stonework-patios', label: 'Stone & Patios' },
                      { id: 'brick-tuckpointing', label: 'Brick & Tuckpointing' },
                      { id: 'retaining-walls', label: 'Retaining Walls' },
                      { id: 'chimney-restoration', label: 'Chimney Repair' },
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => onOpenEstimator(item.id)}
                        className="text-left px-3.5 py-3 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-amber-500/60 hover:bg-slate-800 text-xs font-medium text-slate-200 hover:text-white transition-all flex items-center justify-between group"
                      >
                        <span>{item.label}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-amber-400 group-hover:translate-x-0.5 transition-all" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => onOpenEstimator()}
                    className="w-full copper-gradient text-slate-950 font-extrabold text-sm py-3.5 rounded-xl shadow-lg shadow-amber-500/20 hover:shadow-amber-500/35 transition-all flex items-center justify-center gap-2"
                  >
                    <span>Launch Interactive Quote Estimator</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Response Guarantee */}
                <div className="pt-4 text-center border-t border-slate-800/80">
                  <p className="text-[11px] text-slate-400">
                    🔒 No obligation. Your information is 100% private and protected.
                  </p>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
