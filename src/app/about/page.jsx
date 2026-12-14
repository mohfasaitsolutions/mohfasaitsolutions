import PageHero from '@/components/page/PageHero';
import { Section } from '@/components/page/parts';
import Leadership from '@/components/sections/Leadership';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import Testimonials from '@/components/sections/Testimonials';
import CTA from '@/components/sections/CTA';
import ConsultButton from '@/components/ui/ConsultButton';
import { pageMeta } from '@/lib/site';

export const metadata = pageMeta({
  title: 'About Us: Software Team in Bhopal, India',
  description:
    'Mohfasa IT Solutions is a software development team in Bhopal, India, whose leadership brings over 22 years of cumulative experience in technology and business.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'About', href: '/about' }]}
        title="A software team that thinks about the business first."
        lede="We are based in Bhopal, India, and build AI, web, mobile and business software for companies at home and abroad."
      >
        <ConsultButton>Talk to us</ConsultButton>
      </PageHero>
      <Leadership />
      <Section className="grid grid-cols-1 gap-x-16 gap-y-10 lg:grid-cols-12">
        <h2 className="font-display text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.08] tracking-display text-ink lg:col-span-5">
          How we like to work
        </h2>
        <div className="max-w-[65ch] space-y-5 text-lg leading-relaxed text-ink-muted lg:col-span-7">
          <p>
            We start with the problem and not the technology. If a ready-made tool will solve it, we
            say so, even when that means a smaller project for us.
          </p>
          <p>
            When something does need building, we begin with the smallest version that is useful, show
            it to you often and write decisions down. You should always know what is finished, what is
            next and what it costs.
          </p>
        </div>
      </Section>
      <WhyChooseUs />
      <Testimonials />
      <CTA />
    </>
  );
}
