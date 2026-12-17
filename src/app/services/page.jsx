import PageHero from '@/components/page/PageHero';
import { Section, ServiceRows } from '@/components/page/parts';
import Process from '@/components/sections/Process';
import CTA from '@/components/sections/CTA';
import ConsultButton from '@/components/ui/ConsultButton';
import { SERVICES } from '@/content/services';
import { pageMeta } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Software Development Services',
  description:
    'Custom software, AI automation, web and mobile apps, e-commerce, CRM, ERP, cloud and SEO services for businesses in India, Dubai, the UK and the USA.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Services', href: '/services' }]}
        title="Software, AI and growth services under one roof."
        lede="Pick the closest match. If you are not sure which one you need, describe the problem and we will suggest the simplest way to solve it."
      >
        <ConsultButton />
      </PageHero>
      <Section tone="bg-canvas-deep">
        <h2 className="sr-only">All services</h2>
        <ServiceRows services={SERVICES} />
      </Section>
      <Process />
      <CTA />
    </>
  );
}
