/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: '#F4F0E7',
          deep: '#EBE4D6',
        },
        paper: '#FCFAF6',
        espresso: {
          DEFAULT: '#1B1714',
          2: '#241E1A',
        },
        ink: {
          DEFAULT: '#1B1714',
          muted: '#4A423B',
          soft: '#7C7166',
          faint: '#A79C8F',
        },
        copper: {
          DEFAULT: '#9C4A24',
          lift: '#B85E33',
          wash: 'rgba(156, 74, 36, 0.07)',
        },
        sage: '#55654F',
        gold: '#B8894A',
        rule: {
          DEFAULT: 'rgba(27, 23, 20, 0.10)',
          soft: 'rgba(27, 23, 20, 0.055)',
          strong: 'rgba(27, 23, 20, 0.16)',
        },
      },

      fontFamily: {
        display: ['var(--font-display)', 'Iowan Old Style', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },

      // Nested radii: a chip inside a card inside a panel steps down.
      borderRadius: {
        chip: '4px',
        control: '8px',
        card: '14px',
        panel: '22px',
      },

      // Warm, diffused, layered. Replaces the v4-only shadow-xs/2xs that
      // silently rendered nothing on this Tailwind 3.4 install.
      boxShadow: {
        ambient: '0 1px 2px rgba(27,23,20,.035), 0 8px 24px -10px rgba(27,23,20,.07)',
        lift: '0 2px 4px rgba(27,23,20,.04), 0 20px 44px -14px rgba(27,23,20,.13)',
        deep: '0 4px 10px rgba(27,23,20,.05), 0 40px 80px -20px rgba(27,23,20,.20)',
        copper: '0 2px 4px rgba(156,74,36,.10), 0 18px 40px -12px rgba(156,74,36,.28)',
        // Frosted panel: the deep drop shadow plus a lit top edge. The inset
        // highlight is what reads as a pane catching light rather than a
        // translucent rectangle.
        glass:
          '0 4px 10px rgba(27,23,20,.05), 0 40px 80px -20px rgba(27,23,20,.20), inset 0 1px 0 rgba(255,255,255,.65)',
        inset: 'inset 0 1px 0 rgba(252,250,246,.6)',
      },

      transitionDuration: {
        400: '400ms',
        600: '600ms',
      },

      transitionTimingFunction: {
        expo: 'cubic-bezier(0.16, 1, 0.3, 1)',
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
        entry: 'cubic-bezier(0.33, 1, 0.68, 1)',
      },

      // Section rhythm. Major chapters breathe; connective tissue does not.
      spacing: {
        chapter: '11rem',
        'chapter-sm': '3.5rem',
      },

      letterSpacing: {
        display: '-0.03em',
      },

      animation: {
        'marquee-x': 'marquee-x 42s linear infinite',
      },
    },
  },
  plugins: [],
}
