import Link from 'next/link';
import { NAV_LINKS } from '@/lib/site';

export const metadata = { title: 'Page Not Found' };

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[80dvh] max-w-[88rem] flex-col justify-center px-6 pb-20 pt-32 md:px-12">
      <h1 className="max-w-[16ch] font-display text-[clamp(2.6rem,6vw,5.4rem)] leading-[1.02] tracking-display text-ink">
        This page does not exist.
      </h1>
      <p className="mt-6 max-w-[50ch] text-lg leading-relaxed text-ink-muted">
        The address may be mistyped, or the page may have moved. Try one of these:
      </p>
      <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-lg font-semibold">
        {[{ name: 'Home', href: '/' }, ...NAV_LINKS].map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-copper underline underline-offset-4">
              {l.name}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
