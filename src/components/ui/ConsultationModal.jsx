'use client';

import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX } from 'react-icons/fi';
import { EASE_EXPO } from '../motion';
import LeadForm from './LeadForm';

/* The consultation dialog: closes on Escape and backdrop click, locks page
   scroll, keeps Tab inside, and returns focus to whatever opened it. */
export default function ConsultationModal({ isOpen, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const opener = document.activeElement;

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const items = [
        ...dialogRef.current.querySelectorAll('button, a[href], input, select, textarea'),
      ].filter((el) => el.tabIndex >= 0 && !el.disabled);
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      if (opener instanceof HTMLElement) opener.focus();
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        // data-lenis-prevent: let the wheel scroll the dialog, not the page.
        <div data-lenis-prevent className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
          <motion.div
            className="absolute inset-0 bg-espresso/50 backdrop-blur-[6px]"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE_EXPO }}
          />
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="consultation-title"
            className="relative max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-panel bg-paper p-6 shadow-deep md:p-10"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5, ease: EASE_EXPO }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close consultation form"
              className="absolute right-5 top-5 rounded-full border border-rule p-2.5 text-ink-muted transition-colors duration-400 hover:border-copper hover:text-copper"
            >
              <FiX className="h-4 w-4" />
            </button>
            <h2
              id="consultation-title"
              className="pr-12 font-display text-[2rem] leading-[1.05] tracking-display text-ink"
            >
              Book a free consultation
            </h2>
            <p className="mb-7 mt-3 text-sm leading-relaxed text-ink-muted">
              Tell us what you need and we will call you back within 24 hours.
            </p>
            <LeadForm autoFocus formName="consultation_modal" />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
