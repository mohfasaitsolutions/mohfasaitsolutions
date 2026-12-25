'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { FaWhatsapp } from 'react-icons/fa6';
import { SITE } from '@/lib/site';
import { trackContactClicks } from '@/lib/analytics';
import { rememberLanding } from '@/lib/lead';
import { useReducedMotion } from '../motion';
import Navbar from '../sections/Navbar';
import Footer from '../sections/Footer';
import ScrollProgress from '../ui/ScrollProgress';
import ScrollToTop from '../ui/ScrollToTop';
import { ConsultationProvider } from './Consultation';
import MobileBar from './MobileBar';
import CookieConsent from './CookieConsent';

/* Everything that surrounds a page. Page content is passed through as children,
   so it stays server-rendered. */
export default function SiteShell({ children }) {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const lenisRef = useRef(null);

  useEffect(() => rememberLanding(), []);
  useEffect(() => trackContactClicks(), []);

  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 1.8,
      autoRaf: true,
    });
    lenisRef.current = lenis;
    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduced]);

  // Next resets the scroll position on navigation. Without this, Lenis would
  // carry on towards the target it had on the previous page.
  useEffect(() => {
    if (!window.location.hash) lenisRef.current?.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  return (
    <ConsultationProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[10001] focus:rounded-control focus:bg-espresso focus:px-5 focus:py-3 focus:text-sm focus:text-paper"
      >
        Skip to content
      </a>
      <div className="grain-overlay" aria-hidden="true" />
      <ScrollProgress />
      <Navbar />
      <main id="main" className="relative z-10">
        {children}
      </main>
      <Footer />
      <ScrollToTop />
      <MobileBar />
      <CookieConsent />
      <a
        href={SITE.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message us on WhatsApp"
        className="fixed bottom-5 right-5 z-50 hidden h-14 w-14 items-center justify-center rounded-full bg-espresso text-paper shadow-lift transition-colors duration-500 ease-expo hover:bg-copper active:translate-y-px md:right-7 md:flex"
      >
        <FaWhatsapp className="h-6 w-6" />
      </a>
    </ConsultationProvider>
  );
}
