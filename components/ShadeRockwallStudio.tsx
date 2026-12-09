'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Check, ArrowUpRight } from 'lucide-react';
import { ASSETS } from '@/lib/brand';
import {
  SHADE_COLLECTIONS,
  SHADE_COLLECTION_META,
  ShadeCollectionTitle,
  ShadeSwatch,
} from '@/lib/catalog';
import { ArchitecturalImage } from './ArchitecturalImage';
import { useConcierge } from './ConciergeProvider';

const SHEENS: ShadeSwatch['recommendedSheen'][] = [
  'Velvet Matte',
  'Eggshell',
  'Stone Rockwall',
];

const SCENES = [
  { id: 'salon', label: 'Villa Salon', image: ASSETS.studioSalon, alt: 'Architectural salon preview' },
  { id: 'facade', label: 'Coastal Facade', image: ASSETS.coastalTower, alt: 'Coastal tower facade preview' },
  { id: 'texture', label: 'Mineral Detail', image: ASSETS.rockwallTexture, alt: 'Rockwall mineral surface preview' },
] as const;

export function ShadeRockwallStudio() {
  const { setConciergeContext, openBookingDrawer } = useConcierge();
  const [activeCollection, setActiveCollection] =
    useState<ShadeCollectionTitle>('2027 Signature Neutrals');
  const [selectedShade, setSelectedShade] = useState<ShadeSwatch>(SHADE_COLLECTIONS[0]);
  const [activeSheen, setActiveSheen] =
    useState<ShadeSwatch['recommendedSheen']>('Velvet Matte');
  const [activeSceneId, setActiveSceneId] = useState<(typeof SCENES)[number]['id']>('salon');
  const [sampleRequested, setSampleRequested] = useState<string | null>(null);

  const visibleSwatches = SHADE_COLLECTIONS.filter((s) => s.collection === activeCollection);
  const currentMeta =
    SHADE_COLLECTION_META.find((m) => m.title === activeCollection) || SHADE_COLLECTION_META[0];
  const currentScene = SCENES.find((s) => s.id === activeSceneId) || SCENES[0];

  const handleSelectCollection = (col: ShadeCollectionTitle) => {
    setActiveCollection(col);
    const first = SHADE_COLLECTIONS.find((s) => s.collection === col);
    if (first) {
      setSelectedShade(first);
      setActiveSheen(first.recommendedSheen);
      if (col === 'Rockwall & Natural Stone Textures') setActiveSceneId('texture');
      else if (col === 'Coastal & Weather-Shield Exteriors') setActiveSceneId('facade');
      else setActiveSceneId('salon');
      setSampleRequested(null);
    }
  };

  const handleSelectShade = (shade: ShadeSwatch) => {
    setSelectedShade(shade);
    setActiveSheen(shade.recommendedSheen);
    setSampleRequested(null);
    setConciergeContext(
      `Assalam-o-Alaikum Dura-Pro Team, I would like to request a physical sample board for ${shade.name} (${shade.code}) in ${shade.recommendedSheen} finish.`,
      `Sample: ${shade.code}`
    );
  };

  const handleRequestSample = () => {
    const msg = `Assalam-o-Alaikum Dura-Pro Team, please arrange a complimentary physical sample board for ${selectedShade.name} (${selectedShade.code}) in ${activeSheen} finish for my Karachi property.`;
    setConciergeContext(msg, `Sample: ${selectedShade.code}`);
    setSampleRequested(selectedShade.name);
  };

  return (
    <section id="studio" className="border-b border-stone bg-travertine py-20 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-stone pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
              Curated Shade &amp; Mineral Texture Studio · DP-101 to DP-411
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal leading-tight text-espresso sm:text-4xl lg:text-[42px]">
              Architectural Palettes Tested Under Karachi Daylight
            </h2>
          </div>

          <Link
            href="/collections"
            className="inline-flex items-center gap-2 text-sm font-medium text-espresso underline underline-offset-4 whitespace-nowrap shrink-0 hover:opacity-75"
          >
            <span>Open Complete 16-Shade Archive</span>
            <ArrowUpRight className="h-4 w-4 text-taupe" />
          </Link>
        </div>

        {/* Collection Filter Bar */}
        <div
          role="tablist"
          aria-label="Color and Rockwall collections"
          className="mt-8 flex flex-wrap gap-2"
        >
          {SHADE_COLLECTION_META.map((collection) => {
            const active = activeCollection === collection.title;
            return (
              <button
                key={collection.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => handleSelectCollection(collection.title)}
                className={`h-10 px-4 text-xs font-medium tracking-[0.04em] whitespace-nowrap shrink-0 border transition-colors ${
                  active
                    ? 'border-umber bg-umber text-offwhite'
                    : 'border-stone bg-alabaster text-espresso hover:bg-alabaster/70'
                }`}
              >
                {collection.title}
              </button>
            );
          })}
        </div>

        <p className="mt-4 max-w-3xl text-sm text-taupe">{currentMeta.subtitle}</p>

        {/* Studio Main Grid */}
        <div className="mt-6 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Live Architectural Preview Canvas */}
          <div className="flex flex-col border border-stone bg-alabaster lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone px-4 py-3 sm:px-5">
              <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Architectural scene switcher">
                {SCENES.map((scene) => (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => setActiveSceneId(scene.id)}
                    className={`h-8 px-2.5 text-xs whitespace-nowrap shrink-0 transition-colors ${
                      activeSceneId === scene.id
                        ? 'bg-umber text-offwhite font-medium'
                        : 'text-taupe hover:text-espresso'
                    }`}
                  >
                    {scene.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1" role="group" aria-label="Finish sheen selector">
                {SHEENS.map((sheen) => (
                  <button
                    key={sheen}
                    type="button"
                    onClick={() => setActiveSheen(sheen)}
                    className={`h-8 border px-2.5 text-[11px] whitespace-nowrap shrink-0 transition-colors ${
                      activeSheen === sheen
                        ? 'border-espresso bg-travertine font-medium text-espresso'
                        : 'border-transparent text-taupe hover:text-espresso'
                    }`}
                  >
                    {sheen}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative min-h-[340px] flex-1 overflow-hidden sm:min-h-[420px]">
              <ArchitecturalImage
                src={currentScene.image}
                alt={`${currentScene.alt} previewed in ${selectedShade.name}`}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
                fallbackLabel={selectedShade.name}
              />

              {/* Architectural Color Wash Simulation Layer */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-colors duration-300"
                style={{
                  backgroundColor: selectedShade.hex,
                  mixBlendMode: 'multiply',
                  opacity: selectedShade.lrv < 25 ? 0.58 : 0.34,
                }}
              />

              {/* Sheen Optical Specular / Mineral Grain Layer */}
              {activeSheen === 'Eggshell' && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/12 to-white/22"
                />
              )}
              {activeSheen === 'Stone Rockwall' && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-25"
                  style={{
                    backgroundImage:
                      'radial-gradient(rgba(38,35,32,0.35) 1px, transparent 1px), radial-gradient(rgba(246,243,238,0.45) 1px, transparent 1px)',
                    backgroundSize: '10px 10px',
                    backgroundPosition: '0 0, 5px 5px',
                  }}
                />
              )}

              {/* Bottom Swatch Specimen Bar */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-umber/85 via-umber/45 to-transparent p-5 sm:p-6">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div
                      className="h-12 w-12 shrink-0 border border-offwhite/40"
                      style={{ backgroundColor: selectedShade.hex }}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-champagne tabular-nums">
                        {selectedShade.code} · LRV {selectedShade.lrv} · {activeSheen}
                      </p>
                      <p className="font-serif text-2xl text-offwhite">{selectedShade.name}</p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-offwhite/80 tabular-nums whitespace-nowrap">
                    {selectedShade.hex}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Tactile Swatch Picker & Spec Dossier */}
          <div className="flex flex-col justify-between border border-stone bg-alabaster p-6 sm:p-8 lg:col-span-5">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
                {currentMeta.shortTitle} · Select Swatch
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3.5">
                {visibleSwatches.map((swatch) => {
                  const isSelected = swatch.id === selectedShade.id;
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      onClick={() => handleSelectShade(swatch)}
                      className={`group text-left border p-2.5 transition-colors ${
                        isSelected
                          ? 'border-espresso bg-travertine'
                          : 'border-stone bg-alabaster hover:border-espresso/40'
                      }`}
                    >
                      <div
                        className="h-20 w-full border border-stone/70"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <div className="mt-2.5 flex items-baseline justify-between gap-2">
                        <span className="font-serif text-[15px] text-espresso leading-snug">
                          {swatch.name}
                        </span>
                        <span className="font-mono text-[11px] text-taupe tabular-nums whitespace-nowrap shrink-0">
                          {swatch.code}
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-[11px] text-taupe tabular-nums">
                        LRV {swatch.lrv} · {swatch.recommendedSheen}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Selected Shade Architectural Notes */}
              <div className="mt-6 border-t border-stone pt-5 space-y-2.5 text-sm">
                <p className="leading-relaxed text-espresso">{selectedShade.description}</p>
                <p className="text-xs leading-relaxed text-taupe">
                  <span className="font-medium text-espresso">Undertone: </span>
                  {selectedShade.undertone}
                </p>
                <p className="text-xs leading-relaxed text-taupe">
                  <span className="font-medium text-espresso">Best for: </span>
                  {selectedShade.bestFor}
                </p>
                <p className="text-xs leading-relaxed text-taupe">
                  <span className="font-medium text-espresso">Pairing: </span>
                  {selectedShade.pairingNote}
                </p>
              </div>
            </div>

            <div className="mt-7 space-y-3 border-t border-stone pt-5">
              {sampleRequested === selectedShade.name ? (
                <div
                  role="status"
                  className="flex items-start gap-3 border border-stone bg-travertine p-4 text-xs text-espresso"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-slate-navy" />
                  <div>
                    <p className="font-medium">
                      Sample board queued for {selectedShade.name} ({activeSheen}).
                    </p>
                    <p className="mt-1 text-taupe">
                      Your WhatsApp Concierge pill is now pre-filled, or schedule an on-site visit
                      to inspect it in natural daylight.
                    </p>
                    <button
                      type="button"
                      onClick={() => openBookingDrawer('Physical Sample Board Consultation')}
                      className="mt-2 font-medium text-espresso underline underline-offset-4"
                    >
                      Book Sample Board Delivery
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleRequestSample}
                  className="inline-flex h-12 w-full items-center justify-center rounded-full bg-umber px-6 text-sm font-medium text-offwhite transition-opacity hover:opacity-90"
                >
                  Request Free Physical Sample Board
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
