/* Lead events for Google Tag Manager (GTM-KB3PJRZ4), which loads GA4.

   Events go into the dataLayer as custom events. GTM forwards them to GA4
   through a "GA4 Event" tag with a "Custom Event" trigger; see
   docs/LEAD-TRACKING.md. No second GA4 or GTM tag is added here, so page
   views are never counted twice.

   Never pass personal data (name, email, phone number, message) to track().
   Only fixed labels and the page path. */

export function track(event, params = {}) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}

const CLICK_EVENTS = [
  [(href) => /^https?:\/\/(wa\.me|api\.whatsapp\.com|(www\.)?whatsapp\.com)\//i.test(href), 'whatsapp_click'],
  [(href) => /^tel:/i.test(href), 'phone_click'],
  [(href) => /^mailto:/i.test(href), 'email_click'],
];

/* One listener for the whole site, so every WhatsApp, phone and email link is
   covered, including the floating button and links added later. */
export function trackContactClicks() {
  const onClick = (e) => {
    const link = e.target instanceof Element ? e.target.closest('a[href]') : null;
    if (!link) return;
    const href = link.getAttribute('href') || '';
    const match = CLICK_EVENTS.find(([test]) => test(href));
    if (match) track(match[1], { page_path: window.location.pathname });
  };
  document.addEventListener('click', onClick, true);
  return () => document.removeEventListener('click', onClick, true);
}
