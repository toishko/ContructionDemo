import React from 'react';
import { Award, Building2, ShieldCheck, Star } from 'lucide-react';
import { COMPANY_INFO } from '../data/mockData';

export const Stats: React.FC = () => {
  const stats = [
    {
      icon: Award,
      value: `${COMPANY_INFO.yearsInBusiness}+ Years`,
      label: 'Crafting Masonry in NJ',
      sublabel: 'Established & Local',
    },
    {
      icon: Building2,
      value: COMPANY_INFO.projectsCompleted,
      label: 'Completed Projects',
      sublabel: 'Residential & Commercial',
    },
    {
      icon: ShieldCheck,
      value: '10-Year',
      label: 'Workmanship Warranty',
      sublabel: 'Full Structural Backing',
    },
    {
      icon: Star,
      value: `${COMPANY_INFO.rating} / 5.0`,
      label: 'Google Review Rating',
      sublabel: `Based on ${COMPANY_INFO.reviewCount} Verified Clients`,
    },
  ];

  return (
    <section className="bg-slate-900 border-y border-slate-800/80 py-10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="flex flex-col items-center text-center p-4 rounded-2xl bg-slate-950/40 border border-slate-800/60 hover:border-amber-500/30 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-3 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-1">
                  {stat.value}
                </span>
                <span className="text-xs sm:text-sm font-bold text-slate-200">
                  {stat.label}
                </span>
                <span className="text-[11px] font-medium text-slate-400 mt-0.5">
                  {stat.sublabel}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
