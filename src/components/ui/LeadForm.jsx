'use client';

import { useEffect, useId, useState } from 'react';
import { FiAlertCircle, FiCheckCircle, FiLoader } from 'react-icons/fi';
import { track } from '@/lib/analytics';
import { SITE } from '@/lib/site';
import { DIAL_CODES, SERVICE_OPTIONS, submitLead } from '@/lib/lead';

const EMPTY = { name: '', number: '', email: '', service: '', message: '', website: '' };

const field =
  'w-full rounded-control border border-rule-strong bg-canvas px-4 py-3 text-base text-ink placeholder-ink-soft transition-colors duration-400 focus:border-copper focus:outline-none focus:ring-1 focus:ring-copper md:text-sm';
const label = 'mb-2 block text-sm font-semibold text-ink';

function guessDialCode() {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  if (zone === 'Asia/Dubai') return '+971';
  if (zone.startsWith('America/')) return '+1';
  if (zone.startsWith('Australia/')) return '+61';
  if (zone === 'Europe/London') return '+44';
  if (zone === 'Europe/Berlin') return '+49';
  return '+91';
}

/* ==========================================================================
   LEAD FORM — used in the consultation dialog and on the contact page.
   Name, phone and requirement are required; email is optional on purpose.
   ========================================================================== */

/* formName labels the lead in analytics: where the form was, never what was typed. */
export default function LeadForm({ autoFocus = false, formName = 'lead_form' }) {
  const id = useId();
  const [form, setForm] = useState(EMPTY);
  const [code, setCode] = useState('+91');
  const [status, setStatus] = useState('idle'); // idle | sending | done | error
  const [phoneError, setPhoneError] = useState('');

  useEffect(() => setCode(guessDialCode()), []);

  const update = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    // A number typed with its own "+" wins over the country list.
    const typed = form.number.trim();
    const phone = typed.startsWith('+') ? typed : `${code} ${typed.replace(/^0+/, '')}`;
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 9 || digits.length > 15) {
      setPhoneError('Please check the phone number.');
      document.getElementById(`${id}-number`)?.focus();
      return;
    }

    setPhoneError('');
    setStatus('sending');
    try {
      const sent = await submitLead({ ...form, phone, service: form.service || 'Not sure yet' });
      if (sent) track('generate_lead', { form_name: formName });
      setStatus('done');
    } catch (err) {
      console.error('Lead form error:', err);
      setStatus('error');
    }
  };

  if (status === 'done') {
    return (
      <div role="status" className="py-12 text-center">
        <FiCheckCircle className="mx-auto h-12 w-12 text-copper" />
        <p className="mt-6 font-display text-3xl leading-tight tracking-display text-ink">
          Thank you, {form.name.trim().split(' ')[0]}.
        </p>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-ink-muted">
          We have your request and will contact you within 24 hours. If it is urgent, message us on{' '}
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="font-semibold text-copper underline underline-offset-4">
            WhatsApp
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div>
        <label htmlFor={`${id}-name`} className={label}>
          Your name
        </label>
        <input
          id={`${id}-name`}
          name="name"
          type="text"
          autoComplete="name"
          required
          maxLength={100}
          autoFocus={autoFocus}
          value={form.name}
          onChange={update}
          className={field}
        />
      </div>

      <div>
        <label htmlFor={`${id}-number`} className={label}>
          Phone or WhatsApp number
        </label>
        <div className="grid grid-cols-[8.5rem_1fr] gap-2">
          <select
            aria-label="Country code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className={`${field} px-3`}
          >
            {DIAL_CODES.map(([value, country]) => (
              <option key={value} value={value}>
                {value} {country}
              </option>
            ))}
          </select>
          <input
            id={`${id}-number`}
            name="number"
            type="tel"
            autoComplete="tel-national"
            required
            maxLength={22}
            value={form.number}
            onChange={update}
            aria-invalid={Boolean(phoneError)}
            aria-describedby={`${id}-phone-note`}
            className={field}
          />
        </div>
        <p
          id={`${id}-phone-note`}
          role={phoneError ? 'alert' : undefined}
          className={`mt-2 text-xs ${phoneError ? 'font-semibold text-copper' : 'text-ink-muted'}`}
        >
          {phoneError || 'Country not listed? Type the full number starting with +.'}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-email`} className={label}>
            Email <span className="font-normal text-ink-muted">(optional)</span>
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            maxLength={150}
            value={form.email}
            onChange={update}
            className={field}
          />
        </div>
        <div>
          <label htmlFor={`${id}-service`} className={label}>
            What do you need?
          </label>
          <select
            id={`${id}-service`}
            name="service"
            required
            value={form.service}
            onChange={update}
            className={field}
          >
            <option value="" disabled>
              Choose one
            </option>
            {SERVICE_OPTIONS.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={`${id}-message`} className={label}>
          Your requirement
        </label>
        <textarea
          id={`${id}-message`}
          name="message"
          rows={4}
          required
          maxLength={3000}
          placeholder="A sentence or two is enough to start."
          value={form.message}
          onChange={update}
          className={`${field} resize-y`}
        />
      </div>

      {/* Honeypot */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={update} />
        </label>
      </div>

      {status === 'error' && (
        <p
          role="alert"
          className="flex items-start gap-2.5 rounded-control border border-copper/30 bg-copper-wash px-4 py-3 text-sm text-copper"
        >
          <FiAlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
          <span>
            That did not send. Please try again, or call us on{' '}
            <a href={SITE.phoneHref} className="font-semibold underline">
              {SITE.phone}
            </a>
            .
          </span>
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="flex w-full items-center justify-center gap-2.5 rounded-control bg-espresso py-4 text-sm font-semibold text-paper transition-colors duration-500 ease-expo hover:bg-copper active:translate-y-px disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === 'sending' && <FiLoader className="h-4 w-4 animate-spin" />}
        {status === 'sending' ? 'Sending' : 'Send my request'}
      </button>

      <p className="text-center text-xs text-ink-muted">
        We use your details only to reply to you. See our{' '}
        <a href="/privacy-policy" className="underline underline-offset-2 hover:text-copper">
          privacy policy
        </a>
        .
      </p>
    </form>
  );
}
