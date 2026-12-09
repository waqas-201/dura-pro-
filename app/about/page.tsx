import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ASSETS, BRAND } from '@/lib/brand';
import { LANDMARK_PROJECTS } from '@/lib/catalog';
import { buildBreadcrumbJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { ArchitecturalImage } from '@/components/ArchitecturalImage';
import { BookServiceButton } from '@/components/BookServiceButton';

export const metadata: Metadata = {
  title: 'About Dura-Pro Painting Co. — Karachi Since 2013',
  description:
    'Discover the heritage, coastal engineering standards, and Bahadurabad studio behind Dura-Pro Painting Co., Karachi’s trusted architectural painting house since 2013.',
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ])}
      />

      <section className="border-b border-stone bg-alabaster py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <div className="flex items-center gap-4">
                  <span className="h-[2px] w-8 bg-terracotta shrink-0" aria-hidden="true" />
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
                    {BRAND.heritage} · Our House
                  </p>
                </div>
                <h1 className="mt-5 font-serif text-4xl font-normal leading-tight text-espresso sm:text-5xl">
                  Quality, Stress-Free Painting Built on Technical Discipline
                </h1>
                <p className="mt-6 text-base leading-relaxed text-taupe">
                  Founded in Karachi in 2013 from our Bahadurabad studio, {BRAND.legalName} set out
                  to replace unpredictable contractor labor with an architectural coating house
                  rooted in moisture diagnostics, genuine materials, and quiet-luxury finish craft.
                </p>
                <p className="mt-4 text-base leading-relaxed text-taupe">
                  Over thirteen years, we have grown into a dual-division firm: white-glove
                  residential artisans trusted across DHA Phases 1–8 and Clifton villas, alongside
                  an institutional turnkey wing executing 16+ verified Karachi high-rise towers,
                  malls, and corporate headquarters.
                </p>
              </div>

              <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-stone pt-6">
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.14em] text-taupe">Founded</dt>
                  <dd className="mt-1 font-mono text-2xl text-espresso tabular-nums">2013</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.14em] text-taupe">Landmarks</dt>
                  <dd className="mt-1 font-mono text-2xl text-espresso tabular-nums">
                    {LANDMARK_PROJECTS.length}+
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.14em] text-taupe">Core Systems</dt>
                  <dd className="mt-1 font-mono text-2xl text-espresso tabular-nums">07</dd>
                </div>
              </dl>
            </div>

            <div className="relative min-h-[360px] border border-stone bg-travertine lg:col-span-6">
              <ArchitecturalImage
                src={ASSETS.craftsmanPlaster}
                alt="Dura-Pro master architectural painter finishing a mineral plaster wall"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                fallbackLabel="Dura-Pro Craftsmanship Since 2013"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-stone bg-travertine py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="border border-stone bg-alabaster p-7">
              <p className="font-mono text-xs text-taupe">01.</p>
              <h2 className="mt-3 font-serif text-2xl font-normal text-espresso">
                Coastal Substrate Physics
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-taupe">
                Karachi is not a generic inland climate. Marine salinity, monsoon hydrostatic
                pressure, and 42°C roof radiation dictate every primer and membrane we specify.
              </p>
            </div>
            <div className="border border-stone bg-alabaster p-7">
              <p className="font-mono text-xs text-taupe">02.</p>
              <h2 className="mt-3 font-serif text-2xl font-normal text-espresso">
                Factory-Sealed Transparency
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-taupe">
                Every drum and mineral aggregate bag arrives sealed on site. Clients receive
                itemized written quotations with zero hidden material substitutions.
              </p>
            </div>
            <div className="border border-stone bg-alabaster p-7">
              <p className="font-mono text-xs text-taupe">03.</p>
              <h2 className="mt-3 font-serif text-2xl font-normal text-espresso">
                Supervised, Spotless Handover
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-taupe">
                From full masking of teak doors and marble floors to raking-light snag inspections,
                we leave residences and commercial towers immaculate.
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-6 border border-stone bg-alabaster p-8 md:flex-row md:items-center">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-taupe">
                Visit Our Bahadurabad Studio
              </p>
              <h2 className="mt-2 font-serif text-2xl font-normal text-espresso sm:text-3xl">
                {BRAND.address}
              </h2>
              <p className="mt-1.5 text-sm text-taupe">{BRAND.workingHours}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <BookServiceButton scopeTitle="Studio & Site Consultation" label="Book Free Site Visit" />
              <Link
                href="/contact"
                className="inline-flex h-12 items-center border border-stone px-6 text-sm font-medium text-espresso hover:bg-travertine"
              >
                Directions &amp; Direct Desk
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
