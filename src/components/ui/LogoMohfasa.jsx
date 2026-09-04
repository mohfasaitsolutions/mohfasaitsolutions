import React from 'react';

/* Wordmark. `tone="light"` is for the espresso footer; the mark keeps its
   own colour and only the type flips. */
export default function LogoMohfasa({ className = '', showText = true, tone = 'dark' }) {
  const light = tone === 'light';

  return (
    <span className={`inline-flex select-none items-center gap-3 ${className}`}>
      <img
        src="/logo.png"
        alt="MOHFASA IT Solutions"
        className="h-9 w-auto rounded-chip object-contain"
        width="36"
        height="36"
      />
      {showText && (
        <span
          className={`font-display text-[1.15rem] leading-none tracking-tight ${
            light ? 'text-paper' : 'text-ink'
          }`}
        >
          Mohfasa<span className="text-copper">.</span>
        </span>
      )}
    </span>
  );
}
