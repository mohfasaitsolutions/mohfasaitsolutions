'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiCheck, FiMail, FiPhone, FiMapPin, FiLoader } from 'react-icons/fi';
import { FaLinkedinIn, FaInstagram } from 'react-icons/fa6';
import Link from 'next/link';
import { NAV_LINKS, SITE } from '@/lib/site';
import { sendToWeb3Forms } from '@/lib/lead';
import { SERVICES } from '@/content/services';
import { LOCATIONS } from '@/content/locations';
import { OPEN_CONSENT_EVENT } from '@/lib/consent';
import LogoMohfasa from '../ui/LogoMohfasa';
import { EASE_EXPO, useReducedMotion } from '../motion';

const SOCIALS = [
  { icon: FaLinkedinIn, href: SITE.linkedin, label: 'LinkedIn' },
  { icon: FaInstagram, href: SITE.instagram, label: 'Instagram' },
];

const LINK = 'text-paper/65 transition-colors duration-400 hover:text-paper';

/* ==========================================================================
   FOOTER — continues the espresso ground the CTA opened, so the page closes
   on one dark block instead of reverting to cream for a final grid.

   The oversized wordmark at the base rises out of a clip as it enters: the
   last piece of motion on the page, and the only place the brand is set at
   display scale.
   ========================================================================== */

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | done | error
  const reduced = useReducedMotion();

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email || status === 'sending') return;
    setStatus('sending');

    try {
      await sendToWeb3Forms({
        subject: `New newsletter subscription: ${email}`,
        email,
        message: `User subscribed to Tech Insights newsletter with email: ${email}`,
      });
      setStatus('done');
      setEmail('');
      setTimeout(() => setStatus('idle'), 4500);
    } catch (err) {
      console.error('Newsletter error:', err);
      setStatus('error');
    }
  };

  return (
    <footer
      role="contentinfo"
      className="relative overflow-hidden bg-espresso pb-[4.5rem] pt-14 text-paper/60 md:pb-0 md:pt-24"
    >
      <div className="mx-auto max-w-[88rem] px-6 md:px-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:gap-x-12 md:gap-y-14 lg:grid-cols-12">
          {/* Brand */}
          <div className="col-span-2 space-y-5 md:col-span-1 md:space-y-6 lg:col-span-4">
            <Link href="/" aria-label="Mohfasa IT Solutions, home" className="inline-block">
              <LogoMohfasa tone="light" />
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-paper/55">
              Mohfasa IT Solutions is a custom software development company helping businesses in
              India, Dubai, the UK and the USA digitise, automate and scale with high-performance
              software.
            </p>

            <p className="hidden font-display text-lg italic text-paper/85 md:block">
              Build faster with Mohfasa.
            </p>

            <div className="flex items-center gap-2 pt-1">
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-paper/15 p-3 text-paper/70 transition-colors duration-500 ease-expo hover:border-copper hover:text-copper"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <nav className="lg:col-span-2" aria-label="Footer navigation">
            <h2 className="text-sm font-semibold text-paper">Company</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={LINK}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className="mt-9 text-sm font-semibold text-paper">Locations</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {LOCATIONS.map((item) => (
                <li key={item.slug}>
                  <Link href={`/locations/${item.slug}`} className={LINK}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-paper">Services</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {SERVICES.map((item) => (
                <li key={item.slug}>
                  <Link href={`/services/${item.slug}`} className={LINK}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter + contact */}
          <div className="col-span-2 md:col-span-1 lg:col-span-3">
            <h2 className="text-sm font-semibold text-paper">Tech insights</h2>
            <p className="mt-3 text-sm leading-relaxed text-paper/55 md:mt-6">
              Monthly briefings on AI automation and digital growth strategy.
            </p>

            <form onSubmit={handleSubscribe} className="mt-5">
              <label htmlFor="footer-email" className="sr-only">
                Work email address
              </label>
              <div className="relative">
                <input
                  id="footer-email"
                  type="email"
                  required
                  placeholder="Enter work email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-control border border-paper/15 bg-paper/[0.04] py-3.5 pl-4 pr-14 text-sm text-paper placeholder-paper/35 transition-colors duration-400 focus:border-copper focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  aria-label="Subscribe to newsletter"
                  className="absolute bottom-1.5 right-1.5 top-1.5 flex w-11 items-center justify-center rounded-[6px] bg-copper text-paper transition-colors duration-400 hover:bg-copper-lift disabled:opacity-60"
                >
                  {status === 'sending' ? (
                    <FiLoader className="h-4 w-4 animate-spin" />
                  ) : status === 'done' ? (
                    <FiCheck className="h-4 w-4" />
                  ) : (
                    <FiArrowRight className="h-4 w-4" />
                  )}
                </button>
              </div>

              <p role="status" aria-live="polite" className="mt-2.5 font-mono text-[11px]">
                {status === 'done' && <span className="text-sage">Subscribed. Talk soon.</span>}
                {status === 'error' && (
                  <span className="text-copper-lift">
                    Could not subscribe. Please email us directly.
                  </span>
                )}
              </p>
            </form>

            <address className="mt-7 space-y-3 text-sm not-italic">
              <a
                href="mailto:mohfasaitsolutions@gmail.com"
                className="flex items-center gap-3 text-paper/60 transition-colors duration-400 hover:text-paper"
               
              >
                <FiMail className="h-4 w-4 flex-shrink-0 text-copper" />
                mohfasaitsolutions@gmail.com
              </a>
              <a
                href="tel:+919340401205"
                className="flex items-center gap-3 text-paper/60 transition-colors duration-400 hover:text-paper"
               
              >
                <FiPhone className="h-4 w-4 flex-shrink-0 text-copper" />
                +91 93404 01205
              </a>
              <span className="flex items-center gap-3 text-paper/60">
                <FiMapPin className="h-4 w-4 flex-shrink-0 text-copper" />
                Bhopal, Madhya Pradesh, India
              </span>
            </address>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-start md:mt-20 justify-between gap-4 border-t border-paper/15 pt-8 text-xs text-paper/65 md:flex-row md:items-center">
          <p>
            &copy; {new Date().getFullYear()} Mohfasa IT Solutions. Custom software development
            company in India.
          </p>
          <div className="flex items-center gap-7">
            <Link href="/privacy-policy" className="transition-colors duration-400 hover:text-paper">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors duration-400 hover:text-paper">
              Terms
            </Link>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}
              className="transition-colors duration-400 hover:text-paper"
            >
              Cookie settings
            </button>
          </div>
        </div>
      </div>

      {/* Oversized closing wordmark */}
      <div className="mt-8 hidden overflow-hidden px-6 md:mt-14 md:block md:px-12" aria-hidden="true">
        <div className="mask-line">
          <motion.span
            className="block text-center font-display text-[clamp(3.5rem,15.5vw,15rem)] font-normal leading-[0.85] tracking-display text-paper/[0.07]"
            initial={reduced ? false : { y: '30%' }}
            whileInView={{ y: '0%' }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration: 1.5, ease: EASE_EXPO }}
          >
            MOHFASA
          </motion.span>
        </div>
      </div>
    </footer>
  );
}
