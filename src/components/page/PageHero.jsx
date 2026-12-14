import Link from 'next/link';
import JsonLd from './JsonLd';
import { breadcrumbs } from '@/lib/schema';

/* Opening block of every inner page. `crumbs` ends with the current page and
   also produces the breadcrumb structured data. `aside` fills the right side. */
export default function PageHero({ crumbs, title, lede, children, aside }) {
  return (
    <section className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40">
      <JsonLd graph={[breadcrumbs(crumbs)]} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[12rem] -top-[14rem] h-[46rem] w-[46rem] rounded-full bg-[radial-gradient(closest-side,rgba(156,74,36,0.13),transparent)]"
      />
      <div className="relative mx-auto max-w-[88rem] px-6 md:px-12">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-x-2.5 text-sm text-ink-muted">
            <li>
              <Link href="/" className="transition-colors hover:text-copper">
                Home
              </Link>
            </li>
            {crumbs.map((c, i) => (
              <li key={c.href} className="flex items-center gap-x-2.5">
                <span aria-hidden="true">/</span>
                {i === crumbs.length - 1 ? (
                  <span aria-current="page" className="text-ink">
                    {c.name}
                  </span>
                ) : (
                  <Link href={c.href} className="transition-colors hover:text-copper">
                    {c.name}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-10 grid grid-cols-1 items-start gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className={aside ? 'lg:col-span-7' : 'lg:col-span-9'}>
            <h1 className="rise font-display text-[clamp(2.4rem,5vw,4.6rem)] font-normal leading-[1.04] tracking-display text-ink">
              {title}
            </h1>
            {lede && (
              <p
                className="rise mt-7 max-w-[54ch] text-lg leading-relaxed text-ink-muted md:text-xl md:leading-relaxed"
                style={{ animationDelay: '90ms' }}
              >
                {lede}
              </p>
            )}
            {children && (
              <div className="rise mt-10 flex flex-wrap items-center gap-4" style={{ animationDelay: '160ms' }}>
                {children}
              </div>
            )}
          </div>
          {aside && (
            <div className="rise lg:col-span-5" style={{ animationDelay: '200ms' }}>
              {aside}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
