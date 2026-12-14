import { MARK, MARK_VIEWBOX } from './mark';

/* Wordmark. `tone="light"` is for the espresso footer. */
export default function LogoMohfasa({ className = '', tone = 'dark' }) {
  return (
    <span
      className={`inline-flex select-none items-center gap-3 ${
        tone === 'light' ? 'text-paper' : 'text-ink'
      } ${className}`}
    >
      <svg viewBox={MARK_VIEWBOX} className="h-6 w-auto" fill="currentColor" aria-hidden="true">
        <path d={MARK} />
      </svg>
      <span className="font-display text-[1.15rem] leading-none tracking-tight">
        Mohfasa<span className="text-copper">.</span>
      </span>
    </span>
  );
}
