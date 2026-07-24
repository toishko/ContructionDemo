import React, { useState, useEffect } from 'react';
import { Phone, ShieldCheck, Menu, X, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/mockData';

interface NavbarProps {
  onOpenEstimator: (serviceId?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenEstimator }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80 py-3 shadow-2xl shadow-slate-950/50'
          : 'bg-gradient-to-b from-slate-950/90 via-slate-950/50 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl copper-gradient flex items-center justify-center text-slate-950 font-black text-xl shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform">
              🧱
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg sm:text-xl tracking-tight text-white flex items-center gap-1.5">
                APEX <span className="copper-text-gradient font-black">STONEWORK</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold -mt-1">
                & Masonry Contractors
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#services" className="hover:text-amber-400 transition-colors">
              Services
            </a>
            <a href="#transformations" className="hover:text-amber-400 transition-colors">
              Before & After
            </a>
            <a href="#portfolio" className="hover:text-amber-400 transition-colors">
              Portfolio
            </a>
            <a href="#reviews" className="hover:text-amber-400 transition-colors">
              Reviews
            </a>
            <a href="#service-area" className="hover:text-amber-400 transition-colors">
              Service Area
            </a>
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-4">
            <a
              href={`tel:${COMPANY_INFO.phoneClean}`}
              className="flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white bg-slate-900/80 px-3.5 py-2 rounded-xl border border-slate-800 hover:border-slate-700 transition-all"
            >
              <Phone className="w-3.5 h-3.5 text-amber-500" />
              <span>{COMPANY_INFO.phone}</span>
            </a>

            <button
              onClick={() => onOpenEstimator()}
              className="copper-gradient hover:opacity-95 text-slate-950 text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 flex items-center gap-2 transition-all transform hover:-translate-y-0.5"
            >
              <span>Free Estimate</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={() => onOpenEstimator()}
              className="copper-gradient text-slate-950 text-xs font-bold px-3 py-1.5 rounded-lg shadow-md shadow-amber-500/20"
            >
              Estimate
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Slide-down Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-slate-950/95 backdrop-blur-xl border-b border-slate-800 px-4 py-6 mt-3 flex flex-col gap-4 animate-in slide-in-from-top duration-200">
          <div className="flex items-center gap-2 text-xs text-amber-400 font-semibold mb-2">
            <ShieldCheck className="w-4 h-4 text-amber-500" />
            <span>{COMPANY_INFO.license}</span>
          </div>
          <a
            href="#services"
            onClick={() => setMobileMenuOpen(false)}
            className="text-slate-200 hover:text-amber-400 py-1 font-medium text-base"
          >
            Services
          </a>
          <a
            href="#transformations"
            onClick={() => setMobileMenuOpen(false)}
            className="text-slate-200 hover:text-amber-400 py-1 font-medium text-base"
          >
            Before & After
          </a>
          <a
            href="#portfolio"
            onClick={() => setMobileMenuOpen(false)}
            className="text-slate-200 hover:text-amber-400 py-1 font-medium text-base"
          >
            Portfolio
          </a>
          <a
            href="#reviews"
            onClick={() => setMobileMenuOpen(false)}
            className="text-slate-200 hover:text-amber-400 py-1 font-medium text-base"
          >
            Reviews
          </a>
          <a
            href="#service-area"
            onClick={() => setMobileMenuOpen(false)}
            className="text-slate-200 hover:text-amber-400 py-1 font-medium text-base"
          >
            Service Area
          </a>

          <div className="pt-4 border-t border-slate-800 flex flex-col gap-3">
            <a
              href={`tel:${COMPANY_INFO.phoneClean}`}
              className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white font-bold py-3 rounded-xl border border-slate-800"
            >
              <Phone className="w-4 h-4 text-amber-500" />
              <span>Call {COMPANY_INFO.phone}</span>
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEstimator();
              }}
              className="w-full copper-gradient text-slate-950 font-extrabold py-3 rounded-xl shadow-lg shadow-amber-500/20 text-center"
            >
              Request Free Estimate
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
