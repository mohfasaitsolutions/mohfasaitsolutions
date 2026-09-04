import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowRight, FiCheck, FiMail, FiPhone, FiMapPin, FiLoader } from 'react-icons/fi';
import { FaLinkedinIn, FaTwitter, FaGithub, FaInstagram } from 'react-icons/fa6';
import LogoMohfasa from '../ui/LogoMohfasa';
import { EASE_EXPO } from '../motion';

const WEB3FORMS_KEY = '1a5378c0-90aa-4111-adff-00a47e24eeb9';

const NAV = ['Home', 'Services', 'Solutions', 'Portfolio', 'About', 'Contact'];

const SERVICES = [
  'Custom Business Software',
  'AI & Business Automation',
  'Web Applications',
  'E-Commerce Solutions',
  'Mobile App Engineering',
  'Cloud & DevOps',
];

const SOCIALS = [
  { icon: FaLinkedinIn, href: '#', label: 'LinkedIn' },
  { icon: FaTwitter, href: '#', label: 'Twitter' },
  { icon: FaGithub, href: '#', label: 'GitHub' },
  {
    icon: FaInstagram,
    href: 'https://www.instagram.com/mohfasaitsolutions/',
    label: 'Instagram',
    external: true,
  },
];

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
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New newsletter subscription — ${email}`,
          from_name: 'Mohfasa IT Solutions Website',
          email,
          message: `User subscribed to Tech Insights newsletter with email: ${email}`,
        }),
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setStatus('done');
        setEmail('');
        setTimeout(() => setStatus('idle'), 4500);
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error('Newsletter error:', err);
      setStatus('error');
    }
  };

  return (
    <footer
      role="contentinfo"
      itemScope
      itemType="https://schema.org/Organization"
      className="relative overflow-hidden bg-espresso pt-24 text-paper/60"
    >
      <div className="mx-auto max-w-[88rem] px-6 md:px-12">
        <div className="grid grid-cols-1 gap-x-12 gap-y-14 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="space-y-6 lg:col-span-4">
            <a href="#home" aria-label="Mohfasa IT Solutions, home">
              <LogoMohfasa tone="light" />
            </a>

            <p className="max-w-sm text-sm leading-relaxed text-paper/55" itemProp="description">
              Mohfasa IT Solutions is a custom software development company helping businesses in
              India, Dubai and the USA digitise, automate and scale with high-performance
              software.
            </p>

            <p className="font-display text-lg italic text-paper/85">
              Build faster with Mohfasa.
            </p>

            <div className="flex items-center gap-2 pt-1">
              {SOCIALS.map(({ icon: Icon, href, label, external }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="rounded-full border border-paper/15 p-3 text-paper/70 transition-colors duration-500 ease-expo hover:border-copper hover:text-copper"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <nav className="lg:col-span-2" aria-label="Footer navigation">
            <h2 className="eyebrow text-paper/40">Navigation</h2>
            <ul className="mt-6 space-y-3 text-sm">
              {NAV.map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-paper/60 transition-colors duration-400 hover:text-paper"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <div className="lg:col-span-3">
            <h2 className="eyebrow text-paper/40">Services</h2>
            <ul className="mt-6 space-y-3 text-sm">
              {SERVICES.map((item) => (
                <li key={item}>
                  <a
                    href="#services"
                    className="text-paper/60 transition-colors duration-400 hover:text-paper"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter + contact */}
          <div className="lg:col-span-3">
            <h2 className="eyebrow text-paper/40">Tech insights</h2>
            <p className="mt-6 text-sm leading-relaxed text-paper/55">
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
                itemProp="email"
              >
                <FiMail className="h-4 w-4 flex-shrink-0 text-copper" />
                mohfasaitsolutions@gmail.com
              </a>
              <a
                href="tel:+919340401205"
                className="flex items-center gap-3 text-paper/60 transition-colors duration-400 hover:text-paper"
                itemProp="telephone"
              >
                <FiPhone className="h-4 w-4 flex-shrink-0 text-copper" />
                +91 93404 01205
              </a>
              <span className="flex items-center gap-3 text-paper/60" itemProp="address">
                <FiMapPin className="h-4 w-4 flex-shrink-0 text-copper" />
                Bhopal, Madhya Pradesh, India
              </span>
            </address>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-paper/15 pt-8 text-xs text-paper/45 md:flex-row md:items-center">
          <p itemProp="copyrightNotice">
            &copy; {new Date().getFullYear()} Mohfasa IT Solutions. Custom software development
            company in India.
          </p>
          <div className="flex items-center gap-7">
            <a href="/privacy-policy" className="transition-colors duration-400 hover:text-paper">
              Privacy Policy
            </a>
            <a href="/terms-of-service" className="transition-colors duration-400 hover:text-paper">
              Terms of Service
            </a>
            <a href="/sitemap.xml" className="transition-colors duration-400 hover:text-paper">
              Sitemap
            </a>
          </div>
        </div>
      </div>

      {/* Oversized closing wordmark */}
      <div className="mt-14 overflow-hidden px-6 md:px-12" aria-hidden="true">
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
