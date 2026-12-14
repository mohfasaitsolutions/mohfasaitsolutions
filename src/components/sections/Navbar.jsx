import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { FiMenu, FiX, FiArrowUpRight } from 'react-icons/fi';
import LogoMohfasa from '../ui/LogoMohfasa';
import { EASE_EXPO } from '../motion';

const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'Services', href: '#services' },
  { name: 'Solutions', href: '#solutions' },
  { name: 'Portfolio', href: '#portfolio' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
];

/* ==========================================================================
   NAVBAR — a floating panel, not a bar glued to the viewport edge.

   At the top of the page the nav is transparent and spread wide. On scroll it
   contracts into a detached rounded panel with a warm hairline, held clear of
   the top edge. The active-section marker is a shared-layout pill, so it
   slides between links rather than cutting.
   ========================================================================== */

export default function Navbar({ onOpenConsultation }) {
  const [condensed, setCondensed] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const reduced = useReducedMotion();
  const frame = useRef(0);

  useEffect(() => {
    // Scroll work is coalesced into one rAF tick; the previous build ran the
    // full section-offset sweep on every raw scroll event.
    const onScroll = () => {
      if (frame.current) return;
      frame.current = requestAnimationFrame(() => {
        frame.current = 0;
        setCondensed(window.scrollY > 40);

        const probe = window.scrollY + window.innerHeight * 0.35;
        for (const link of NAV_LINKS) {
          const el = document.getElementById(link.href.slice(1));
          if (!el) continue;
          if (probe >= el.offsetTop && probe < el.offsetTop + el.offsetHeight) {
            setActiveSection(link.href.slice(1));
            break;
          }
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame.current) cancelAnimationFrame(frame.current);
      frame.current = 0; // otherwise a remount (StrictMode) never schedules again
    };
  }, []);

  // Close the drawer on Escape, and lock the page behind it.
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e) => e.key === 'Escape' && setMobileOpen(false);
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header role="banner" className="fixed inset-x-0 top-0 z-[100]">
      <motion.div
        className="mx-auto px-4 md:px-8"
        initial={false}
        animate={{ paddingTop: condensed ? 14 : 28 }}
        transition={{ duration: 0.7, ease: EASE_EXPO }}
      >
        <motion.div
          className="mx-auto flex items-center justify-between gap-6"
          initial={false}
          animate={{
            maxWidth: condensed ? 1120 : 1408,
            paddingLeft: condensed ? 20 : 8,
            paddingRight: condensed ? 12 : 8,
            paddingTop: condensed ? 10 : 4,
            paddingBottom: condensed ? 10 : 4,
            backgroundColor: condensed ? 'rgba(252,250,246,0.82)' : 'rgba(252,250,246,0)',
            borderColor: condensed ? 'rgba(27,23,20,0.10)' : 'rgba(27,23,20,0)',
            boxShadow: condensed
              ? '0 2px 4px rgba(27,23,20,.04), 0 20px 44px -14px rgba(27,23,20,.13)'
              : '0 0px 0px rgba(27,23,20,0), 0 0px 0px rgba(27,23,20,0)',
          }}
          transition={{ duration: 0.7, ease: EASE_EXPO }}
          style={{
            borderWidth: 1,
            borderRadius: 999,
            // Autoprefixer only rewrites stylesheets, so this inline blur
            // carries its own -webkit- prefix for Safari 17 and below.
            WebkitBackdropFilter: 'blur(14px)',
            backdropFilter: 'blur(14px)',
          }}
        >
          <a href="#home" aria-label="Mohfasa IT Solutions, home">
            <LogoMohfasa />
          </a>

          {/* Desktop links */}
          <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-400 ease-expo ${
                    isActive ? 'text-ink' : 'text-ink-soft hover:text-ink'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-full bg-copper-wash ring-1 ring-copper/20"
                      transition={
                        reduced
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 38, mass: 0.6 }
                      }
                    />
                  )}
                  <span className="relative">{link.name}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={onOpenConsultation}
              className="group hidden items-center gap-2 rounded-full bg-espresso px-5 py-2.5 text-[13px] font-semibold text-paper transition-all duration-500 ease-expo hover:bg-copper lg:inline-flex"
            >
              <span>Book a consultation</span>
              <FiArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="rounded-full border border-rule bg-paper/70 p-3 text-ink transition-colors duration-400 hover:border-copper hover:text-copper lg:hidden"
            >
              {mobileOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
            </button>
          </div>
        </motion.div>
      </motion.div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 top-0 z-[-1] bg-canvas/95 px-6 pb-10 pt-28 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5, ease: EASE_EXPO }}
          >
            <nav className="flex flex-col">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-rule-soft py-5 font-display text-3xl text-ink transition-colors duration-400 hover:text-copper"
                  initial={reduced ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.06 * i, ease: EASE_EXPO }}
                >
                  {link.name}
                </motion.a>
              ))}
            </nav>

            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenConsultation();
              }}
              className="mt-10 w-full rounded-control bg-espresso px-6 py-4 text-sm font-semibold text-paper"
            >
              Book a free consultation
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
