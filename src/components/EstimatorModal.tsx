import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Upload, ArrowRight, ArrowLeft, ShieldCheck, Sparkles } from 'lucide-react';
import { SERVICES, COMPANY_INFO } from '../data/mockData';
import { EstimatorState } from '../types';

interface EstimatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServiceId?: string;
}

export const EstimatorModal: React.FC<EstimatorModalProps> = ({
  isOpen,
  onClose,
  initialServiceId,
}) => {
  const [form, setForm] = useState<EstimatorState>({
    step: 1,
    projectType: initialServiceId || 'stonework-patios',
    projectScope: 'medium',
    approxDimensions: '250 - 500 sq ft',
    timeline: 'Within 2-4 weeks',
    photoUploaded: false,
    fullName: '',
    phone: '',
    email: '',
    zipCode: '',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialServiceId) {
      setForm((prev) => ({ ...prev, projectType: initialServiceId }));
    }
  }, [initialServiceId]);

  if (!isOpen) return null;

  const handleNext = () => {
    setForm((prev) => ({ ...prev, step: prev.step + 1 }));
  };

  const handlePrev = () => {
    setForm((prev) => ({ ...prev, step: prev.step - 1 }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setForm({
      step: 1,
      projectType: 'stonework-patios',
      projectScope: 'medium',
      approxDimensions: '250 - 500 sq ft',
      timeline: 'Within 2-4 weeks',
      photoUploaded: false,
      fullName: '',
      phone: '',
      email: '',
      zipCode: '',
      notes: '',
    });
    onClose();
  };

  // Rough estimation calculation preview
  const getEstimatedRange = () => {
    let base = 2500;
    if (form.projectType === 'stonework-patios') base = 4800;
    if (form.projectType === 'retaining-walls') base = 3900;
    if (form.projectType === 'brick-tuckpointing') base = 2800;
    if (form.projectType === 'chimney-restoration') base = 2200;

    let multiplier = 1;
    if (form.approxDimensions.includes('500 - 1,000')) multiplier = 1.8;
    if (form.approxDimensions.includes('1,000+')) multiplier = 2.7;

    const low = Math.round(base * multiplier);
    const high = Math.round(low * 1.35);

    return `$${low.toLocaleString()} - $${high.toLocaleString()}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto">
      <div className="glass-panel rounded-3xl max-w-2xl w-full p-6 sm:p-8 relative border-slate-700 shadow-2xl my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close quote estimator"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          /* Confirmation Screen */
          <div className="py-8 text-center animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-2xl copper-gradient flex items-center justify-center text-slate-950 mx-auto mb-6 shadow-xl shadow-amber-500/30">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            
            <h3 className="text-2xl sm:text-3xl font-black text-white mb-2">
              Estimate Request Received!
            </h3>
            <p className="text-slate-300 text-sm max-w-md mx-auto mb-6">
              Thank you <strong className="text-amber-400">{form.fullName}</strong>. Our senior estimator has received your project details and photo request.
            </p>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 max-w-md mx-auto mb-8 text-left text-xs space-y-2">
              <div className="flex justify-between text-slate-400">
                <span>Preliminary Estimate Range:</span>
                <strong className="text-amber-400 font-bold">{getEstimatedRange()}</strong>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Service Type:</span>
                <strong className="text-slate-200">{SERVICES.find(s => s.id === form.projectType)?.title || 'Masonry Work'}</strong>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Zip Code:</span>
                <strong className="text-slate-200">{form.zipCode}</strong>
              </div>
            </div>

            <p className="text-xs text-slate-400 mb-6">
              📞 We will call you shortly at <strong className="text-white">{form.phone}</strong> to confirm site measurement options.
            </p>

            <button
              onClick={handleReset}
              className="copper-gradient text-slate-950 font-extrabold px-8 py-3 rounded-xl shadow-lg shadow-amber-500/20"
            >
              Done
            </button>
          </div>
        ) : (
          /* Multi-step Form */
          <div>
            
            {/* Header & Step Indicator */}
            <div className="mb-6">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-widest mb-1">
                <Sparkles className="w-4 h-4" />
                <span>Free Estimate Estimator</span>
              </div>
              <h2 className="text-2xl font-black text-white">
                {form.step === 1 && 'Select Your Masonry Project'}
                {form.step === 2 && 'Project Scope & Photo Upload'}
                {form.step === 3 && 'Contact Info & Estimate Summary'}
              </h2>

              {/* Progress Bar */}
              <div className="flex items-center gap-2 mt-4">
                {[1, 2, 3].map((s) => (
                  <div
                    key={s}
                    className={`h-2 flex-1 rounded-full transition-all ${
                      s <= form.step ? 'copper-gradient shadow-sm shadow-amber-500/50' : 'bg-slate-800'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Form Content */}
            <form onSubmit={handleSubmit}>
              
              {/* STEP 1: Select Service */}
              {form.step === 1 && (
                <div className="space-y-4">
                  <label className="block text-xs font-semibold text-slate-300">
                    Select Primary Service Type:
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {SERVICES.map((s) => (
                      <div
                        key={s.id}
                        onClick={() => setForm((prev) => ({ ...prev, projectType: s.id }))}
                        className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                          form.projectType === s.id
                            ? 'bg-amber-500/10 border-amber-500 text-white shadow-lg shadow-amber-500/10'
                            : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold text-sm text-white">{s.title}</span>
                          {form.projectType === s.id && (
                            <CheckCircle2 className="w-4 h-4 text-amber-500" />
                          )}
                        </div>
                        <p className="text-xs text-slate-400 line-clamp-2">{s.shortDesc}</p>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={handleNext}
                      className="copper-gradient text-slate-950 font-bold px-6 py-3 rounded-xl flex items-center gap-2 shadow-lg shadow-amber-500/20"
                    >
                      <span>Next: Scope & Photos</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: Scope & Photos */}
              {form.step === 2 && (
                <div className="space-y-5">
                  
                  {/* Dimensions dropdown */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">
                      Approximate Project Size / Area:
                    </label>
                    <select
                      value={form.approxDimensions}
                      onChange={(e) => setForm((prev) => ({ ...prev, approxDimensions: e.target.value }))}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:border-amber-500 focus:outline-none"
                    >
                      <option value="Under 250 sq ft">Under 250 sq ft (Small Repair / Stoop / Steps)</option>
                      <option value="250 - 500 sq ft">250 - 500 sq ft (Medium Patio / Chimney / Wall)</option>
                      <option value="500 - 1,000 sq ft">500 - 1,000 sq ft (Large Patio / Full Restoration)</option>
                      <option value="1,000+ sq ft">1,000+ sq ft (Commercial / Multi-Tier Hardscaping)</option>
                    </select>
                  </div>

                  {/* Timeline */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">
                      Target Completion Timeline:
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {['Immediately / Urgent', 'Within 2-4 weeks', 'Planning / Flexible'].map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setForm((prev) => ({ ...prev, timeline: t }))}
                          className={`p-3 rounded-xl border text-xs font-semibold text-center transition-all ${
                            form.timeline === t
                              ? 'bg-amber-500/10 border-amber-500 text-amber-300'
                              : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Photo Upload Simulator */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">
                      Upload Site / Existing Structure Photo (Optional):
                    </label>
                    <div
                      onClick={() => setForm((prev) => ({ ...prev, photoUploaded: true, photoName: 'site_photo_sample.jpg' }))}
                      className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all ${
                        form.photoUploaded
                          ? 'border-amber-500 bg-amber-500/10'
                          : 'border-slate-800 hover:border-slate-700 bg-slate-900/50'
                      }`}
                    >
                      <Upload className="w-8 h-8 text-amber-500 mx-auto mb-2" />
                      {form.photoUploaded ? (
                        <div>
                          <p className="text-xs font-bold text-amber-400">✓ Photo Attached: {form.photoName}</p>
                          <p className="text-[11px] text-slate-400">Click to change file</p>
                        </div>
                      ) : (
                        <div>
                          <p className="text-xs font-bold text-slate-200">Tap to upload photos of damaged area</p>
                          <p className="text-[11px] text-slate-400">JPG, PNG, or HEIC up to 10MB</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Range Estimate preview banner */}
                  <div className="bg-slate-900 p-3.5 rounded-xl border border-slate-800 flex items-center justify-between">
                    <span className="text-xs text-slate-400">Calculated Range Estimate:</span>
                    <span className="text-base font-extrabold copper-text-gradient">{getEstimatedRange()}</span>
                  </div>

                  <div className="pt-4 flex justify-between">
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="px-5 py-2.5 rounded-xl bg-slate-900 text-slate-300 text-xs font-bold border border-slate-800 flex items-center gap-1.5"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="copper-gradient text-slate-950 font-bold px-6 py-2.5 rounded-xl flex items-center gap-2 text-xs shadow-lg shadow-amber-500/20"
                    >
                      <span>Continue to Contact</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: Contact Info & Summary */}
              {form.step === 3 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={form.fullName}
                        onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="(201) 555-0199"
                        value={form.phone}
                        onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        placeholder="john@example.com"
                        value={form.email}
                        onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Property Zip Code *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="07093"
                        value={form.zipCode}
                        onChange={(e) => setForm((prev) => ({ ...prev, zipCode: e.target.value }))}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Project Notes / Specific Requirements:
                    </label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Back patio flagstone has cracked joints; need estimate for repointing and power washing..."
                      value={form.notes}
                      onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
                    />
                  </div>

                  <div className="pt-2 flex justify-between items-center">
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="px-4 py-2 rounded-xl bg-slate-900 text-slate-300 text-xs font-bold border border-slate-800 flex items-center gap-1.5"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                    <button
                      type="submit"
                      className="copper-gradient text-slate-950 font-black px-8 py-3 rounded-xl text-sm shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40"
                    >
                      Submit Estimate Request
                    </button>
                  </div>

                  <div className="flex items-center justify-center gap-2 pt-2 text-[11px] text-slate-400">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Free on-site written quote • No obligation • {COMPANY_INFO.license}</span>
                  </div>

                </div>
              )}

            </form>

          </div>
        )}

      </div>
    </div>
  );
};
