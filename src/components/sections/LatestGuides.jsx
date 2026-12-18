import Link from 'next/link';
import { FiArrowUpRight } from 'react-icons/fi';
import { H2, Section } from '@/components/page/parts';
import { POSTS, readingMinutes } from '@/content/posts';

/* The three newest posts, so the homepage links to fresh pages and new posts
   are found quickly. POSTS is kept newest first. */
export default function LatestGuides() {
  return (
    <Section>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className={H2}>Latest guides</h2>
        <Link
          href="/blog"
          className="border-b border-rule-strong pb-1 text-sm font-semibold text-ink transition-colors duration-500 hover:border-copper hover:text-copper"
        >
          All guides
        </Link>
      </div>
      <ul className="mt-8 grid grid-cols-1 gap-4 md:mt-12 md:grid-cols-3">
        {POSTS.slice(0, 3).map((p) => (
          <li key={p.slug}>
            <Link
              href={`/blog/${p.slug}`}
              className="group flex h-full flex-col rounded-panel bg-canvas-deep p-7 transition-colors duration-500 hover:bg-paper md:p-9"
            >
              <h3 className="font-display text-[clamp(1.4rem,2vw,1.8rem)] leading-[1.15] tracking-display text-ink">
                {p.title}
              </h3>
              <p className="mb-7 mt-3 text-base leading-relaxed text-ink-muted">{p.description}</p>
              <p className="mt-auto flex items-center justify-between text-sm font-semibold text-ink">
                {readingMinutes(p)} minute read
                <FiArrowUpRight className="h-5 w-5 text-copper transition-transform duration-500 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
