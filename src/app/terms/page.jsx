import PageHero from '@/components/page/PageHero';
import { Section } from '@/components/page/parts';
import { SITE, pageMeta } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Terms of Use',
  description: 'The terms for using the Mohfasa IT Solutions website, and how they relate to project agreements with our clients.',
  path: '/terms',
});

/* Terms for the website only. Client work is governed by each project's
   written agreement, which this page must never contradict. */
const SECTIONS = [
  ['About these terms', `These terms apply to your use of ${SITE.url.replace('https://', '')}, run by ${SITE.name}, Bhopal, Madhya Pradesh, India. By using the site you accept them. If you do not agree, please do not use the site.`],
  ['Projects are agreed in writing', 'Nothing on this website is an offer to supply services, a fixed price or a guarantee of results. Every project is governed by its own written proposal or contract, covering scope, price, timing, code ownership and support. If that agreement and these terms differ, the agreement applies.'],
  ['Information on this site', 'Our guides and articles are general information, written in good faith. They are not legal, tax or financial advice. Laws and platform rules change, so please confirm anything important with a qualified adviser before relying on it.'],
  ['Our content', 'The text, design, graphics and logo on this site belong to Mohfasa IT Solutions unless stated otherwise. You may share links and quote short passages with credit. Please ask before copying larger parts. Client names and project details appear with permission, and remain theirs.'],
  ['Using the site fairly', 'Do not try to disrupt the site, gain access to parts that are not public, send automated or misleading enquiries, or use the forms to send spam or harmful content.'],
  ['Links to other websites', 'We link to other sites, such as WhatsApp, LinkedIn and the tools we mention, for your convenience. We are not responsible for their content or their privacy practices.'],
  ['Liability', 'We work to keep the site accurate and available, but we provide it as it is, without a promise that it will always be error-free or online. To the extent the law allows, we are not liable for loss arising from use of the website itself. Nothing in these terms limits liability that cannot legally be limited.'],
  ['Privacy', 'How we handle personal data and cookies is explained in our privacy policy.'],
  ['Governing law', 'These terms are governed by the laws of India, and the courts at Bhopal, Madhya Pradesh, have jurisdiction. If you are a consumer, this does not take away rights you have under the laws of the country where you live.'],
  ['Changes', 'We may update these terms. The date at the top shows when they last changed.'],
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Terms of Use', href: '/terms' }]}
        title="Terms of use"
        lede="The terms for using this website. Last updated 17 December 2026."
      />
      <Section className="!pt-0">
        <div className="max-w-[65ch] space-y-10 text-lg leading-relaxed text-ink-muted">
          {SECTIONS.map(([title, text]) => (
            <div key={title}>
              <h2 className="font-display text-2xl tracking-display text-ink">{title}</h2>
              <p className="mt-3">
                {title === 'Privacy' ? (
                  <>
                    How we handle personal data and cookies is explained in our{' '}
                    <a href="/privacy-policy" className="font-semibold text-copper underline underline-offset-4">
                      privacy policy
                    </a>
                    .
                  </>
                ) : (
                  text
                )}
              </p>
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
