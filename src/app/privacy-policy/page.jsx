import PageHero from '@/components/page/PageHero';
import { Section } from '@/components/page/parts';
import { SITE, pageMeta } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Privacy Policy',
  description: 'What Mohfasa IT Solutions collects through this website, why, where it is stored, and how to have it deleted.',
  path: '/privacy-policy',
});

/* Describes what the code really does. Update it if the form, the delivery
   services, analytics or the consent rules in src/lib/consent.js change. */
const SECTIONS = [
  ['What we collect', 'When you send the enquiry form, we receive your name, phone number, requirement, the service you chose and, if you give it, your email. We also receive the page you sent it from, the first page you opened on this visit and the website that referred you. If you subscribe to our newsletter, we receive your email address. If analytics is on, Google Analytics records the pages you view, your device and browser type and your approximate location.'],
  ['Why we collect it', 'To reply to you, prepare a proposal and understand how people find and use the site. We do not sell your details, share them with advertisers or use them for advertising.'],
  ['Where it goes', 'Form submissions are sent to our company email through Web3Forms, and may be stored in a private Google Sheet that our team uses to follow up. The website is hosted on Vercel, which processes technical data such as IP addresses to deliver and protect the site. Analytics data is processed by Google through Google Tag Manager and Google Analytics. These providers may process data outside your country.'],
  ['Cookies and browser storage', 'We use Google Analytics cookies to count visits and see which pages are useful. We do not use advertising cookies. If you visit from the UK, the European Economic Area or Switzerland, analytics stays off unless you accept it in the cookie banner. Every visitor sees the cookie banner. Elsewhere analytics is on until you reject it. Use Cookie settings at the bottom of any page to change your choice; your choice is stored in your browser. If you reject analytics, we ask once more after 30 days, or after 6 months in the UK and Europe. The site also keeps the first page of your visit in your browser until you close the tab, and sends it only if you submit the form.'],
  ['How long we keep it', 'We keep enquiries for as long as we need them to respond and to maintain business records, then delete them. You can ask us to delete yours sooner. Google Analytics data is kept for the period set in our Analytics account, at most 14 months.'],
  ['Your rights', 'Wherever you are, you can ask to see, correct or delete the details you gave us, withdraw consent, or leave the newsletter, by emailing us. We reply within 30 days. If you contact us on WhatsApp, the privacy terms of WhatsApp also apply.'],
  ['Visitors in the UK and Europe', 'UK GDPR and the EU GDPR apply to the personal data you share with us. We rely on your consent for analytics cookies, and on our legitimate interest in replying to you for enquiries you send. If you are unhappy with how we handle your data, you can complain to the Information Commissioner\'s Office in the UK or to your local data protection authority.'],
  ['Visitors in the United States', 'We do not sell or share your personal information for cross-context behavioural advertising, as those terms are used in California and other US state privacy laws. You can still ask us what we hold about you and ask us to delete it.'],
  ['Visitors in India and the UAE', 'We handle personal data in line with the Digital Personal Data Protection Act, 2023 in India and the UAE Personal Data Protection Law. You can withdraw consent, ask for correction or deletion, or raise a grievance with the privacy contact below.'],
  ['Privacy contact', 'For any privacy request or complaint, email the privacy contact at the address below with the subject line "Privacy request". Please tell us which details you used, so we can find your records.'],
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
