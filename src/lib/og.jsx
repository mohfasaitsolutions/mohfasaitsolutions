import { ImageResponse } from 'next/og';

/* The card shown when a page is shared on LinkedIn, WhatsApp or X. Built at
   deploy time from the page's own content, so a new page gets one
   automatically. Uses the renderer's built-in font: the site's fonts ship as
   woff2, which the image renderer cannot read. */
export const OG_SIZE = { width: 1200, height: 630 };

export function shareCard({ title, footer }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#F4F0E7',
          color: '#1B1714',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: '#9C4A24' }} />
          <div style={{ fontSize: 26, letterSpacing: 4, color: '#9C4A24', fontWeight: 700 }}>
            MOHFASA IT SOLUTIONS
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: title.length > 60 ? 62 : 72,
            lineHeight: 1.1,
            letterSpacing: -1.5,
            fontWeight: 700,
            maxWidth: 1000,
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            borderTop: '2px solid rgba(27,23,20,0.16)',
            paddingTop: 28,
            fontSize: 26,
            color: '#4A423B',
          }}
        >
          <div>{footer}</div>
          <div>mohfasaitsolutions.com</div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
