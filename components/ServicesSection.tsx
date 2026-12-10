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
      className="flex min-h-[calc(100svh-4rem)] w-full flex-col justify-between border-b border-stone bg-alabaster px-6 py-10 sm:min-h-[calc(100svh-5rem)] sm:px-10 sm:py-12 lg:px-14"
    >
      {/* Full-Width Bold Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold tracking-[0.14em] text-slate-navy sm:text-sm">
            Core Services
          </p>
          <h2 className="mt-2 font-sans text-[clamp(2.25rem,4.6vw,4.25rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-espresso text-balance">
            Pick Your Finish. Get a Quote.
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm font-semibold">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-espresso underline underline-offset-4 whitespace-nowrap shrink-0 hover:text-slate-navy"
          >
            <span>All 7 Systems</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
          <Link
            href="/collections"
            className="inline-flex items-center gap-1.5 text-slate-navy underline underline-offset-4 whitespace-nowrap shrink-0 hover:opacity-80"
          >
            <span>16 Shade Swatches</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Full-Width Stretched 4-Card Showcase */}
      <div className="my-7 grid flex-1 grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        {CORE_OFFERS.map((offer) => (
          <article
            key={offer.id}
            className="group flex flex-col border border-stone bg-travertine transition-colors hover:border-slate-navy/60"
          >
            <Link
              href={`/services/${offer.id}`}
              className="relative block min-h-[200px] flex-1 w-full overflow-hidden border-b border-stone bg-alabaster"
            >
              <ArchitecturalImage
                src={offer.image}
                alt={offer.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                fallbackLabel={offer.title}
              />
            </Link>

            <div className="flex flex-col justify-between p-5 sm:p-6">
              <div>
                <div className="flex items-baseline justify-between gap-2 text-xs">
                  <span className="font-mono font-semibold text-taupe tabular-nums">
                    {offer.index}.
                  </span>
                  <span className="font-mono font-semibold text-slate-navy tabular-nums">
                    {offer.rate}
                  </span>
                </div>

                <h3 className="mt-2 font-sans text-xl font-extrabold leading-tight tracking-[-0.02em] text-espresso sm:text-2xl">
                  <Link
                    href={`/services/${offer.id}`}
                    className="hover:text-slate-navy transition-colors"
                  >
                    {offer.title}
                  </Link>
                </h3>

                <p className="mt-2 text-sm leading-snug text-taupe">{offer.tagline}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-stone">
                <button
                  type="button"
                  onClick={() => openBookingDrawer(offer.bookingScope)}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-umber px-4 text-sm font-bold text-offwhite whitespace-nowrap transition-colors duration-200 hover:bg-slate-navy"
                >
                  <span>{offer.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Full-Width Commercial Quick Action Bar */}
      <div className="flex flex-col items-start justify-between gap-3 border border-stone bg-travertine px-6 py-4 sm:flex-row sm:items-center">
        <p className="text-sm font-medium text-espresso">
          <span className="font-extrabold">Builders &amp; Commercial Projects:</span> High-rise
          turnkey BOQ, epoxy floors &amp; wood PU polish.
        </p>
        <Link
          href="/builders-architects"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-navy underline underline-offset-4 whitespace-nowrap shrink-0 hover:opacity-80"
        >
          <span>Submit Project BOQ</span>
          <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
