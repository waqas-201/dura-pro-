'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Building2, Compass, Pause, Play, ArrowUpRight } from 'lucide-react';
import {
  ArchitecturalPartner,
  filterPartnersByDiscipline,
} from '@/lib/catalog';

type PartnerFilter = 'all' | ArchitecturalPartner['discipline'];

const DISCIPLINE_TABS: { id: PartnerFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'developer', label: 'Developers' },
  { id: 'consultant', label: 'Consultants' },
];

export function PartnerLogoTicker() {
  const [discipline, setDiscipline] = useState<PartnerFilter>('all');
  const [isPaused, setIsPaused] = useState(false);

  const partners = filterPartnersByDiscipline(discipline);
  const baseSequence = partners.length < 6 ? [...partners, ...partners] : partners;
  const marqueeTrack = [...baseSequence, ...baseSequence];

  return (
    <section
      id="architectural-partners"
      aria-labelledby="partner-ticker-heading"
      className="flex min-h-[calc(100svh-4rem)] w-full snap-start flex-col justify-between bg-travertine py-6 sm:min-h-[calc(100svh-5rem)] sm:py-12"
    >
      {/* Top Bold Full-Width Header + Filter Controls */}
      <div className="flex w-full flex-col justify-between gap-4 px-4 sm:gap-6 sm:px-10 lg:flex-row lg:items-end lg:px-14">
        <div className="max-w-3xl">
          <p className="text-[11px] font-bold tracking-[0.14em] text-slate-navy sm:text-sm">
            Institutional &amp; Structural Network
          </p>
          <h2
            id="partner-ticker-heading"
            className="mt-1.5 font-sans text-[clamp(1.85rem,4.5vw,4.25rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-espresso text-balance"
          >
            Trusted by Karachi’s Top Developers &amp; Consultants.
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <div
            role="tablist"
            aria-label="Filter architectural partners by discipline"
            className="flex max-w-full flex-wrap border border-stone bg-alabaster"
          >
            {DISCIPLINE_TABS.map((tab) => {
              const selected = discipline === tab.id;
              const count = filterPartnersByDiscipline(tab.id).length;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setDiscipline(tab.id)}
                  className={`px-3 py-2 text-xs font-bold whitespace-nowrap transition-colors sm:px-4 sm:py-2.5 ${
                    selected
                      ? 'bg-umber text-offwhite'
                      : 'text-taupe hover:bg-travertine hover:text-espresso'
                  }`}
                >
                  {tab.label} ({count})
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-pressed={isPaused}
            aria-label={isPaused ? 'Resume partner logo ticker' : 'Pause partner logo ticker'}
            className="inline-flex h-9 items-center gap-1.5 border border-stone bg-alabaster px-3 text-xs font-bold text-espresso whitespace-nowrap transition-colors hover:bg-umber hover:text-offwhite sm:h-10 sm:px-4"
          >
            {isPaused ? (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Resume</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pause</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Center Full-Bleed Architectural Logo Marquee Rail */}
      <div className="relative my-5 w-full overflow-hidden border-y border-stone bg-alabaster/80 py-6 sm:my-8 sm:py-9">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-travertine to-transparent sm:w-24"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-travertine to-transparent sm:w-24"
          aria-hidden="true"
        />

        <div
          key={discipline}
          data-paused={isPaused ? 'true' : 'false'}
          className="animate-partner-marquee gap-4 pr-4 sm:gap-5 sm:pr-5"
        >
          {marqueeTrack.map((partner, idx) => {
            const isDuplicate = idx >= baseSequence.length;
            const isConsultant = partner.discipline === 'consultant';
            const cardInner = (
              <>
                {partner.logo ? (
                  <div className="flex h-10 min-w-[4rem] shrink-0 items-center justify-center border border-umber bg-umber px-2 py-1 sm:h-12 sm:min-w-[4.5rem] sm:px-2.5">
                    <Image
                      src={partner.logo}
                      alt={`${partner.name} logo`}
                      width={88}
                      height={40}
                      className="h-7 w-auto max-w-[74px] object-contain sm:h-9 sm:max-w-[84px]"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ) : (
                  <div
                    className={`relative flex h-10 w-10 shrink-0 items-center justify-center border border-stone bg-travertine font-sans text-sm font-extrabold tracking-[0.04em] sm:h-12 sm:w-12 sm:text-base ${
                      isConsultant ? 'text-umber' : 'text-slate-navy'
                    }`}
                  >
                    <span
                      className={`absolute inset-x-0 top-0 h-[3px] ${
                        isConsultant ? 'bg-terracotta' : 'bg-slate-navy'
                      }`}
                      aria-hidden="true"
                    />
                    {partner.monogram}
                  </div>
                )}

                <div className="min-w-0">
                  <p className="flex items-center gap-1.5 font-sans text-base font-extrabold leading-tight tracking-[-0.02em] text-espresso whitespace-nowrap sm:text-lg">
                    <span>{partner.name}</span>
                    {partner.websiteUrl && (
                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-navy shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
                    )}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 font-mono text-[10px] font-medium tracking-[0.04em] text-taupe whitespace-nowrap sm:mt-1 sm:text-[11px]">
                    {isConsultant ? (
                      <Compass className="h-3 w-3 text-terracotta shrink-0 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                    ) : (
                      <Building2 className="h-3 w-3 text-slate-navy shrink-0 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                    )}
                    <span>{partner.disciplineLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-espresso/80">{partner.focusTag}</span>
                  </p>
                </div>
              </>
            );

            if (partner.websiteUrl && !isDuplicate) {
              return (
                <a
                  key={`${partner.id}-${idx}`}
                  href={partner.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-w-[250px] items-center gap-3 border border-stone bg-alabaster px-4 py-3.5 transition-colors hover:border-slate-navy sm:min-w-[340px] sm:gap-4 sm:px-6 sm:py-5"
                >
                  {cardInner}
                </a>
              );
            }

            return (
              <div
                key={`${partner.id}-${idx}`}
                aria-hidden={isDuplicate ? 'true' : undefined}
                className="flex min-w-[240px] items-center gap-3 border border-stone bg-alabaster px-4 py-3.5 transition-colors hover:border-slate-navy/60 sm:min-w-[340px] sm:gap-4 sm:px-6 sm:py-5"
              >
                {cardInner}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Institutional Proof & Direct BOQ CTA */}
      <div className="flex w-full flex-col items-start justify-between gap-4 px-4 sm:gap-6 sm:px-10 lg:flex-row lg:items-end lg:px-14">
        <div className="grid w-full grid-cols-3 gap-3 sm:w-auto sm:gap-8">
          <div>
            <p className="font-mono text-lg font-semibold text-espresso tabular-nums sm:text-3xl">
              {filterPartnersByDiscipline('developer').length} Groups
            </p>
            <p className="mt-0.5 text-[11px] font-semibold text-taupe sm:text-xs">Developers</p>
          </div>
          <div>
            <p className="font-mono text-lg font-semibold text-espresso tabular-nums sm:text-3xl">
              {filterPartnersByDiscipline('consultant').length} Firms
            </p>
            <p className="mt-0.5 text-[11px] font-semibold text-taupe sm:text-xs">Consultants</p>
          </div>
          <div>
            <p className="font-mono text-lg font-semibold text-slate-navy tabular-nums sm:text-3xl">
              Turnkey
            </p>
            <p className="mt-0.5 text-[11px] font-semibold text-taupe sm:text-xs">High-Rise BOQ</p>
          </div>
        </div>

        <Link
          href="/builders-architects"
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-umber px-6 text-sm font-bold text-offwhite whitespace-nowrap shrink-0 transition-colors hover:bg-slate-navy sm:h-12 sm:w-auto sm:px-7"
        >
          <span>Submit Developer BOQ</span>
          <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
