/* Google Consent Mode v2. Visitors from the UK, the EEA and Switzerland start
   with analytics off until they accept; everyone else starts with it on.
   The banner asks every visitor; outside those regions analytics keeps
   counting until someone rejects it. Advertising storage is off everywhere,
   as the privacy policy says. If the site ever runs Google Ads, revisit the
   ad_* values and the policy together. */

export const CONSENT_KEY = 'mohfasa-consent';
const CHOSEN_AT_KEY = 'mohfasa-consent-at';
const DAY = 24 * 60 * 60 * 1000;
export const OPEN_CONSENT_EVENT = 'mohfasa:cookie-settings';

const OPT_IN_REGIONS = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE',
  'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE',
  'IS', 'LI', 'NO', 'GB', 'CH',
];

const NO_ADS = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };

/* Runs in <head> before Google Tag Manager loads, so no tag fires before the
   defaults exist. A saved choice is applied straight away. */
export const consentDefaultsScript = `
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
window.gtag=gtag;
gtag('consent','default',${JSON.stringify({ ...NO_ADS, analytics_storage: 'denied', region: OPT_IN_REGIONS, wait_for_update: 500 })});
gtag('consent','default',${JSON.stringify({ ...NO_ADS, analytics_storage: 'granted' })});
try{var c=localStorage.getItem('${CONSENT_KEY}');if(c==='granted'||c==='denied')gtag('consent','update',{analytics_storage:c});}catch(e){}
`;

export function readChoice() {
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    return value === 'granted' || value === 'denied' ? value : null;
  } catch {
    return null;
  }
}

export function saveChoice(value) {
  try {
    localStorage.setItem(CONSENT_KEY, value);
    localStorage.setItem(CHOSEN_AT_KEY, String(Date.now()));
  } catch {}
  window.gtag?.('consent', 'update', { analytics_storage: value });
  if (value === 'denied') clearAnalyticsCookies();
}

/* Rejecting after accepting should also remove what was already set. */
function clearAnalyticsCookies() {
  const host = window.location.hostname.replace(/^www\./, '');
  document.cookie.split(';').forEach((pair) => {
    const name = pair.split('=')[0].trim();
    if (!/^_ga/.test(name)) return;
    const expired = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
    document.cookie = expired;
    document.cookie = `${expired}; domain=.${host}`;
  });
}

/* Someone who rejected is asked once more after a while: 30 days in most
   places, 6 months in Europe, where asking more often counts as nagging.
   Europe is guessed from the browser's time zone; the stored "denied" stays
   in force until they choose again, so a wrong guess never turns tracking on.
   An accept is not asked again. */
export function shouldAskAgain() {
  try {
    if (localStorage.getItem(CONSENT_KEY) !== 'denied') return false;
    const at = Number(localStorage.getItem(CHOSEN_AT_KEY));
    if (!at) {
      // Rejected before dates were stored: start counting from now.
      localStorage.setItem(CHOSEN_AT_KEY, String(Date.now()));
      return false;
    }
    return Date.now() - at > (inEurope() ? 182 : 30) * DAY;
  } catch {
    return false;
  }
}

function inEurope() {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  return zone.startsWith('Europe/') || /^Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe)$/.test(zone);
}
