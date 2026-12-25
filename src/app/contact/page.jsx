import { FaWhatsapp } from 'react-icons/fa6';
import { FiClock, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import PageHero from '@/components/page/PageHero';
import LeadForm from '@/components/ui/LeadForm';
import { SITE, pageMeta } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Contact Us for a Free Consultation',
  description:
    'Tell Mohfasa IT Solutions about your project. Call or WhatsApp +91 93404 01205, send an email or fill in the form, and we will reply within 24 hours.',
  path: '/contact',
});

const row = 'flex items-start gap-4 text-lg text-ink';
const icon = 'mt-1 h-5 w-5 flex-shrink-0 text-copper';
const link = 'underline decoration-rule-strong underline-offset-4 transition-colors hover:text-copper';

export default function ContactPage() {
  return (
    <PageHero
      crumbs={[{ name: 'Contact', href: '/contact' }]}
      title="Tell us what you need built."
      lede="We reply within 24 hours. The first conversation is free, and we can sign an NDA before you share details."
      aside={
        <div className="relative rounded-panel bg-paper p-6 shadow-lift md:p-9">
          <h2 className="mb-6 font-display text-2xl leading-tight tracking-display text-ink">
            Send your requirement
          </h2>
          <LeadForm formName="contact_page" />
        </div>
      }
    >
      <address className="space-y-5 not-italic">
        <p className={row}>
          <FiPhone className={icon} />
          <a href={SITE.phoneHref} className={link}>
            {SITE.phone}
          </a>
        </p>
        <p className={row}>
          <FaWhatsapp className={icon} />
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className={link}>
            Message us on WhatsApp
          </a>
        </p>
        <p className={row}>
          <FiMail className={icon} />
          <a href={`mailto:${SITE.email}`} className={`${link} break-all`}>
            {SITE.email}
          </a>
        </p>
        <p className={row}>
          <FiMapPin className={icon} />
          Bhopal, Madhya Pradesh 462001, India
        </p>
        <p className={row}>
          <FiClock className={icon} />
          <span>
            Monday to Friday, 9 am to 6 pm IST
            <br />
            Saturday, 10 am to 3 pm IST
          </span>
        </p>
      </address>
    </PageHero>
  );
}
