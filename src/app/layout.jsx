import { GoogleTagManager } from '@next/third-parties/google';
import Script from 'next/script';
import { Fraunces, JetBrains_Mono, Manrope } from 'next/font/google';
import SiteShell from '@/components/layout/SiteShell';
import JsonLd from '@/components/page/JsonLd';
import { consentDefaultsScript } from '@/lib/consent';
import { organization, website } from '@/lib/schema';
import { SITE } from '@/lib/site';
import './globals.css';

const display = Fraunces({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  variable: '--font-display',
  display: 'swap',
});
const sans = Manrope({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  preload: false,
});

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { template: '%s | Mohfasa' },
  applicationName: SITE.name,
  formatDetection: { telephone: false },
  robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
};

export const viewport = { themeColor: '#F4F0E7' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      {/* Consent defaults must exist before Tag Manager runs any tag. */}
      <Script id="consent-defaults" strategy="beforeInteractive">
        {consentDefaultsScript}
      </Script>
      <GoogleTagManager gtmId="GTM-KB3PJRZ4" />
      <body className="overflow-x-clip bg-canvas text-ink">
        {/* Scroll reveals start hidden. Without JavaScript, show everything. */}
        <noscript>
          <style>{`[style*="opacity:0"],.mask-line>span{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <JsonLd graph={[organization, website]} />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
