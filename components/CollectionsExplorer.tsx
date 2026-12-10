'use client';

import React, { useState, useMemo } from 'react';
import { Check, Plus, X, ArrowUpRight, ArrowRight } from 'lucide-react';
import {
  SHADE_COLLECTIONS,
  SHADE_COLLECTION_META,
  ShadeCollectionTitle,
  ShadeSwatch,
} from '@/lib/catalog';
import { buildWhatsAppUrl } from '@/lib/brand';
import { useConcierge } from './ConciergeProvider';

const COLLECTIONS: ('All' | ShadeCollectionTitle)[] = [
  'All',
  ...SHADE_COLLECTION_META.map((m) => m.title),
];

export function CollectionsExplorer() {
  const { setConciergeContext, openBookingDrawer } = useConcierge();
  const [activeCollection, setActiveCollection] = useState<'All' | ShadeCollectionTitle>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [trayIds, setTrayIds] = useState<string[]>(['bahadurabad-linen', 'chalkstone-rockwall']);

  const filteredShades = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SHADE_COLLECTIONS.filter((shade) => {
      const matchesCat = activeCollection === 'All' || shade.collection === activeCollection;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        shade.name.toLowerCase().includes(q) ||
        shade.code.toLowerCase().includes(q) ||
        shade.undertone.toLowerCase().includes(q) ||
        shade.bestFor.toLowerCase().includes(q) ||
        shade.collection.toLowerCase().includes(q)
      );
    });
  }, [activeCollection, searchQuery]);

  const trayShades = useMemo(
    () => SHADE_COLLECTIONS.filter((s) => trayIds.includes(s.id)),
    [trayIds]
  );

  const toggleTrayShade = (shade: ShadeSwatch) => {
    setTrayIds((prev) => {
      let next: string[];
      if (prev.includes(shade.id)) {
        next = prev.filter((id) => id !== shade.id);
      } else if (prev.length >= 3) {
        next = [...prev.slice(1), shade.id];
      } else {
        next = [...prev, shade.id];
      }

      const selectedList = SHADE_COLLECTIONS.filter((s) => next.includes(s.id))
        .map((s) => `${s.name} (${s.code})`)
        .join(', ');

      if (selectedList) {
        setConciergeContext(
          `Assalam-o-Alaikum Dura-Pro Team, I would like to order physical sample boards for these shades: ${selectedList}.`,
          `Samples (${next.length})`
        );
      }
      return next;
    });
  };

  const sampleOrderWhatsApp = buildWhatsAppUrl(
    `Assalam-o-Alaikum Dura-Pro Team, please arrange physical daylight sample boards for my curated palette:\n${trayShades
      .map((s) => `• ${s.code} ${s.name} (${s.recommendedSheen}, LRV ${s.lrv})`)
      .join('\n')}`
  );

  return (
    <div className="w-full px-6 py-14 sm:px-10 lg:px-14 lg:py-20">
      {/* Filter & Search Bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-stone pb-6 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Shade collections">
          {COLLECTIONS.map((col) => {
            const active = activeCollection === col;
            return (
              <button
                key={col}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveCollection(col)}
                className={`h-11 border px-4 text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'border-umber bg-umber text-offwhite'
                    : 'border-stone bg-alabaster text-espresso hover:border-umber'
                }`}
              >
                {col}
              </button>
            );
          })}
        </div>

        <div className="w-full lg:w-80">
          <label htmlFor="shade-search" className="sr-only">
            Search shades by name, code, or undertone
          </label>
          <input
            id="shade-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search shade, code, or tone..."
            className="h-11 w-full border border-stone bg-alabaster px-4 text-sm font-medium text-espresso placeholder:text-taupe/60"
          />
        </div>
      </div>

      {/* Physical Sample Board Tray */}
      <div className="mt-8 border border-stone bg-umber p-6 text-offwhite sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <p className="text-xs font-bold tracking-[0.16em] text-champagne uppercase">
              Physical Sample Board Tray · Up to 3 Boards
            </p>
            <p className="mt-1.5 text-sm font-medium text-offwhite/85">
              Pick up to 3 shades or Rockwall textures to test in your villa daylight or builder
              mockup wall.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {trayShades.map((shade) => (
              <div
                key={shade.id}
                className="flex items-center gap-2.5 border border-champagne/35 bg-[#0E2049] px-3 py-2 text-xs font-bold"
              >
                <span
                  className="h-5 w-5 shrink-0 border border-offwhite/30"
                  style={{ backgroundColor: shade.hex }}
                  aria-hidden="true"
                />
                <span className="whitespace-nowrap text-offwhite">
                  {shade.code} {shade.name}
                </span>
                <button
                  type="button"
                  onClick={() => toggleTrayShade(shade)}
                  aria-label={`Remove ${shade.name} from sample tray`}
                  className="text-offwhite/70 hover:text-offwhite"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}

            {trayShades.length > 0 && (
              <a
                href={sampleOrderWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-terracotta px-6 text-xs font-bold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#DC610D]"
              >
                <span>Order Boards on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Swatch Catalog Grid */}
      {filteredShades.length === 0 ? (
        <div className="mt-10 border border-stone bg-alabaster p-12 text-center">
          <p className="font-sans text-2xl font-extrabold text-espresso">
            No matching architectural shades found.
          </p>
          <p className="mt-2 text-sm font-medium text-taupe">
            Clear your search or request custom spectrometer tinting from our Bahadurabad studio.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setActiveCollection('All');
            }}
            className="mt-5 h-11 rounded-full bg-umber px-6 text-xs font-bold text-offwhite"
          >
            Reset Archive Filters
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredShades.map((shade) => {
            const inTray = trayIds.includes(shade.id);
            return (
              <article
                key={shade.id}
                className="flex flex-col justify-between border border-stone bg-alabaster"
              >
                <div>
                  <div
                    className="relative h-48 w-full border-b border-stone"
                    style={{ backgroundColor: shade.hex }}
                  >
                    <span className="absolute bottom-3 left-3 bg-umber/90 px-2.5 py-1 font-mono text-[11px] font-bold text-offwhite tabular-nums">
                      {shade.code} · LRV {shade.lrv}
                    </span>
                  </div>

                  <div className="p-5">
                    <p className="text-[11px] font-bold tracking-[0.14em] text-slate-navy uppercase">
                      {shade.recommendedSheen}
                    </p>
                    <h2 className="mt-1.5 font-sans text-2xl font-extrabold tracking-[-0.02em] text-espresso">
                      {shade.name}
                    </h2>
                    <p className="mt-2 text-xs font-medium leading-relaxed text-taupe">
                      {shade.description}
                    </p>
                    <p className="mt-3 text-xs font-semibold text-espresso">
                      <span className="text-taupe">Best for: </span>
                      {shade.bestFor}
                    </p>
                  </div>
                </div>

                <div className="border-t border-stone p-4">
                  <button
                    type="button"
                    onClick={() => toggleTrayShade(shade)}
                    className={`inline-flex h-11 w-full items-center justify-center gap-2 border text-xs font-bold transition-colors ${
                      inTray
                        ? 'border-terracotta bg-terracotta text-white'
                        : 'border-stone bg-travertine text-espresso hover:border-umber hover:bg-umber hover:text-offwhite'
                    }`}
                  >
                    {inTray ? (
                      <>
                        <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Selected for Sample Board</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Add to Sample Tray</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Custom Architectural Tinting Callout */}
      <div className="mt-14 flex flex-col items-start justify-between gap-6 border border-stone bg-umber p-8 text-offwhite sm:p-10 md:flex-row md:items-center">
        <div>
          <p className="text-xs font-bold tracking-[0.16em] text-champagne uppercase">
            Custom Tinting · Homeowner &amp; Builder Batches
          </p>
          <h2 className="mt-2 font-sans text-2xl font-extrabold tracking-[-0.025em] text-offwhite sm:text-4xl">
            Need a Custom NCS, RAL, or Bespoke Rockwall Mix?
          </h2>
          <p className="mt-2 max-w-2xl text-sm font-medium text-offwhite/80">
            We match international shade specs and trowel custom mineral samples on your wall —
            for single villas with full labor or 500-drum developer orders.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openBookingDrawer('Physical Sample Board Consultation')}
          className="inline-flex h-13 shrink-0 items-center justify-center gap-2 rounded-full bg-terracotta px-7 text-sm font-bold text-white whitespace-nowrap transition-colors hover:bg-[#DC610D]"
        >
          <span>Book Sample Consultation</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
