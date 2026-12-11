import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import { BRAND } from '@/lib/brand';
import { buildOrganizationJsonLd, getBaseUrl } from '@/lib/seo';
import { ConciergeProvider } from '@/components/ConciergeProvider';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { WhatsAppConcierge } from '@/components/WhatsAppConcierge';
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider';
import { JsonLd } from '@/components/JsonLd';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const ibmMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(getBaseUrl()),
  title: {
    default: 'Dura-Pro Painting Co. | Architectural Painting & Rockwall Karachi',
    template: '%s | Dura-Pro Painting Co.',
  },
  description:
    'Karachi’s premier architectural painting, natural Rockwall texture, coastal waterproofing, and high-rise developer coating house since 2013.',
  openGraph: {
    type: 'website',
    siteName: BRAND.legalName,
    title: 'Dura-Pro Painting Co. | Architectural Painting & Rockwall Karachi',
    description:
      'Architectural finishes built to endure Karachi’s coast. Luxury villa painting, Rockwall textures, roof waterproofing, and 16+ landmark developer towers.',
    url: getBaseUrl(),
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dura-Pro Painting Co. | Architectural Painting & Rockwall Karachi',
    description:
      'Karachi’s architectural painting, Rockwall texture, coastal waterproofing, and high-rise developer turnkey coating house since 2013.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${ibmMono.variable}`}
    >
      <body suppressHydrationWarning className="min-h-screen bg-alabaster text-espresso">
        <JsonLd data={buildOrganizationJsonLd()} />
        <ConciergeProvider>
          <SmoothScrollProvider>
            <div className="flex min-h-screen flex-col">
              <SiteHeader />
              <main className="flex-1">{children}</main>
              <SiteFooter />
              <WhatsAppConcierge />
            </div>
          </SmoothScrollProvider>
        </ConciergeProvider>
      </body>
    </html>
  );
}
