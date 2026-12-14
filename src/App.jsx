import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import SEOHead from './components/seo/SEOHead';

// UI utility components
import Preloader from './components/ui/Preloader';
import ScrollProgress from './components/ui/ScrollProgress';
import ScrollToTop from './components/ui/ScrollToTop';
import ConsultationModal from './components/ui/ConsultationModal';

// Landing page sections
import Navbar from './components/sections/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Services from './components/sections/Services';
import WhyChooseUs from './components/sections/WhyChooseUs';
import Process from './components/sections/Process';
import FeaturedWork from './components/sections/FeaturedWork';
import TechMarquee from './components/sections/TechMarquee';
import Statistics from './components/sections/Statistics';
import Testimonials from './components/sections/Testimonials';
import Leadership from './components/sections/Leadership';
import CTA from './components/sections/CTA';
import Footer from './components/sections/Footer';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis;
    let rafId;

    // Smooth scroll is a motion feature: it is not initialised at all when the
    // viewer has asked for less motion.
    if (!prefersReduced) {
      lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.8,
    });

      const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
      rafId = requestAnimationFrame(raf);
    }

    const timer = setTimeout(() => setIsLoading(false), prefersReduced ? 0 : 1700);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (lenis) lenis.destroy();
      clearTimeout(timer);
    };
  }, []);

  const openConsultation = () => setIsConsultationOpen(true);
  const closeConsultation = () => setIsConsultationOpen(false);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-canvas text-ink">
      <SEOHead />

      {/* The single texture layer: film grain on cream. */}
      <div className="grain-overlay" aria-hidden="true" />

      <ScrollProgress />
      <Preloader isLoading={isLoading} />

      <ConsultationModal isOpen={isConsultationOpen} onClose={closeConsultation} />

      <Navbar onOpenConsultation={openConsultation} />

      <main className="relative z-10">
        <Hero onOpenConsultation={openConsultation} ready={!isLoading} />
        <About />
        <Services onOpenConsultation={openConsultation} />
        <WhyChooseUs />
        <Process />
        <FeaturedWork onOpenConsultation={openConsultation} />
        <TechMarquee />
        <Statistics />
        <Testimonials />
        <Leadership />
        <CTA onOpenConsultation={openConsultation} />
      </main>

      <Footer />

      <ScrollToTop />
    </div>
  );
}
