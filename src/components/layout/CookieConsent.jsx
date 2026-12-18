'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { OPEN_CONSENT_EVENT, readChoice, saveChoice, shouldAskAgain } from '@/lib/consent';

const BUTTON =
  'h-11 flex-1 rounded-control border border-espresso px-5 text-sm font-semibold text-ink transition-colors duration-400 hover:bg-espresso hover:text-paper active:translate-y-px';

/* Accept and reject carry equal weight, as UK and EU guidance expects. */
export default function CookieConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!readChoice() || shouldAskAgain()) setOpen(true);
    const show = () => setOpen(true);
    window.addEventListener(OPEN_CONSENT_EVENT, show);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, show);
  }, []);

  if (!open) return null;

  const choose = (value) => {
    saveChoice(value);
    setOpen(false);
  };

  return (
    <section
      role="region"
      aria-label="Cookie choice"
      className="fixed inset-x-3 bottom-3 z-[60] rounded-card border border-rule-strong bg-paper p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] text-ink shadow-deep md:inset-x-auto md:bottom-6 md:left-6 md:max-w-[26rem] md:p-6"
    >
      <h2 className="font-display text-xl leading-tight tracking-display">Analytics cookies</h2>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
        With your permission, we use Google Analytics to see which pages are useful. No
        advertising cookies.{' '}
        <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-copper">
          Privacy policy
        </Link>
      </p>
      <div className="mt-4 flex gap-2">
        <button type="button" onClick={() => choose('denied')} className={BUTTON}>
          Reject
        </button>
        <button type="button" onClick={() => choose('granted')} className={BUTTON}>
          Accept
        </button>
      </div>
    </section>
  );
}
