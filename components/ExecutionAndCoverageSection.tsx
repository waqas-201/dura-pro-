'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ASSETS } from '@/lib/brand';
import { EXECUTION_STEPS, KARACHI_AREAS, HOME_FAQS } from '@/lib/catalog';
import { ArchitecturalImage } from './ArchitecturalImage';
import { useConcierge } from './ConciergeProvider';

export function ExecutionAndCoverageSection() {
  const { openBookingDrawer } = useConcierge();
  const [activeAreaId, setActiveAreaId] = useState(KARACHI_AREAS[0].id);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const selectedArea = KARACHI_AREAS.find((a) => a.id === activeAreaId) || KARACHI_AREAS[0];

  return (
    <>
      {/* Band 1: The Dura-Pro 6-Step Execution Standard (Dark Editorial Band) */}
      <section className="border-b border-stone bg-umber py-20 text-offwhite lg:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left Intro + Editorial Craft Photo */}
            <div className="lg:col-span-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-champagne">
                The Dura-Pro Standard
              </p>
              <h2 className="mt-3 font-serif text-3xl font-normal leading-tight text-offwhite sm:text-4xl lg:text-[42px]">
                Six Steps Between Raw Masonry &amp; Gallery Quietude
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-offwhite/75 sm:text-base">
                Great paintwork fails beneath the surface when preparation is rushed. Every
                residential villa and high-rise contract follows the same disciplined sequence.
              </p>

              <div className="relative mt-8 aspect-[4/3] w-full overflow-hidden border border-champagne/25">
                <ArchitecturalImage
                  src={ASSETS.craftsmanPlaster}
                  alt="Master Dura-Pro architectural artisan hand-troweling warm mineral plaster with crisp masked edges"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                  fallbackLabel="Dura-Pro Craftsmanship"
                />
              </div>
            </div>

            {/* Right 6-Step Architectural Sequence */}
            <div className="grid grid-cols-1 gap-px border border-champagne/20 bg-champagne/20 sm:grid-cols-2 lg:col-span-7">
              {EXECUTION_STEPS.map((step) => (
                <div key={step.number} className="flex flex-col justify-between bg-umber p-6 sm:p-7">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-mono text-xs text-champagne tabular-nums">
                        {step.number}.
                      </span>
                      <span className="text-[11px] uppercase tracking-[0.14em] text-offwhite/55">
                        {step.metric}
                      </span>
                    </div>
                    <h3 className="mt-3 font-serif text-2xl font-normal text-offwhite">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-offwhite/75">
                      {step.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Band 2: Hyper-Local Karachi Area Coverage & FAQ Accordion */}
      <section className="bg-alabaster py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            {/* Left: Karachi Neighborhood Engineering */}
            <div className="lg:col-span-6">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
                Hyper-Local Karachi Coverage
              </p>
              <h2 className="mt-3 font-serif text-3xl font-normal leading-tight text-espresso sm:text-4xl">
                Coating Specs Tailored to Your Neighborhood
              </h2>

              <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Karachi neighborhoods served">
                {KARACHI_AREAS.map((area) => {
                  const active = area.id === activeAreaId;
                  return (
                    <button
                      key={area.id}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => setActiveAreaId(area.id)}
                      className={`h-9 border px-3.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                        active
                          ? 'border-umber bg-umber text-offwhite'
                          : 'border-stone bg-travertine text-espresso hover:border-espresso/40'
                      }`}
                    >
                      {area.name}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 border border-stone bg-travertine p-6 sm:p-8">
                <p className="text-xs text-taupe">{selectedArea.zone}</p>
                <h3 className="mt-1.5 font-serif text-2xl font-normal text-espresso">
                  {selectedArea.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-espresso/90">
                  {selectedArea.focus}
                </p>
                <p className="mt-4 border-t border-stone pt-4 text-sm leading-relaxed text-taupe">
                  <span className="font-medium text-espresso">Micro-Climate Engineering: </span>
                  {selectedArea.climateNote}
                </p>
                <p className="mt-4 text-xs text-taupe">
                  <span className="font-medium text-espresso">Recommended Systems: </span>
                  {selectedArea.recommendedSystems.join(' · ')}
                </p>
                <button
                  type="button"
                  onClick={() => openBookingDrawer()}
                  className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-umber px-6 text-xs font-medium text-offwhite transition-opacity hover:opacity-90"
                >
                  Book Free Inspection in {selectedArea.name}
                </button>
              </div>
            </div>

            {/* Right: FAQ Accordion */}
            <div className="lg:col-span-6">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
                Technical &amp; Process Questions
              </p>
              <h2 className="mt-3 font-serif text-3xl font-normal leading-tight text-espresso sm:text-4xl">
                Frequently Asked Questions
              </h2>

              <div className="mt-6 border-t border-stone">
                {HOME_FAQS.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div key={faq.question} className="border-b border-stone">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 py-5 text-left"
                      >
                        <span className="font-serif text-xl font-normal text-espresso">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-taupe transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="pb-5 pr-8 text-sm leading-relaxed text-taupe">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
