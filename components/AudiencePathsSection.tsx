'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, Home, Building2 } from 'lucide-react';
import { ASSETS, BRAND, buildWhatsAppUrl } from '@/lib/brand';
import { ArchitecturalImage } from './ArchitecturalImage';
import { useConcierge } from './ConciergeProvider';

export function AudiencePathsSection() {
  const { openBookingDrawer } = useConcierge();
  const [builderMode, setBuilderMode] = useState<'without-labor' | 'with-labor'>('without-labor');

  const builderWhatsAppHref = buildWhatsAppUrl(
    builderMode === 'without-labor'
      ? 'Assalam-o-Alaikum Dura-Pro Corporate Desk, I am a builder/developer requesting factory-direct bulk WALL PAINT & TEXTURE MATERIAL SUPPLY (WITHOUT LABOR) in Karachi.'
      : 'Assalam-o-Alaikum Dura-Pro Corporate Desk, I am a builder/developer requesting a TURNKEY WALL PAINT & TEXTURE BOQ QUOTE (WITH SKILLED LABOR CREW) in Karachi.',
    true
  );

  return (
    <section
      id="choose-your-track"
      aria-labelledby="audience-tracks-heading"
      className="grid min-h-[calc(100svh-4rem)] w-full scroll-mt-16 grid-cols-1 border-b border-stone sm:min-h-[calc(100svh-5rem)] sm:scroll-mt-20 lg:grid-cols-2"
    >
      <h2 id="audience-tracks-heading" className="sr-only">
        Two Dedicated Service Tracks: Homeowners and Builders
      </h2>

      {/* TARGET 1: HOMEOWNERS — STATE-OF-THE-ART TEXTURE WORK WITH FULL LABOR */}
      <div className="flex flex-col justify-between border-b border-stone bg-alabaster px-6 py-9 sm:px-10 sm:py-10 lg:border-b-0 lg:border-r lg:px-14">
        <div>
          <div className="flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-slate-navy sm:text-sm">
              <Home className="h-4 w-4 text-terracotta shrink-0" aria-hidden="true" />
              <span>01. FOR HOMEOWNERS</span>
            </span>
            <span className="font-mono text-xs font-semibold text-espresso">
              Material + Skilled Labor Included
            </span>
          </div>

          <h3 className="mt-4 font-sans text-[clamp(2rem,3.5vw,3.3rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-espresso text-balance">
            State-of-the-Art Textures. Done With Full Labor.
          </h3>

          <p className="mt-3 max-w-xl text-sm font-medium leading-relaxed text-taupe sm:text-base">
            Rockwall, European limewash, travertine microcement &amp; luxury villa painting —
            applied start-to-finish by our in-house artisans across DHA, Clifton &amp; Karachi.
          </p>

          <div className="relative mt-5 aspect-[16/7] w-full overflow-hidden border border-stone bg-travertine">
            <ArchitecturalImage
              src={ASSETS.rockwallTexture}
              alt="Hand-troweled architectural Rockwall and mineral limewash texture finish for luxury villas"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              fallbackLabel="Homeowner Texture Finishes"
            />
          </div>

          <ul className="mt-6 grid grid-cols-1 gap-2.5 text-sm font-semibold text-espresso sm:grid-cols-2">
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-terracotta shrink-0" aria-hidden="true" />
              <span>In-house master texture artisans</span>
            </li>
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-terracotta shrink-0" aria-hidden="true" />
              <span>Zero-mess masking &amp; daily updates</span>
            </li>
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-terracotta shrink-0" aria-hidden="true" />
              <span>Free moisture audit &amp; sample boards</span>
            </li>
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-terracotta shrink-0" aria-hidden="true" />
              <span>Written fixed PKR turnkey quote</span>
            </li>
          </ul>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-stone pt-6">
          <button
            type="button"
            onClick={() => openBookingDrawer('Rockwall, Limewash & Microcement')}
            className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-terracotta px-7 text-sm font-bold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#DC610D]"
          >
            <span>Book Texture &amp; Paint Visit</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
          <Link
            href="/collections"
            className="inline-flex h-13 items-center justify-center gap-1.5 text-sm font-bold text-slate-navy underline underline-offset-4 whitespace-nowrap shrink-0 hover:opacity-80"
          >
            <span>Explore Texture Library</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* TARGET 2: BUILDERS & DEVELOPERS — WALL PAINT & TEXTURE WITH OR WITHOUT LABOR */}
      <div className="flex flex-col justify-between bg-umber px-6 py-9 text-offwhite sm:px-10 sm:py-10 lg:px-14">
        <div>
          <div className="flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-champagne sm:text-sm">
              <Building2 className="h-4 w-4 text-champagne shrink-0" aria-hidden="true" />
              <span>02. FOR BUILDERS &amp; DEVELOPERS</span>
            </span>
            <span className="font-mono text-xs font-semibold text-offwhite/85">
              With or Without Labor
            </span>
          </div>

          <h3 className="mt-4 font-sans text-[clamp(2rem,3.5vw,3.3rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-offwhite text-balance">
            Bulk Wall Paint &amp; Textures. Your Choice of Labor.
          </h3>

          <p className="mt-3 max-w-xl text-sm font-medium leading-relaxed text-offwhite/85 sm:text-base">
            Order factory-direct bulk paint &amp; Rockwall texture materials for your own site crew
            — or hire our insured high-rise turnkey team for full BOQ delivery.
          </p>

          {/* Interactive Builder Option Switcher: Without Labor vs With Labor */}
          <div className="mt-6 border border-offwhite/20 bg-[#0E2049] p-5">
            <div
              role="tablist"
              aria-label="Builder supply and labor modes"
              className="grid grid-cols-2 gap-2"
            >
              <button
                type="button"
                role="tab"
                aria-selected={builderMode === 'without-labor'}
                onClick={() => setBuilderMode('without-labor')}
                className={`h-11 px-3 text-xs font-bold whitespace-nowrap transition-colors sm:text-sm ${
                  builderMode === 'without-labor'
                    ? 'bg-terracotta text-white'
                    : 'border border-offwhite/25 bg-umber text-offwhite/85 hover:text-white'
                }`}
              >
                Material Only (No Labor)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={builderMode === 'with-labor'}
                onClick={() => setBuilderMode('with-labor')}
                className={`h-11 px-3 text-xs font-bold whitespace-nowrap transition-colors sm:text-sm ${
                  builderMode === 'with-labor'
                    ? 'bg-terracotta text-white'
                    : 'border border-offwhite/25 bg-umber text-offwhite/85 hover:text-white'
                }`}
              >
                Turnkey Supply + Labor
              </button>
            </div>

            {builderMode === 'without-labor' ? (
              <div className="mt-4 space-y-2 text-sm text-offwhite/90">
                <p className="font-bold text-champagne">
                  Factory-Direct Bulk Supply · Use Your Own Site Crew
                </p>
                <p className="text-offwhite/80">
                  Sealed drums of coastal weather-shield, interior emulsions, primers, and crushed
                  marble Rockwall texture bags delivered to your Karachi site with batch consistency
                  and trade pricing.
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-2 text-sm text-offwhite/90">
                <p className="font-bold text-champagne">
                  Complete Turnkey BOQ · Material + Insured High-Rise Crew
                </p>
                <p className="text-offwhite/80">
                  Full tower exterior swing-stage rigging, apartment interiors, Rockwall facades,
                  basement epoxy, and dedicated site QA engineer with milestone handover.
                </p>
              </div>
            )}
          </div>

          <ul className="mt-6 grid grid-cols-1 gap-2.5 text-sm font-semibold text-offwhite sm:grid-cols-2">
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-champagne shrink-0" aria-hidden="true" />
              <span>Bulk trade pricing on paint &amp; texture</span>
            </li>
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-champagne shrink-0" aria-hidden="true" />
              <span>Supply-only OR full crew execution</span>
            </li>
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-champagne shrink-0" aria-hidden="true" />
              <span>Mockup wall &amp; shade batch matching</span>
            </li>
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-champagne shrink-0" aria-hidden="true" />
              <span>48-hour commercial BOQ turnaround</span>
            </li>
          </ul>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-offwhite/15 pt-6">
          <Link
            href="/builders-architects"
            className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-terracotta px-7 text-sm font-bold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#DC610D]"
          >
            <span>Request Builder Quote / BOQ</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
          <a
            href={builderWhatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-13 items-center justify-center gap-1.5 text-sm font-bold text-champagne underline underline-offset-4 whitespace-nowrap shrink-0 hover:text-offwhite"
          >
            <span>WhatsApp Corporate ({BRAND.corporatePhone})</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
