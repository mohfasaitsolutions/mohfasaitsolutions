/* Files a website lead in the company Google Sheet through an Apps Script web
   app (setup: docs/LEADS-SETUP.md). Until GOOGLE_SHEETS_WEBHOOK_URL is set this
   answers 503, and leads arrive by email only. */

const LIMITS = { name: 100, phone: 25, email: 150, service: 60, message: 3000, page: 300, landing: 500, referrer: 500 };

// Per-instance memory: enough to slow down a simple script, not a full defence.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map();

function tooMany(ip) {
  const now = Date.now();
  if (hits.size > 1000) hits.clear();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(request) {
  const webhook = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!webhook) return Response.json({ error: 'Not configured' }, { status: 503 });

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  if (tooMany(ip)) return Response.json({ error: 'Too many requests' }, { status: 429 });

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') {
    return Response.json({ error: 'Invalid request' }, { status: 400 });
  }
  if (body.website) return Response.json({ ok: true });

  const lead = {};
  for (const [key, max] of Object.entries(LIMITS)) {
    lead[key] = typeof body[key] === 'string' ? body[key].trim().slice(0, max) : '';
  }
  const digits = lead.phone.replace(/\D/g, '');
  if (!lead.name || !lead.message || digits.length < 7 || digits.length > 15) {
    return Response.json({ error: 'Name, phone and requirement are needed' }, { status: 422 });
  }

  try {
    const response = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...lead, secret: process.env.GOOGLE_SHEETS_SECRET || '' }),
      signal: AbortSignal.timeout(10000),
    });
    // Apps Script answers 200 even when it fails, so trust only its body.
    const result = await response.json().catch(() => ({}));
    if (!result.ok) throw new Error(result.error || `Sheet responded ${response.status}`);
    return Response.json({ ok: true });
  } catch (error) {
    console.error('Lead sheet error:', error.message);
    return Response.json({ error: 'Could not save' }, { status: 502 });
  }
}
