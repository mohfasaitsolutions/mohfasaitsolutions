# Lead tracking

The site pushes these custom events into the GTM dataLayer
(`src/lib/analytics.js`). GTM-KB3PJRZ4 must forward them to GA4
(G-45J2Q7GGYS). No personal data is ever included.

| Event | When | Parameter |
|---|---|---|
| `generate_lead` | Lead form delivered successfully (not on click, not on failure) | `form_name`: `consultation_modal` or `contact_page` |
| `whatsapp_click` | Any wa.me / WhatsApp link, including the floating button | `page_path` |
| `phone_click` | Any `tel:` link | `page_path` |
| `email_click` | Any `mailto:` link | `page_path` |

## One-time GTM setup

1. **Variables** → User-Defined Variables → New → *Data Layer Variable*.
   Data Layer Variable Name `form_name`, save as `DLV - form_name`.
   Repeat for `page_path`, save as `DLV - page_path`.
2. **Triggers** → New → *Custom Event*.
   Event name: `^(generate_lead|whatsapp_click|phone_click|email_click)$`,
   tick **Use regex matching**, fires on All Custom Events. Save as `Lead events`.
3. **Tags** → New → *Google Analytics → Google Analytics: GA4 Event*.
   - Measurement ID: `G-45J2Q7GGYS`
   - Event Name: `{{Event}}` (built-in variable; enable it under Variables → Configure if it is not listed)
   - Event Parameters: `form_name` = `{{DLV - form_name}}`, `page_path` = `{{DLV - page_path}}`
   - Triggering: `Lead events`. Save as `GA4 - lead events`.
4. **Preview**, submit the contact form and click the WhatsApp button; the tag
   should fire once for each. Then **Submit → Publish**.

Do not add another Google tag or GA4 configuration tag: the existing one
already counts page views.

## In GA4

- Admin → Custom definitions → Create custom dimension (scope: Event) for
  `form_name` and for `page_path`, so they appear in reports.
- Admin → Events (or Key events): mark `generate_lead` as a key event once it
  has arrived. Optionally mark `whatsapp_click` and `phone_click` too.

## Checking it works

Browser DevTools → Network → filter `collect`. Submitting the form sends one
request to `google-analytics.com/g/collect` with `en=generate_lead`; a
WhatsApp click sends one with `en=whatsapp_click`. GA4 → Admin → DebugView
shows them live while GTM Preview is open.
