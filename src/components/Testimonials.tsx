import React from 'react';
import { Star, ShieldCheck, Quote, ThumbsUp } from 'lucide-react';
import { REVIEWS, COMPANY_INFO } from '../data/mockData';

export const Testimonials: React.FC = () => {
  return (
    <section id="reviews" className="py-24 bg-slate-900 border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-4">
            Client Testimonials & Google Ratings
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-6">
            Trusted by Over <span className="copper-text-gradient">1,400+ Property Owners</span>
          </h2>

          {/* Rating Summary Bar */}
          <div className="inline-flex flex-wrap items-center justify-center gap-4 bg-slate-950 px-6 py-3 rounded-2xl border border-slate-800 shadow-lg">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-lg font-black text-white">{COMPANY_INFO.rating} Out of 5.0 Stars</span>
            <span className="text-xs text-slate-400">({COMPANY_INFO.reviewCount} Verified Reviews)</span>
          </div>
        </div>

        {/* Reviews Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              className="glass-panel p-8 rounded-3xl border-slate-800/80 hover:border-amber-500/30 transition-all flex flex-col justify-between relative group"
            >
              <Quote className="w-10 h-10 text-amber-500/20 absolute top-6 right-6 group-hover:text-amber-500/30 transition-colors" />

              <div>
                {/* Rating Stars */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Service Tag */}
                <span className="inline-block text-[11px] font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-md mb-4 border border-amber-500/20">
                  {review.serviceType}
                </span>

                <p className="text-slate-300 text-sm leading-relaxed mb-6 italic">
                  "{review.comment}"
                </p>
              </div>

              {/* Author & Verification */}
              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                    <span>{review.author}</span>
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  </h4>
                  <span className="text-xs text-slate-400">{review.location}</span>
                </div>
                <div className="flex items-center gap-1 text-[11px] text-slate-400">
                  <ThumbsUp className="w-3.5 h-3.5 text-amber-500" />
                  <span>Verified</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
