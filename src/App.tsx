import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AdBookingHub } from './components/AdBookingHub';
import { PillarsSection } from './components/PillarsSection';
import { InteractiveTreatmentShowcase } from './components/InteractiveTreatmentShowcase';
import { JourneySection } from './components/JourneySection';
import { ResultsStageSection, DoctorsSection } from './components/ResultsAndDoctorsSection';
import { HappyClientsGallerySection } from './components/HappyClientsGallerySection';
import { FaqAndLocationFooter } from './components/FaqAndLocationFooter';
import type { TreatmentPillarId } from './data/neoskinData';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activePillar, setActivePillar] = useState<'all' | TreatmentPillarId>('skin');
  const [selectedTreatment, setSelectedTreatment] = useState('10-in-1 HydraFacial @ ₹999');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      const onScrollFallback = () => {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        setScrollProgress(docHeight > 0 ? window.scrollY / docHeight : 0);
      };
      window.addEventListener('scroll', onScrollFallback, { passive: true });
      return () => window.removeEventListener('scroll', onScrollFallback);
    }

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', (instance: Lenis) => {
      ScrollTrigger.update();
      setScrollProgress(instance.progress ?? 0);
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToSection = (id: string) => {
    if (id === 'hero') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const el = document.getElementById(id);
    if (!el) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -74 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectPillar = (pillar: TreatmentPillarId) => {
    setActivePillar(pillar);
    scrollToSection('treatments-directory');
  };

  const handleBookTreatment = (treatmentTitle?: string) => {
    if (treatmentTitle) {
      setSelectedTreatment(treatmentTitle);
    }
    scrollToSection('booking');
  };

  return (
    <div className="min-h-screen bg-white text-[#222327]">
      <Preloader onComplete={() => ScrollTrigger.refresh()} />
      <Navbar scrollProgress={scrollProgress} onNavigate={scrollToSection} />

      <main id="main-content">
        <HeroSection
          onBookClick={handleBookTreatment}
          onExploreTreatments={() => scrollToSection('treatments-directory')}
        />
        <AdBookingHub
          selectedTreatment={selectedTreatment}
          onSelectTreatment={setSelectedTreatment}
        />
        <PillarsSection onSelectPillar={handleSelectPillar} />
        <InteractiveTreatmentShowcase
          activePillar={activePillar}
          onChangePillar={setActivePillar}
          onBookTreatment={handleBookTreatment}
        />
        <JourneySection onBookClick={() => handleBookTreatment()} />
        <ResultsStageSection onExploreGallery={() => scrollToSection('happy-clients')} />
        <HappyClientsGallerySection onBookTreatment={handleBookTreatment} />
        <DoctorsSection />
        <FaqAndLocationFooter
          onJumpToBooking={() => scrollToSection('booking')}
          onScrollTop={() => scrollToSection('hero')}
        />
      </main>
    </div>
  );
}
