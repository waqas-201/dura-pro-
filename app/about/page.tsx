import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { ASSETS, BRAND } from '@/lib/brand';
import { LANDMARK_PROJECTS } from '@/lib/catalog';
import { buildBreadcrumbJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { ArchitecturalImage } from '@/components/ArchitecturalImage';
import { BookServiceButton } from '@/components/BookServiceButton';

export const metadata: Metadata = {
  title: 'About Dura-Pro Painting Co. — Karachi Since 2013',
  description:
    'Discover Dura-Pro Painting Co. in Bahadurabad, Karachi: two dedicated divisions delivering state-of-the-art texture work with full labor for homeowners, and bulk wall paint & textures with or without labor for builders.',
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

      {/* Full-Viewport Hero Split */}
      <section className="grid min-h-[calc(100svh-4rem)] w-full grid-cols-1 border-b border-stone bg-alabaster sm:min-h-[calc(100svh-5rem)] lg:grid-cols-12">
        <div className="flex flex-col justify-between px-6 py-12 sm:px-10 lg:col-span-6 lg:px-14 lg:py-14">
          <div>
            <p className="text-xs font-bold tracking-[0.16em] text-slate-navy uppercase">
              {BRAND.heritage} · BAHADURABAD STUDIO
            </p>
            <h1 className="mt-4 font-sans text-[clamp(2.5rem,4.8vw,4.4rem)] font-extrabold leading-[0.96] tracking-[-0.035em] text-espresso text-balance">
              Karachi’s Texture &amp; Paint House Since 2013.
            </h1>
            <p className="mt-5 max-w-xl text-base font-medium leading-relaxed text-taupe sm:text-lg">
              Founded in Bahadurabad in 2013, {BRAND.legalName} built two specialized tracks under
              one roof: master-artisan texture and painting crews for Karachi homeowners, and bulk
              supply or turnkey BOQ execution for real estate builders.
            </p>

            <ul className="mt-6 space-y-2.5 text-sm font-bold text-espresso">
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 text-terracotta shrink-0" aria-hidden="true" />
                <span>Homeowners: State-of-the-art Rockwall, limewash &amp; interiors with full labor</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 text-terracotta shrink-0" aria-hidden="true" />
                <span>Builders: Bulk paint &amp; textures supplied with or without labor</span>
              </li>
            </ul>
          </div>

          <div className="mt-8 space-y-6">
            <dl className="grid grid-cols-3 gap-4 border-y border-stone py-5">
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.12em] text-taupe">Founded</dt>
                <dd className="mt-1 font-sans text-2xl font-extrabold text-espresso tabular-nums sm:text-3xl">
                  2013
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.12em] text-taupe">
                  Landmarks
                </dt>
                <dd className="mt-1 font-sans text-2xl font-extrabold text-terracotta tabular-nums sm:text-3xl">
                  {LANDMARK_PROJECTS.length}+
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.12em] text-taupe">Systems</dt>
                <dd className="mt-1 font-sans text-2xl font-extrabold text-espresso tabular-nums sm:text-3xl">
                  07
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap items-center gap-4">
              <BookServiceButton
                scopeTitle="Studio & Site Consultation"
                label="Book Free Site Visit"
                variant="orange"
              />
              <Link
                href="/builders-architects"
                className="inline-flex h-13 items-center gap-2 rounded-full border-2 border-umber px-6 text-sm font-bold text-espresso whitespace-nowrap shrink-0 transition-colors hover:bg-umber hover:text-offwhite"
              >
                <span>Builders Portal</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="relative min-h-[360px] border-t border-stone bg-travertine lg:col-span-6 lg:min-h-full lg:border-t-0 lg:border-l">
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
      </section>

      {/* Full-Viewport 3 Pillars + Bahadurabad Studio Band */}
      <section className="flex min-h-[calc(100svh-4rem)] w-full flex-col justify-between bg-travertine px-6 py-16 sm:min-h-[calc(100svh-5rem)] sm:px-10 lg:px-14 lg:py-20">
        <div>
          <p className="text-xs font-bold tracking-[0.16em] text-slate-navy uppercase">
            THE DURA-PRO STANDARD
          </p>
          <h2 className="mt-3 font-sans text-[clamp(2rem,4vw,3.6rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-espresso">
            Three Non-Negotiable Rules.
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="border border-stone bg-alabaster p-7">
              <p className="font-mono text-xs font-bold text-terracotta">01.</p>
              <h3 className="mt-3 font-sans text-2xl font-extrabold text-espresso">
                Coastal Substrate Physics
              </h3>
              <p className="mt-3 text-sm font-medium leading-relaxed text-taupe">
                Protimeter damp checks, alkali-blocking sealers, and breathable natural Rockwall
                engineered specifically for Karachi’s marine air and monsoons.
              </p>
            </div>
            <div className="border border-stone bg-alabaster p-7">
              <p className="font-mono text-xs font-bold text-terracotta">02.</p>
              <h3 className="mt-3 font-sans text-2xl font-extrabold text-espresso">
                Factory-Sealed Materials
              </h3>
              <p className="mt-3 text-sm font-medium leading-relaxed text-taupe">
                Every drum and mineral bag arrives sealed on site — whether applied by our villa
                crews or dispatched in bulk to builder sites without labor.
              </p>
            </div>
            <div className="border border-stone bg-alabaster p-7">
              <p className="font-mono text-xs font-bold text-terracotta">03.</p>
              <h3 className="mt-3 font-sans text-2xl font-extrabold text-espresso">
                Spotless, On-Time Handover
              </h3>
              <p className="mt-3 text-sm font-medium leading-relaxed text-taupe">
                Full floor and woodwork masking, daily WhatsApp supervisor logs, and fixed written
                PKR pricing from day one to final snag clearance.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-6 border border-stone bg-umber p-8 text-offwhite sm:p-10 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-champagne">
              Visit Our Bahadurabad Studio
            </p>
            <h2 className="mt-2 font-sans text-2xl font-extrabold text-offwhite sm:text-3xl">
              {BRAND.address}
            </h2>
            <p className="mt-1.5 text-sm font-medium text-offwhite/80">{BRAND.workingHours}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <BookServiceButton
              scopeTitle="Studio & Site Consultation"
              label="Book Free Site Visit"
              variant="orange"
            />
            <Link
              href="/contact"
              className="inline-flex h-13 items-center rounded-full border-2 border-offwhite/80 px-6 text-sm font-bold text-offwhite whitespace-nowrap shrink-0 transition-colors hover:bg-offwhite hover:text-espresso"
            >
              Directions &amp; Direct Desk
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
