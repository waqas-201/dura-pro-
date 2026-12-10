'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Star, ShieldCheck, ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  LANDMARK_PROJECTS,
  VILLA_TESTIMONIALS,
  VillaTestimonial,
  filterTestimonialsByArea,
  getAverageTestimonialRating,
} from '@/lib/catalog';
import { ArchitecturalImage } from './ArchitecturalImage';
import { useConcierge } from './ConciergeProvider';

type AreaFilter = 'all' | VillaTestimonial['areaGroup'];

const FILTER_OPTIONS: { id: AreaFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'dha', label: 'DHA Phases 1–8' },
  { id: 'clifton', label: 'Clifton' },
];

export function TestimonialsSection() {
  const { openBookingDrawer } = useConcierge();
  const [activeFilter, setActiveFilter] = useState<AreaFilter>('all');

  const visibleReviews = filterTestimonialsByArea(activeFilter);
  const averageRating = getAverageTestimonialRating(VILLA_TESTIMONIALS);
  const featuredLandmarks = LANDMARK_PROJECTS.filter((p) => p.featured && p.image).slice(0, 3);

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="flex min-h-[calc(100svh-4rem)] w-full flex-col justify-between border-b border-stone bg-alabaster px-6 py-10 sm:min-h-[calc(100svh-5rem)] sm:px-10 sm:py-12 lg:px-14"
    >
      {/* Full-Width Bold Header */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold tracking-[0.14em] text-slate-navy sm:text-sm">
            Proven Across Karachi
          </p>
          <h2
            id="testimonials-heading"
            className="mt-2 font-sans text-[clamp(2.25rem,4.6vw,4.25rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-espresso text-balance"
          >
            16 Landmarks. 5.0-Rated Villas.
          </h2>
        </div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-navy underline underline-offset-4 whitespace-nowrap shrink-0 hover:opacity-80"
        >
          <span>See all 16 projects</span>
          <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </Link>
      </div>

      {/* Full-Width 3-Photo Visual Landmark Strip */}
      <div className="mt-7 grid w-full grid-cols-1 gap-5 sm:grid-cols-3">
        {featuredLandmarks.map((project) => (
          <Link
            key={project.id}
            href="/projects"
            className="group relative aspect-[16/9] overflow-hidden border border-stone bg-travertine"
          >
            <ArchitecturalImage
              src={project.image!}
              alt={project.imageAlt || project.name}
              fill
              sizes="(max-width: 640px) 100vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              fallbackLabel={project.name}
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#0A183B]/88 via-[#0A183B]/20 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <p className="font-sans text-xl font-extrabold tracking-[-0.02em] text-offwhite leading-tight">
                {project.name}
              </p>
              <p className="mt-1 text-xs font-medium text-offwhite/85">
                {project.area} · {project.developer}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {/* Verified Reviews Rating & Filter Row */}
      <div className="mt-8 flex flex-col justify-between gap-4 border-t border-stone pt-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xl font-semibold text-espresso tabular-nums whitespace-nowrap">
            {averageRating.toFixed(1)} / 5.0
          </span>
          <div
            className="flex items-center gap-0.5 text-terracotta"
            aria-label={`Rated ${averageRating.toFixed(1)} out of 5 stars`}
          >
            {Array.from({ length: 5 }).map((_, idx) => (
              <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
            ))}
          </div>
          <span className="text-xs font-semibold text-taupe sm:text-sm">
            Verified DHA &amp; Clifton Owners
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Filter villa reviews by neighborhood"
          className="flex max-w-full flex-wrap border border-stone bg-travertine/50"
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
                className={`px-3.5 py-2 text-xs font-bold whitespace-nowrap transition-colors sm:px-4 ${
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

      {/* Full-Width Scannable Villa Review Grid */}
      <div className="mt-5 grid w-full grid-cols-1 gap-5 lg:grid-cols-2">
        {visibleReviews.map((review) => (
          <article
            key={review.id}
            className="flex flex-col justify-between border border-stone bg-travertine p-6"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div
                    className="flex items-center gap-0.5 text-terracotta"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-sm font-bold text-slate-navy">
                    <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{review.ownerName}</span>
                  </span>
                </div>
                <span className="font-mono text-xs font-medium text-taupe tabular-nums">
                  {review.neighborhood} · {review.duration}
                </span>
              </div>

              <blockquote className="mt-3.5 font-sans text-base font-bold leading-snug tracking-[-0.01em] text-espresso sm:text-lg">
                “{review.quote}”
              </blockquote>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 border-t border-stone pt-4 text-xs sm:grid-cols-2 sm:text-sm">
              <div>
                <span className="font-mono font-semibold text-terracotta">Before: </span>
                <span className="text-taupe">{review.beforeNote}</span>
              </div>
              <div>
                <span className="font-mono font-semibold text-slate-navy">After: </span>
                <span className="font-medium text-espresso">{review.afterNote}</span>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Full-Width Direct Action Row */}
      <div className="mt-7 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <p className="text-sm font-semibold text-taupe">
          Want the same clean handover for your DHA or Clifton home?
        </p>
        <button
          type="button"
          onClick={() =>
            openBookingDrawer(
              activeFilter === 'dha'
                ? 'Exterior & Coastal Facade Protection'
                : 'Interior Architectural Painting'
            )
          }
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-umber px-7 text-sm font-bold text-offwhite whitespace-nowrap shrink-0 transition-colors hover:bg-slate-navy"
        >
          <span>Book Free Villa Audit</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
