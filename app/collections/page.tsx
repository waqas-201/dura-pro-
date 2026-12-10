import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { buildBreadcrumbJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { CollectionsExplorer } from '@/components/CollectionsExplorer';
import { BookServiceButton } from '@/components/BookServiceButton';

export const metadata: Metadata = {
  title: 'Rockwall Textures & 16 Karachi Shades',
  description:
    'Browse Dura-Pro’s 16 curated Karachi shades, natural stone Rockwall textures, and European limewash finishes — applied with skilled labor for homeowners or supplied in bulk for builders.',
};

export default function CollectionsPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Collections', path: '/collections' },
        ])}
      />

      {/* Full-Viewport Hero */}
      <section className="flex min-h-[calc(100svh-4rem)] w-full flex-col justify-between border-b border-offwhite/15 bg-umber text-offwhite sm:min-h-[calc(100svh-5rem)]">
        <div className="flex flex-1 flex-col justify-center px-6 py-14 sm:px-10 lg:px-14">
          <p className="text-xs font-bold tracking-[0.16em] text-champagne sm:text-sm">
            MATERIAL &amp; TEXTURE ARCHIVE · DAYLIGHT SAMPLE BOARDS
          </p>
          <h1 className="mt-5 max-w-5xl font-sans text-[clamp(2.75rem,6vw,5.4rem)] font-extrabold leading-[0.95] tracking-[-0.035em] text-offwhite text-balance">
            Textures &amp; 16 Karachi Shades.
          </h1>
          <p className="mt-6 max-w-2xl text-base font-medium leading-relaxed text-offwhite/85 sm:text-xl">
            Hand-troweled Rockwall, limewash, microcement &amp; coastal exterior tones — applied
            with full skilled labor for homeowners, or custom-tinted in bulk for builders.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <BookServiceButton
              scopeTitle="Physical Daylight Sample Board Consultation"
              label="Order Free Sample Boards"
              variant="orange"
            />
            <a
              href="#shade-library"
              className="inline-flex h-13 items-center justify-center gap-2 rounded-full border-2 border-offwhite/80 px-7 text-sm font-bold text-offwhite whitespace-nowrap shrink-0 transition-colors hover:bg-offwhite hover:text-espresso"
            >
              <span>Browse 16 Finishes</span>
              <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <Link
              href="/builders-architects"
              className="inline-flex h-13 items-center gap-1.5 text-sm font-bold text-champagne underline underline-offset-4 whitespace-nowrap shrink-0 hover:text-offwhite"
            >
              <span>Builder Bulk Tinting</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="w-full border-t border-offwhite/15 bg-[#0E2049] px-6 pt-5 pb-16 sm:py-5 sm:pl-10 sm:pr-56 lg:pl-14 lg:pr-64">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <div>
              <p className="font-sans text-xl font-extrabold text-offwhite tabular-nums sm:text-2xl">
                16 Shades
              </p>
              <p className="text-xs font-medium text-offwhite/75">LRV-Tested for Karachi Sun</p>
            </div>
            <div>
              <p className="font-sans text-xl font-extrabold text-champagne sm:text-2xl">
                Rockwall
              </p>
              <p className="text-xs font-medium text-offwhite/75">Crushed Marble Aggregate</p>
            </div>
            <div>
              <p className="font-sans text-xl font-extrabold text-offwhite sm:text-2xl">
                2×2 ft Boards
              </p>
              <p className="text-xs font-medium text-offwhite/75">Free On-Site Daylight Test</p>
            </div>
            <div>
              <p className="font-sans text-xl font-extrabold text-offwhite sm:text-2xl">
                Bulk Drums
              </p>
              <p className="text-xs font-medium text-offwhite/75">Builder Batch Matching</p>
            </div>
          </div>
        </div>
      </section>

      <section id="shade-library" className="w-full bg-travertine/40">
        <CollectionsExplorer />
      </section>
    </>
  );
}
