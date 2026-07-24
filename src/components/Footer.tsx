import React from 'react';
import { ShieldCheck, Phone, Mail, MapPin } from 'lucide-react';
import { COMPANY_INFO } from '../data/mockData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 pt-16 pb-24 sm:pb-16 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-900">
          
          {/* Company Brand info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl copper-gradient flex items-center justify-center text-slate-950 font-black text-lg">
                🧱
              </div>
              <span className="font-extrabold text-lg tracking-tight text-white">
                APEX <span className="copper-text-gradient">STONEWORK</span>
              </span>
            </div>

            <p className="text-slate-400 leading-relaxed max-w-sm">
              Premier masonry contractors specializing in custom stone patios, structural retaining walls, historical brick restoration, and chimney rebuilding across Northern New Jersey.
            </p>

            <div className="flex items-center gap-2 text-amber-400 font-semibold bg-slate-900 px-3.5 py-2 rounded-xl border border-slate-800 w-fit">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>{COMPANY_INFO.license} • Fully Insured</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-sm text-white mb-4">Core Services</h4>
            <ul className="space-y-2.5">
              <li><a href="#services" className="hover:text-amber-400 transition-colors">Flagstone & Stone Patios</a></li>
              <li><a href="#services" className="hover:text-amber-400 transition-colors">Brickwork & Tuckpointing</a></li>
              <li><a href="#services" className="hover:text-amber-400 transition-colors">Retaining Walls & Hardscaping</a></li>
              <li><a href="#services" className="hover:text-amber-400 transition-colors">Chimney Repair & Rebuilds</a></li>
              <li><a href="#services" className="hover:text-amber-400 transition-colors">Decorative Concrete & Stoops</a></li>
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-bold text-sm text-white mb-4">Quick Navigation</h4>
            <ul className="space-y-2.5">
              <li><a href="#transformations" className="hover:text-amber-400 transition-colors">Before & After Showcase</a></li>
              <li><a href="#portfolio" className="hover:text-amber-400 transition-colors">Featured Projects</a></li>
              <li><a href="#reviews" className="hover:text-amber-400 transition-colors">Client Reviews</a></li>
              <li><a href="#service-area" className="hover:text-amber-400 transition-colors">Local Service Area</a></li>
              <li><a href="#contact" className="hover:text-amber-400 transition-colors">Request Free Quote</a></li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <h4 className="font-bold text-sm text-white mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-500" />
                <a href={`tel:${COMPANY_INFO.phoneClean}`} className="text-white hover:text-amber-400 font-semibold">{COMPANY_INFO.phone}</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-amber-500" />
                <span>{COMPANY_INFO.email}</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-500 mt-0.5" />
                <span>{COMPANY_INFO.address}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© {new Date().getFullYear()} {COMPANY_INFO.name}. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-400">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400">Terms of Service</a>
            <a href="#" className="hover:text-slate-400">NJ HIC Licensing</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
