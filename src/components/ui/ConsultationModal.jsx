import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiCheckCircle, FiLoader, FiAlertCircle } from 'react-icons/fi';
import { EASE_EXPO } from '../motion';

const WEB3FORMS_KEY =
  import.meta.env.NEXT_PUBLIC_WEB3FORMS_KEY ||
  import.meta.env.VITE_WEB3FORMS_KEY ||
  '1a5378c0-90aa-4111-adff-00a47e24eeb9';
const WEB3FORMS_URL = 'https://api.web3forms.com/submit';

const EMPTY_FORM = {
  name: '',
  email: '',
  company: '',
  service: 'Custom Business Software',
  message: '',
};

const SERVICE_OPTIONS = [
  ['Custom Business Software', 'Custom Business Software / ERP / CRM'],
  ['AI & Business Automation', 'AI & Business Automation Agents'],
  ['Website & Web Application', 'Website & Web App Development'],
  ['E-Commerce Solutions', 'E-Commerce Platforms'],
  ['Mobile Application', 'Mobile Application (iOS / Android)'],
  ['Cloud & DevOps', 'Cloud Migration & DevOps'],
  ['Digital Growth', 'Digital Growth & SEO'],
];

const fieldClass =
  'w-full rounded-control border border-rule bg-canvas px-4 py-3 text-sm text-ink placeholder-ink-faint transition-colors duration-400 focus:border-copper focus:outline-none';
const labelClass = 'mb-2 block font-mono text-[11px] uppercase tracking-[0.12em] text-ink-soft';

/* ==========================================================================
   CONSULTATION MODAL

   The Web3Forms request body is unchanged from the working version. What
   changed around it: the dialog now animates in and out, closes on Escape and
   on backdrop click, locks page scroll while open, moves focus to the first
   field, and returns focus to whatever opened it. The leftover payload
   console.log debugging has been removed.
   ========================================================================== */

export default function ConsultationModal({ isOpen, onClose }) {
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('');
  const [formData, setFormData] = useState(EMPTY_FORM);
  const firstFieldRef = useRef(null);
  const restoreFocusRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    restoreFocusRef.current = document.activeElement;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    const focusTimer = setTimeout(() => firstFieldRef.current?.focus(), 120);

    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      clearTimeout(focusTimer);
      if (restoreFocusRef.current instanceof HTMLElement) restoreFocusRef.current.focus();
    };
  }, [isOpen, onClose]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    try {
      const response = await fetch(WEB3FORMS_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New Consultation Request — ${formData.service} | ${formData.name}`,
          from_name: 'Mohfasa IT Solutions Website',
          name: formData.name,
          email: formData.email,
          company: formData.company || 'Not provided',
          service: formData.service,
          message: formData.message || 'No additional details provided.',
          botcheck: '',
        }),
      });

      const resData = await response.json();

      if (response.ok && resData.success) {
        setStatus('success');
        setTimeout(() => {
          setStatus('idle');
          setFormData(EMPTY_FORM);
          onClose();
        }, 3000);
      } else {
        console.error('Web3Forms response error:', resData);
        setErrorMsg(resData?.message || 'Something went wrong. Please try again.');
        setStatus('error');
      }
    } catch (err) {
      console.error('Web3Forms network error:', err);
      setErrorMsg('Network error. Please check your connection and try again.');
      setStatus('error');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-espresso/40 backdrop-blur-[9px]"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE_EXPO }}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="consultation-modal-title"
            className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-panel border border-paper/55 bg-paper/75 p-7 shadow-glass backdrop-blur-[22px] backdrop-saturate-[1.3] md:p-10"
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.55, ease: EASE_EXPO }}
          >
            <button
              onClick={onClose}
              aria-label="Close consultation form"
              className="absolute right-5 top-5 rounded-full border border-rule p-2.5 text-ink-soft transition-colors duration-400 hover:border-copper hover:text-copper"
            >
              <FiX className="h-4 w-4" />
            </button>

            {status === 'success' ? (
              <div className="space-y-5 py-14 text-center">
                <FiCheckCircle className="mx-auto h-12 w-12 text-sage" />
                <h3 className="font-display text-3xl leading-tight tracking-display text-ink">
                  Consultation requested.
                </h3>
                <p className="mx-auto max-w-sm text-sm leading-relaxed text-ink-muted">
                  A senior technology strategist will contact you at{' '}
                  <span className="font-semibold text-copper">{formData.email}</span> within 24
                  hours.
                </p>
                <p className="font-mono text-[11px] text-ink-faint">
                  Check your spam folder if you do not see our reply.
                </p>
              </div>
            ) : (
              <>
                <div className="mb-8 pr-10">
                  <p className="eyebrow eyebrow-rule mb-5">Start your transformation</p>
                  <h3
                    id="consultation-modal-title"
                    className="font-display text-[2rem] leading-[1.05] tracking-display text-ink"
                  >
                    Book a free consultation
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    Tell us about your business challenges and we will draft a tailored technology
                    roadmap.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="consultation-name" className={labelClass}>
                      Full name *
                    </label>
                    <input
                      ref={firstFieldRef}
                      id="consultation-name"
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Sarah Jenkins"
                      value={formData.name}
                      onChange={handleChange}
                      className={fieldClass}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div>
                      <label htmlFor="consultation-email" className={labelClass}>
                        Work email *
                      </label>
                      <input
                        id="consultation-email"
                        type="email"
                        name="email"
                        required
                        placeholder="sarah@company.com"
                        value={formData.email}
                        onChange={handleChange}
                        className={fieldClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="consultation-company" className={labelClass}>
                        Company
                      </label>
                      <input
                        id="consultation-company"
                        type="text"
                        name="company"
                        placeholder="Apex Innovations"
                        value={formData.company}
                        onChange={handleChange}
                        className={fieldClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="consultation-service" className={labelClass}>
                      Primary interest
                    </label>
                    <select
                      id="consultation-service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className={fieldClass}
                    >
                      {SERVICE_OPTIONS.map(([value, label]) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="consultation-message" className={labelClass}>
                      Project overview
                    </label>
                    <textarea
                      id="consultation-message"
                      name="message"
                      rows="3"
                      placeholder="Briefly describe your objectives, timeframe, or operational pain points."
                      value={formData.message}
                      onChange={handleChange}
                      className={`${fieldClass} resize-none`}
                    />
                  </div>

                  {status === 'error' && (
                    <p
                      role="alert"
                      className="flex items-start gap-2.5 rounded-control border border-copper/25 bg-copper-wash px-4 py-3 text-xs text-copper"
                    >
                      <FiAlertCircle className="mt-px h-4 w-4 flex-shrink-0" />
                      <span>{errorMsg}</span>
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="flex w-full items-center justify-center gap-2.5 rounded-control bg-espresso py-4 text-sm font-semibold text-paper shadow-lift transition-colors duration-500 ease-expo hover:bg-copper disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {status === 'loading' ? (
                      <>
                        <FiLoader className="h-4 w-4 animate-spin" />
                        <span>Sending</span>
                      </>
                    ) : (
                      'Request free consultation'
                    )}
                  </button>

                  <p className="pt-1 text-center font-mono text-[11px] text-ink-faint">
                    NDA protected &nbsp;·&nbsp; No spam, ever &nbsp;·&nbsp; Reply within 24 hours
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
