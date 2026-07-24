import React from 'react';
import { Phone, Calculator } from 'lucide-react';
import { COMPANY_INFO } from '../data/mockData';

interface MobileBarProps {
  onOpenEstimator: () => void;
}

export const MobileBar: React.FC<MobileBarProps> = ({ onOpenEstimator }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-slate-950/95 backdrop-blur-xl border-t border-slate-800 p-3 shadow-2xl">
      <div className="grid grid-cols-2 gap-2">
        <a
          href={`tel:${COMPANY_INFO.phoneClean}`}
          className="flex items-center justify-center gap-2 bg-slate-900 border border-slate-800 text-white font-bold text-xs py-3 rounded-xl"
        >
          <Phone className="w-4 h-4 text-amber-500" />
          <span>Call Now</span>
        </a>

        <button
          onClick={onOpenEstimator}
          className="copper-gradient text-slate-950 font-black text-xs py-3 rounded-xl flex items-center justify-center gap-1.5 shadow-lg shadow-amber-500/20"
        >
          <Calculator className="w-4 h-4" />
          <span>Get Estimate</span>
        </button>
      </div>
    </div>
  );
};
