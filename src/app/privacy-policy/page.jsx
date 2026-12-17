import PageHero from '@/components/page/PageHero';
import { Section } from '@/components/page/parts';
import { SITE, pageMeta } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Privacy Policy',
  description: 'What Mohfasa IT Solutions collects through this website, why, where it is stored, and how to have it deleted.',
  path: '/privacy-policy',
});

/* Describes what the code really does. Update it if the form, the delivery
   services or any analytics change. */
const SECTIONS = [
  ['What we collect', 'When you send the enquiry form, we receive your name, phone number, requirement, the service you chose and, if you give it, your email. We also receive the page you sent it from, the first page you opened on this visit and the website that referred you. If you subscribe to our newsletter, we receive your email address.'],
  ['Why we collect it', 'To reply to you, prepare a proposal and understand how people find us. We do not sell your details or share them with advertisers.'],
  ['Where it goes', 'Form submissions are sent to our company email through Web3Forms, and may be stored in a private Google Sheet that our team uses to follow up. The website is hosted on Vercel, which processes technical data such as IP addresses to deliver and protect the site. We use Google Tag Manager and Google Analytics to measure how visitors use the site, which means Google receives data such as the pages you view, your device and browser type and your approximate location. These providers may process data outside your country.'],
  ['Cookies and browser storage', 'This website uses Google Analytics cookies, loaded through Google Tag Manager, to count visits and see which pages are useful. They do not identify you by name, and we do not use them for advertising. You can block them in your browser settings or with the Google Analytics opt-out add-on. The site also keeps the first page of your visit in your browser until you close the tab, and sends it only if you submit the form.'],
  ['How long we keep it', 'We keep enquiries for as long as we need them to respond and to maintain business records. You can ask us to delete yours sooner.'],
  ['Your choices', 'You can ask to see, correct or delete the details you gave us, or leave the newsletter, by emailing us. If you contact us on WhatsApp, the privacy terms of WhatsApp also apply.'],
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Privacy Policy', href: '/privacy-policy' }]}
        title="Privacy policy"
        lede="What we collect through this website and what we do with it. Last updated 17 December 2026."
      />
      <Section className="!pt-0">
        <div className="max-w-[65ch] space-y-10 text-lg leading-relaxed text-ink-muted">
          {SECTIONS.map(([title, text]) => (
            <div key={title}>
              <h2 className="font-display text-2xl tracking-display text-ink">{title}</h2>
              <p className="mt-3">{text}</p>
            </div>
          ))}
          <p>
            Contact: {SITE.name}, Bhopal, Madhya Pradesh, India,{' '}
            <a href={`mailto:${SITE.email}`} className="font-semibold text-copper underline underline-offset-4">
              {SITE.email}
            </a>
            .
          </p>
        </div>
      </Section>
    </>
  );
}
