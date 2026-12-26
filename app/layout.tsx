import type { Metadata } from 'next';
import { Instrument_Sans } from 'next/font/google';
import type { ReactNode } from 'react';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { PaletteDock } from '@/components/cart/PaletteDock';
import { LiveRegion } from '@/components/layout/LiveRegion';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SITE, SITE_URL } from '@/content/site';
import './globals.css';

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  axes: ['wdth'],
  display: 'swap',
  variable: '--font-instrument',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE.title, template: '%s | Matiz' },
  description: SITE.description,
  robots: { index: false, follow: true },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Matiz',
    title: SITE.title,
    description: SITE.description,
    images: [SITE.shareImage],
  },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang='pt-BR'
      data-scroll-behavior='smooth'
      className={instrumentSans.variable}
    >
      <body>
        <a
          href='#conteudo'
          className='bg-ink text-paper sr-only z-20 px-5 py-3 font-semibold focus:not-sr-only focus:fixed focus:top-2 focus:left-2'
        >
          {SITE.skipLink}
        </a>
        {children}
        <SiteFooter />
        <PaletteDock />
        <CartDrawer />
        <LiveRegion />
      </body>
    </html>
  );
}
