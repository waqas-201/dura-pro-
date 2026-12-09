'use client';

import React, { useState } from 'react';
import { Star, ShieldCheck, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import {
  VILLA_TESTIMONIALS,
  VillaTestimonial,
  filterTestimonialsByArea,
  getAverageTestimonialRating,
} from '@/lib/catalog';
import { useConcierge } from './ConciergeProvider';

type AreaFilter = 'all' | VillaTestimonial['areaGroup'];

const FILTER_OPTIONS: { id: AreaFilter; label: string }[] = [
  { id: 'all', label: 'All Residences' },
  { id: 'dha', label: 'DHA Phases 1–8' },
  { id: 'clifton', label: 'Clifton' },
];

export function TestimonialsSection() {
  const { openBookingDrawer } = useConcierge();
  const [activeFilter, setActiveFilter] = useState<AreaFilter>('all');

  const visibleReviews = filterTestimonialsByArea(activeFilter);
  const averageRating = getAverageTestimonialRating(VILLA_TESTIMONIALS);

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="border-b border-stone bg-alabaster py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Section Header & Verified Rating Summary */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4">
              <span className="h-[2px] w-8 bg-terracotta shrink-0" aria-hidden="true" />
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
                Verified Private Villa Reviews · DHA &amp; Clifton
              </p>
            </div>
            <h2
              id="testimonials-heading"
              className="mt-4 font-serif text-3xl font-normal leading-tight text-espresso sm:text-4xl lg:text-[42px]"
            >
              Proven Inside Karachi’s Finest Coastal Homes
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-taupe sm:text-base">
              Unedited handover feedback and site-audit before-and-after notes from private
              homeowners across DHA Phases 1–8 and Clifton.
            </p>
          </div>

          {/* Verified Rating Ledger & Area Filter */}
          <div className="flex w-full flex-col items-start gap-4 lg:w-auto lg:items-end">
            <div className="flex items-center gap-4 border border-stone bg-travertine px-4 py-3 sm:px-5">
              <div className="flex items-baseline gap-1.5 whitespace-nowrap shrink-0">
                <span className="font-mono text-xl font-semibold text-espresso tabular-nums">
                  {averageRating.toFixed(1)}
                </span>
                <span className="font-mono text-xs text-taupe">/ 5.0</span>
              </div>
              <div className="h-6 w-px bg-stone shrink-0" aria-hidden="true" />
              <div>
                <div
                  className="flex items-center gap-0.5 text-terracotta"
                  aria-label={`Rated ${averageRating.toFixed(1)} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-0.5 text-[11px] text-taupe">
                  Verified Google &amp; Site Handover Reviews
                </p>
              </div>
            </div>

            <div
              role="tablist"
              aria-label="Filter villa reviews by neighborhood"
              className="flex max-w-full flex-wrap border border-stone bg-alabaster"
            >
              {FILTER_OPTIONS.map((option) => {
                const isSelected = activeFilter === option.id;
                const count = filterTestimonialsByArea(option.id).length;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(option.id)}
                    className={`px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors sm:px-4 ${
                      isSelected
                        ? 'bg-umber text-offwhite'
                        : 'text-taupe hover:bg-travertine hover:text-espresso'
                    }`}
                  >
                    {option.label} ({count})
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Review Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {visibleReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between border border-stone bg-travertine p-6 sm:p-8"
            >
              <div>
                {/* Top Rating & Verification Row */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone pb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="flex items-center gap-0.5 text-terracotta"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-4 w-4 fill-current"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-slate-navy">
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Verified Owner</span>
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-taupe tabular-nums">
                    {review.completedDate} · {review.duration}
                  </span>
                </div>

                {/* Homeowner Quote */}
                <blockquote className="mt-5 font-serif text-xl leading-[1.5] text-espresso sm:text-[22px]">
                  “{review.quote}”
                </blockquote>

                {/* Owner & Executed System Attribution */}
                <div className="mt-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                  <div>
                    <p className="text-sm font-semibold text-espresso">{review.ownerName}</p>
                    <p className="text-xs text-taupe">
                      {review.neighborhood} · {review.propertySpec}
                    </p>
                  </div>
                  <div className="sm:text-right">
                    <p className="text-xs font-medium text-slate-navy">
                      {review.systemExecuted}
                    </p>
                    <p className="font-mono text-[11px] text-taupe">{review.shadeOrFinish}</p>
                  </div>
                </div>
              </div>

              {/* Structured Before & After Site Notes */}
              <div className="mt-6 grid grid-cols-1 gap-px border border-stone bg-stone sm:grid-cols-2">
                <div className="bg-alabaster p-4">
                  <p className="flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-taupe">
                    <AlertCircle className="h-3.5 w-3.5 text-terracotta shrink-0" aria-hidden="true" />
                    <span>Before · Site Audit</span>
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-espresso/85">
                    {review.beforeNote}
                  </p>
                </div>
                <div className="bg-alabaster p-4">
                  <p className="flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-slate-navy">
                    <CheckCircle2 className="h-3.5 w-3.5 text-slate-navy shrink-0" aria-hidden="true" />
                    <span>After · Handover</span>
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-espresso/85">
                    {review.afterNote}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Site Audit Prompt */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border border-stone bg-travertine px-6 py-5 sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="text-sm font-medium text-espresso">
              Planning a coastal facade, Rockwall elevation, or inhabited villa repaint in DHA or
              Clifton?
            </p>
            <p className="mt-1 text-xs text-taupe">
              Request our zero-fee digital moisture inspection and physical daylight sample boards.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              openBookingDrawer(
                activeFilter === 'dha'
                  ? 'Exterior & Coastal Facade Protection'
                  : 'Interior Architectural Painting'
              )
            }
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-umber px-6 text-xs font-medium tracking-[0.04em] text-offwhite whitespace-nowrap shrink-0 transition-colors hover:bg-slate-navy"
          >
            <span>Book Complimentary Villa Audit</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
