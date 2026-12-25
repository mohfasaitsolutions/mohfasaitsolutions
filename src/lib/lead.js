/* Lead delivery.

   Each lead goes out twice, independently: Web3Forms emails it to the company
   inbox, and /api/lead files it in the Google Sheet. The visitor sees success
   if either arrives, so one service being down never loses an enquiry.

   Web3Forms is called from the browser on purpose: its free plan rejects
   requests that come from a server. Its access key is public by design. */

const WEB3FORMS_URL = 'https://api.web3forms.com/submit';
const WEB3FORMS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_KEY || '1a5378c0-90aa-4111-adff-00a47e24eeb9';

export const SERVICE_OPTIONS = [
  'Custom software',
  'AI & automation',
  'Website or web app',
  'E-commerce store',
  'Mobile app',
  'CRM',
  'ERP',
  'Cloud & DevOps',
  'SEO & digital growth',
  'Not sure yet',
];

export const DIAL_CODES = [
  ['+91', 'India'],
  ['+971', 'UAE'],
  ['+1', 'USA / Canada'],
  ['+44', 'UK'],
  ['+61', 'Australia'],
  ['+49', 'Germany'],
  ['+966', 'Saudi Arabia'],
  ['+974', 'Qatar'],
  ['+65', 'Singapore'],
];

export async function sendToWeb3Forms(fields) {
  const response = await fetch(WEB3FORMS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: WEB3FORMS_KEY,
      from_name: 'Mohfasa IT Solutions Website',
      botcheck: '',
      ...fields,
    }),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.success) throw new Error(data.message || 'Email delivery failed');
}

async function saveToSheet(lead) {
  const response = await fetch('/api/lead', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(lead),
  });
  if (!response.ok) throw new Error('Sheet delivery failed');
}

/* First page and referrer of the visit, so a lead shows which search or page
   brought it. Kept for the tab only. */
export function rememberLanding() {
  try {
    if (sessionStorage.getItem('landing')) return;
    sessionStorage.setItem(
      'landing',
      JSON.stringify({
        page: window.location.pathname + window.location.search,
        referrer: document.referrer || 'Direct',
      })
    );
  } catch {
    // Storage can be blocked. The lead still works without its source.
  }
}

function getLanding() {
  try {
    return JSON.parse(sessionStorage.getItem('landing')) || {};
  } catch {
    return {};
  }
}

/* Resolves true once at least one delivery succeeded, false for a bot caught
   by the honeypot. */
export async function submitLead({ name, phone, email, service, message, website }) {
  const landing = getLanding();
  const lead = {
    name: name.trim(),
    phone,
    email: email.trim(),
    service,
    message: message.trim(),
    page: window.location.pathname,
    landing: landing.page || '',
    referrer: landing.referrer || '',
    website, // honeypot: people never see it, bots fill it in
  };
  if (lead.website) return false;

  const digits = phone.replace(/\D/g, '');
  const results = await Promise.allSettled([
    sendToWeb3Forms({
      subject: `New lead: ${lead.name}, ${phone}, ${service}`,
      name: lead.name,
      phone,
      ...(lead.email && { email: lead.email }),
      service,
      message: lead.message,
      call: `tel:+${digits}`,
      whatsapp: `https://wa.me/${digits}`,
      sent_from_page: lead.page,
      first_page: lead.landing,
      came_from: lead.referrer,
    }),
    saveToSheet(lead),
  ]);

  if (results.every((r) => r.status === 'rejected')) throw results[0].reason;
  return true;
}
