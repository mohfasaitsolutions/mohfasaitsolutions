import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Services from '@/components/sections/Services';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import Process from '@/components/sections/Process';
import FeaturedWork from '@/components/sections/FeaturedWork';
import TechMarquee from '@/components/sections/TechMarquee';
import Statistics from '@/components/sections/Statistics';
import Testimonials from '@/components/sections/Testimonials';
import Leadership from '@/components/sections/Leadership';
import LatestGuides from '@/components/sections/LatestGuides';
import CTA from '@/components/sections/CTA';
import { Faq } from '@/components/page/parts';
import { HOME_FAQS } from '@/content/faqs';
import { pageMeta } from '@/lib/site';

export const metadata = pageMeta({
  title: { absolute: 'Mohfasa IT Solutions | Custom Software & AI Development' },
  description:
    'Custom software development company building AI solutions, web and mobile apps, CRM and ERP systems for businesses in Bhopal, India, Dubai, the UK and the USA.',
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <WhyChooseUs />
      <Process />
      <FeaturedWork />
      <TechMarquee />
      <Statistics />
      <Testimonials />
      <Leadership />
      <LatestGuides />
      <Faq items={HOME_FAQS} title="Before you get in touch" />
      <CTA />
    </>
  );
}
