import React from 'react';
import type { Metadata } from 'next';
import { buildBreadcrumbJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { CollectionsExplorer } from '@/components/CollectionsExplorer';

export const metadata: Metadata = {
  title: 'Architectural Shade & Rockwall Texture Library',
  description:
    'Browse Dura-Pro’s 16 curated Karachi shades, coastal exterior tones, natural stone Rockwall textures, and European limewash finishes with LRV data.',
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

      <section className="border-b border-stone bg-alabaster py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-4">
              <span className="h-[2px] w-8 bg-terracotta shrink-0" aria-hidden="true" />
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
                Curated Material &amp; Color Archive
              </p>
            </div>
            <h1 className="mt-5 font-serif text-4xl font-normal leading-tight text-espresso sm:text-5xl lg:text-[56px]">
              Shade &amp; Rockwall Texture Library
            </h1>
            <p className="mt-5 text-base leading-relaxed text-taupe">
              Sixteen architectural shades and mineral textures formulated for Karachi’s intense
              coastal sun and interior daylight. Compare Light Reflectance Values (LRV), undertone
              behavior, and order complimentary physical sample boards.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-travertine/40">
        <CollectionsExplorer />
      </section>
    </>
  );
}
