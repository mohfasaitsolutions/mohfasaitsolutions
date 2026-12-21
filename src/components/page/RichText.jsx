import Link from 'next/link';
import { LINK } from '@/lib/text';

const LINK_CLASS =
  'text-ink underline decoration-copper/60 underline-offset-4 transition-colors hover:text-copper';

/* Renders a string, turning [words](/path) into links. Internal paths use
   next/link; anything else opens as an ordinary external link. */
export default function RichText({ text }) {
  const parts = [];
  let last = 0;
  for (const match of text.matchAll(LINK)) {
    const [whole, words, href] = match;
    if (match.index > last) parts.push(text.slice(last, match.index));
    parts.push(
      href.startsWith('/') ? (
        <Link key={match.index} href={href} className={LINK_CLASS}>
          {words}
        </Link>
      ) : (
        <a key={match.index} href={href} className={LINK_CLASS} rel="noopener" target="_blank">
          {words}
        </a>
      )
    );
    last = match.index + whole.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}
