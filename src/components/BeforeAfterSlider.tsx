import React, { useState, useRef, useCallback } from 'react';
import { BEFORE_AFTER_PROJECTS } from '../data/mockData';
import { ArrowLeftRight, MapPin, Clock, ArrowRight } from 'lucide-react';

interface BeforeAfterSliderProps {
  onOpenEstimator: () => void;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({ onOpenEstimator }) => {
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const isDragging = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeProject = BEFORE_AFTER_PROJECTS[activeProjectIdx];

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 5) percentage = 5;
    if (percentage > 95) percentage = 95;
    setSliderPosition(percentage);
  }, []);

  const handleMouseDown = () => {
    isDragging.current = true;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging.current) return;
    handleMove(e.touches[0].clientX);
  };

  return (
    <section id="transformations" className="py-24 bg-slate-900 border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-4">
            Visual Proof of Quality
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-6">
            Real Property <span className="copper-text-gradient">Transformations</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Drag the interactive slider to compare crumbling, dangerous structures with our finished masonry restoration work.
          </p>
        </div>

        {/* Project Tabs Selector */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          {BEFORE_AFTER_PROJECTS.map((proj, idx) => (
            <button
              key={proj.id}
              onClick={() => {
                setActiveProjectIdx(idx);
                setSliderPosition(50);
              }}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeProjectIdx === idx
                  ? 'copper-gradient text-slate-950 shadow-lg shadow-amber-500/20'
                  : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
              }`}
            >
              <span>{proj.title.split(' ')[0]} {proj.title.split(' ')[1]}</span>
              <span className="ml-1 text-[11px] opacity-80">({proj.category})</span>
            </button>
          ))}
        </div>

        {/* Interactive Image Slider */}
        <div className="max-w-5xl mx-auto">
          <div className="glass-panel p-4 sm:p-6 rounded-3xl border-slate-800 shadow-2xl">
            
            {/* Slider Viewport */}
            <div
              ref={containerRef}
              onMouseDown={handleMouseDown}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onMouseMove={handleMouseMove}
              onTouchStart={handleMouseDown}
              onTouchEnd={handleMouseUp}
              onTouchMove={handleTouchMove}
              className="relative h-[350px] sm:h-[480px] w-full rounded-2xl overflow-hidden cursor-ew-resize select-none border border-slate-800"
            >
              {/* After Image (Base) */}
              <img
                src={activeProject.afterImage}
                alt="After Masonry Restoration"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />
              <div className="absolute top-4 right-4 bg-amber-500 text-slate-950 text-xs font-extrabold px-3 py-1.5 rounded-lg shadow-lg z-10">
                AFTER: Restored Apex Stonework
              </div>

              {/* Before Image (Clipped Overlay) */}
              <div
                className="absolute inset-y-0 left-0 overflow-hidden pointer-events-none"
                style={{ width: `${sliderPosition}%` }}
              >
                <img
                  src={activeProject.beforeImage}
                  alt="Before Masonry Repair"
                  className="absolute inset-0 w-full h-full object-cover max-w-none"
                  style={{ width: containerRef.current?.offsetWidth || '100%' }}
                />
                <div className="absolute top-4 left-4 bg-slate-950/90 text-slate-300 text-xs font-bold px-3 py-1.5 rounded-lg border border-slate-800 shadow-lg z-10">
                  BEFORE: Damaged Structure
                </div>
              </div>

              {/* Slider Handle Divider */}
              <div
                className="absolute inset-y-0 w-1 bg-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.8)] z-20 pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full copper-gradient text-slate-950 flex items-center justify-center shadow-xl shadow-amber-500/40 border-2 border-slate-950">
                  <ArrowLeftRight className="w-5 h-5" />
                </div>
              </div>
            </div>

            {/* Project Details Footer */}
            <div className="mt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-4 border-t border-slate-800">
              <div>
                <h3 className="text-lg font-bold text-white mb-1">
                  {activeProject.title}
                </h3>
                <p className="text-xs text-slate-300 max-w-2xl">
                  {activeProject.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-400">
                <span className="flex items-center gap-1 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
                  <MapPin className="w-3.5 h-3.5 text-amber-500" />
                  {activeProject.location}
                </span>
                <span className="flex items-center gap-1 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
                  <Clock className="w-3.5 h-3.5 text-amber-500" />
                  Time to Complete: {activeProject.completionTime}
                </span>
                <button
                  onClick={onOpenEstimator}
                  className="copper-gradient text-slate-950 font-bold px-4 py-2 rounded-lg shadow-md hover:shadow-amber-500/30 transition-all flex items-center gap-1.5 ml-auto"
                >
                  <span>Request Similar Project</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
