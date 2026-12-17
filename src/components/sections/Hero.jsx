import Link from 'next/link';
import BrandStack from '../ui/BrandStack';
import ConsultButton from '../ui/ConsultButton';

/* ==========================================================================
   HERO — one screen: the promise on the left, the mark on the right.
   The visual is drawn in code (see BrandStack), so there is no image to
   download. The entrance is CSS only: the headline is the largest thing on
   the page, and it must not wait for JavaScript.
   ========================================================================== */

const HEADLINE = [
  'Custom software',
  <>
    and AI, <em className="italic text-copper">built faster</em>
  </>,
  'with Mohfasa.',
];

export default function Hero() {
  return (
    <section
      id="home"
      aria-label="Mohfasa IT Solutions, custom software development company"
      className="relative flex min-h-[100dvh] items-center overflow-hidden pb-16 pt-32 lg:pb-12 lg:pt-24"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-[10rem] top-[4%] h-[52rem] w-[52rem] rounded-full bg-[radial-gradient(closest-side,rgba(156,74,36,0.15),transparent)]" />
      </div>

      <div className="relative mx-auto grid w-full max-w-[88rem] grid-cols-1 items-center gap-x-8 gap-y-6 px-6 md:px-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h1 className="font-display text-[clamp(2.5rem,5.9vw,5.6rem)] font-normal leading-[1] tracking-display text-ink">
            {HEADLINE.map((line, i) => (
              <span key={i} className="mask-line">
                <span className="rise-line block" style={{ animationDelay: `${i * 90}ms` }}>
                  {line}{' '}
                </span>
              </span>
            ))}
          </h1>

          <p
            className="rise mt-8 max-w-[48ch] text-base leading-relaxed text-ink-muted md:text-lg"
            style={{ animationDelay: '260ms' }}
          >
            We build AI solutions, web and mobile apps, CRM and ERP systems for businesses in
            India, Dubai, the UK and the USA.
          </p>

          <div
            className="rise mt-10 flex flex-wrap items-center gap-4"
            style={{ animationDelay: '340ms' }}
          >
            <ConsultButton />
            <Link
              href="/services"
              className="inline-flex items-center rounded-control border border-rule-strong px-7 py-4 text-sm font-semibold text-ink transition-all duration-500 ease-expo hover:border-copper hover:text-copper active:translate-y-px"
            >
              Explore services
            </Link>
          </div>
        </div>

        <BrandStack className="rise h-[21rem] sm:h-[28rem] lg:col-span-5 lg:h-[min(38rem,76vh)]" />
      </div>
    </section>
  );
}
