'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ASSETS } from '@/lib/brand';
import { ArchitecturalImage } from './ArchitecturalImage';
import { useConcierge } from './ConciergeProvider';

interface CoreOffer {
  index: string;
  id: string;
  title: string;
  rate: string;
  tagline: string;
  ctaLabel: string;
  mobileCtaLabel: string;
  bookingScope: string;
  image: string;
  imageAlt: string;
}

const CORE_OFFERS: CoreOffer[] = [
  {
    index: '01',
    id: 'interior-architectural-painting',
    title: 'Villa & Apartment Interiors',
    rate: 'PKR 60 – 115 / sf',
    tagline: 'Dust-free sanding, full masking & washable velvet-matte finishes.',
    ctaLabel: 'Get Interior Quote',
    mobileCtaLabel: 'Get Quote',
    bookingScope: 'Interior Architectural Painting',
    image: ASSETS.studioSalon,
    imageAlt: 'Luxury Karachi residence interior finished in warm architectural matte emulsion',
  },
  {
    index: '02',
    id: 'exterior-coastal-facade',
    title: 'Coastal Exterior & Facades',
    rate: 'PKR 75 – 155 / sf',
    tagline: 'Anti-salt, anti-fungal weather-shield built for DHA & Clifton.',
    ctaLabel: 'Book Facade Audit',
    mobileCtaLabel: 'Facade Audit',
    bookingScope: 'Exterior & Coastal Facade Protection',
    image: ASSETS.coastalTower,
    imageAlt: 'Coastal Karachi tower and villa facade finished in weather-shield elastomeric coating',
  },
  {
    index: '03',
    id: 'rockwall-architectural-textures',
    title: 'Rockwall & Limewash',
    rate: 'PKR 165 – 320 / sf',
    tagline: 'Hand-troweled crushed marble Rockwall, travertine & limewash.',
    ctaLabel: 'Order Free Sample',
    mobileCtaLabel: 'Free Sample',
    bookingScope: 'Rockwall, Limewash & Microcement',
    image: ASSETS.rockwallTexture,
    imageAlt: 'Hand-troweled natural stone Rockwall mineral facade finish',
  },
  {
    index: '04',
    id: 'roof-waterproofing-heatproofing',
    title: 'Roof Waterproofing',
    rate: 'PKR 95 – 190 / sf',
    tagline: 'Zero-demolition monsoon seal dropping indoor heat up to 8°C.',
    ctaLabel: 'Book Moisture Test',
    mobileCtaLabel: 'Moisture Test',
    bookingScope: 'Roof Waterproofing & Heat Proofing',
    image: ASSETS.craftsmanPlaster,
    imageAlt: 'Master technician applying precision waterproof architectural seal coat',
  },
];

export function ServicesSection() {
  const { openBookingDrawer } = useConcierge();

  return (
    <section
      id="services"
      className="flex min-h-[calc(100svh-4rem)] w-full snap-start flex-col justify-between border-b border-stone bg-alabaster px-4 py-5 sm:min-h-[calc(100svh-5rem)] sm:px-10 sm:py-10 lg:px-14"
    >
      {/* Full-Width Bold Header */}
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end sm:gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-navy sm:text-sm">
            Core Services
          </p>
          <h2 className="mt-1 font-sans text-[clamp(1.65rem,4.4vw,4rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-espresso text-balance sm:mt-2">
            Pick Your Finish. Get a Quote.
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold sm:gap-6 sm:text-sm">
          <Link
            href="/services"
            className="inline-flex items-center gap-1 text-espresso underline underline-offset-4 whitespace-nowrap shrink-0 hover:text-slate-navy"
          >
            <span>All 7 Systems</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/collections"
            className="inline-flex items-center gap-1 text-slate-navy underline underline-offset-4 whitespace-nowrap shrink-0 hover:opacity-80"
          >
            <span>16 Shade Swatches</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Full-Width 4-Card Showcase (2x2 on mobile so all 4 fit in 1 viewport, 4-col on desktop) */}
      <div className="my-4 grid flex-1 grid-cols-2 gap-3 sm:my-6 sm:gap-5 lg:grid-cols-4">
        {CORE_OFFERS.map((offer) => (
          <article
            key={offer.id}
            className="group flex flex-col border border-stone bg-travertine transition-colors hover:border-slate-navy/60"
          >
            <Link
              href={`/services/${offer.id}`}
              className="relative block h-24 w-full shrink-0 overflow-hidden border-b border-stone bg-alabaster sm:h-auto sm:min-h-[170px] sm:flex-1"
            >
              <ArchitecturalImage
                src={offer.image}
                alt={offer.imageAlt}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                fallbackLabel={offer.title}
              />
            </Link>

            <div className="flex flex-1 flex-col justify-between p-3 sm:p-5">
              <div>
                <div className="flex items-baseline justify-between gap-1 text-[10px] sm:text-xs">
                  <span className="font-mono font-semibold text-taupe tabular-nums">
                    {offer.index}.
                  </span>
                  <span className="font-mono font-semibold text-slate-navy tabular-nums truncate">
                    {offer.rate}
                  </span>
                </div>

                <h3 className="mt-1 font-sans text-sm font-extrabold leading-tight tracking-[-0.02em] text-espresso sm:mt-2 sm:text-xl">
                  <Link
                    href={`/services/${offer.id}`}
                    className="hover:text-slate-navy transition-colors"
                  >
                    {offer.title}
                  </Link>
                </h3>

                <p className="mt-1.5 hidden text-sm leading-snug text-taupe sm:block">
                  {offer.tagline}
                </p>
              </div>

              <div className="mt-2.5 border-t border-stone pt-2.5 sm:mt-4 sm:pt-3.5">
                <button
                  type="button"
                  onClick={() => openBookingDrawer(offer.bookingScope)}
                  className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-full bg-umber px-2.5 text-[11px] font-bold text-offwhite whitespace-nowrap transition-colors duration-200 hover:bg-slate-navy sm:h-11 sm:gap-2 sm:px-4 sm:text-sm"
                >
                  <span className="sm:hidden">{offer.mobileCtaLabel}</span>
                  <span className="hidden sm:inline">{offer.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Full-Width Commercial Quick Action Bar */}
      <div className="flex flex-col items-start justify-between gap-2 border border-stone bg-travertine px-4 py-3 sm:flex-row sm:items-center sm:gap-3 sm:px-6 sm:py-4">
        <p className="text-xs font-medium text-espresso sm:text-sm">
          <span className="font-extrabold">Builders &amp; Commercial:</span> High-rise turnkey BOQ,
          epoxy floors &amp; wood PU polish.
        </p>
        <Link
          href="/builders-architects"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-navy underline underline-offset-4 whitespace-nowrap shrink-0 hover:opacity-80 sm:text-sm"
        >
          <span>Submit Project BOQ</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
