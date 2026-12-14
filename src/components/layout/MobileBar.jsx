'use client';

import { useRef } from 'react';
import { usePathname } from 'next/navigation';
import { useInView } from 'framer-motion';
import { FiPhone } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa6';
import { SITE } from '@/lib/site';
import { useConsultation } from './Consultation';

const ICON =
  'flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-control border border-rule-strong text-ink active:translate-y-px';

/* Phones only: WhatsApp, call and booking stay one tap away. It slides in once
   the hero, which has its own buttons, is mostly gone. The contact page has the
   form itself, so the bar stays off there. */
export default function MobileBar() {
  const openConsultation = useConsultation();
  const onContact = usePathname() === '/contact';
  const heroZone = useRef(null);
  const shown = !useInView(heroZone, { initial: true }) && !onContact;

  return (
    <>
      <div ref={heroZone} aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[60vh]" />
      <div
        inert={!shown}
        className={`fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-rule-strong bg-paper px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] transition-transform duration-500 ease-expo md:hidden ${
          shown ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Message us on WhatsApp" className={ICON}>
          <FaWhatsapp className="h-5 w-5" />
        </a>
        <a href={SITE.phoneHref} aria-label="Call us" className={ICON}>
          <FiPhone className="h-5 w-5" />
        </a>
        <button
          type="button"
          onClick={openConsultation}
          className="h-12 flex-1 rounded-control bg-espresso text-sm font-semibold text-paper active:translate-y-px"
        >
          Book a free consultation
        </button>
      </div>
    </>
  );
}
