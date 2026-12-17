/* Google Consent Mode v2. Visitors from the UK, the EEA and Switzerland start
   with analytics off until they accept; everyone else starts with it on.
   Advertising storage is off everywhere, as the privacy policy says. If the
   site ever runs Google Ads, revisit the ad_* values and the policy together. */

export const CONSENT_KEY = 'mohfasa-consent';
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

/* A guess at whether to ask, from the browser's time zone. It only decides
   whether the banner appears: the defaults above already keep analytics off
   for these visitors, using Google's own location data, so a wrong guess
   never turns tracking on. Anyone can open the banner from the footer. */
export function shouldAsk() {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    return zone.startsWith('Europe/') || /^Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe)$/.test(zone);
  } catch {
    return false;
  }
}
