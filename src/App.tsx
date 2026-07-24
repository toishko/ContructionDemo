import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Stats } from './components/Stats';
import { Services } from './components/Services';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { Portfolio } from './components/Portfolio';
import { Testimonials } from './components/Testimonials';
import { ServiceArea } from './components/ServiceArea';
import { ContactSection } from './components/ContactSection';
import { MobileBar } from './components/MobileBar';
import { Footer } from './components/Footer';
import { EstimatorModal } from './components/EstimatorModal';

export function App() {
  const [isEstimatorOpen, setIsEstimatorOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>(undefined);

  const handleOpenEstimator = (serviceId?: string) => {
    setSelectedServiceId(serviceId);
    setIsEstimatorOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-amber-500 selection:text-slate-950">
      
      {/* Sticky Header */}
      <Navbar onOpenEstimator={handleOpenEstimator} />

      {/* Main Content Sections */}
      <main>
        <Hero onOpenEstimator={handleOpenEstimator} />
        <Stats />
        <Services onOpenEstimator={handleOpenEstimator} />
        <BeforeAfterSlider onOpenEstimator={() => handleOpenEstimator()} />
        <Portfolio onOpenEstimator={() => handleOpenEstimator()} />
        <Testimonials />
        <ServiceArea />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Sticky Mobile CTAs */}
      <MobileBar onOpenEstimator={() => handleOpenEstimator()} />

      {/* Interactive Estimator Modal */}
      <EstimatorModal
        isOpen={isEstimatorOpen}
        onClose={() => setIsEstimatorOpen(false)}
        initialServiceId={selectedServiceId}
      />
    </div>
  );
}

export default App;
