'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, ArrowRight, ArrowUpRight } from 'lucide-react';
import { LANDMARK_PROJECTS } from '@/lib/catalog';
import { ArchitecturalImage } from './ArchitecturalImage';
import { useConcierge } from './ConciergeProvider';

const GOOGLE_REVIEWS_URL = 'https://www.google.com/maps?cid=11376252692449333725';

export function TestimonialsSection() {
  const { openBookingDrawer } = useConcierge();
  const featuredLandmarks = LANDMARK_PROJECTS.filter((p) => p.featured && p.image).slice(0, 6);

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="flex min-h-[calc(100svh-4rem)] w-full snap-start flex-col justify-between border-b border-stone bg-alabaster px-4 py-5 sm:min-h-[calc(100svh-5rem)] sm:px-10 sm:py-6 lg:px-14"
    >
      {/* Full-Width Bold Header */}
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end sm:gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-navy sm:text-xs">
            Proven Across Karachi
          </p>
          <h2
            id="testimonials-heading"
            className="mt-1 font-sans text-[clamp(1.75rem,4vw,3.5rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-espresso text-balance"
          >
            50+ Towers &amp; Landmarks.
          </h2>
        </div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-navy underline underline-offset-4 whitespace-nowrap shrink-0 hover:opacity-80 sm:text-sm"
        >
          <span>Explore full project portfolio</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
        </Link>
      </div>

      {/* Full-Width 6-Landmark Visual Grid (2x3 on mobile, 3x2 on desktop) */}
      <div className="mt-4 grid w-full grid-cols-2 gap-2.5 sm:mt-5 sm:gap-4 lg:grid-cols-3">
        {featuredLandmarks.map((project) => {
          const cardContent = (
            <>
              <ArchitecturalImage
                src={project.image!}
                alt={project.imageAlt || project.name}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover object-[50%_20%] transition-transform duration-500 group-hover:scale-[1.03]"
                fallbackLabel={project.name}
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0A183B]/95 via-[#0A183B]/35 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-2.5 sm:p-4">
                {project.developerLogo && (
                  <div className="mb-1 inline-flex h-5 items-center justify-center bg-umber/90 px-1.5 py-0.5 sm:mb-1.5 sm:h-7 sm:px-2">
                    <Image
                      src={project.developerLogo}
                      alt={`${project.developer} logo`}
                      width={72}
                      height={32}
                      className="h-3.5 w-auto object-contain sm:h-5"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}
                <p className="font-sans text-xs font-extrabold leading-tight tracking-[-0.02em] text-offwhite sm:text-base lg:text-lg">
                  {project.name}
                </p>
                <p className="mt-0.5 line-clamp-1 text-[10px] font-medium text-offwhite/85 sm:text-xs">
                  {project.area} · {project.developer}
                </p>
                {project.projectUrl && (
                  <p className="mt-1 hidden items-center gap-1 text-xs font-bold text-champagne sm:inline-flex">
                    <span>View project</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </p>
                )}
              </div>
            </>
          );

          return project.projectUrl ? (
            <a
              key={project.id}
              href={project.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-[16/10] overflow-hidden border border-stone bg-umber lg:aspect-[2/1]"
            >
              {cardContent}
            </a>
          ) : (
            <Link
              key={project.id}
              href="/projects"
              className="group relative aspect-[16/10] overflow-hidden border border-stone bg-umber lg:aspect-[2/1]"
            >
              {cardContent}
            </Link>
          );
        })}
      </div>

      {/* Authentic Google Reviews Integration Panel (Zero Fake Reviews) */}
      <div className="mt-4 flex flex-col justify-between gap-3.5 border border-stone bg-travertine p-4 sm:mt-5 sm:gap-5 sm:p-6 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-navy sm:text-xs">
            <MapPin className="h-3.5 w-3.5 text-terracotta shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
            <span>Official Google Business Profile</span>
          </p>
          <h3 className="mt-1.5 font-sans text-lg font-extrabold leading-tight tracking-[-0.025em] text-espresso sm:mt-2 sm:text-2xl">
            Read Verified Client Reviews on Google.
          </h3>
          <p className="mt-1 text-xs font-medium leading-relaxed text-taupe sm:text-sm">
            No fabricated quotes — inspect real homeowner and developer reviews directly on our
            official Google Maps profile.
          </p>
        </div>

        <div className="grid grid-cols-2 items-center gap-2.5 sm:flex sm:flex-wrap sm:gap-3 shrink-0">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="google-reviews-link"
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-terracotta px-3.5 text-xs font-bold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#DC610D] sm:h-12 sm:gap-2 sm:px-6 sm:text-sm"
          >
            <span>Google Reviews</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => openBookingDrawer('Complimentary Site Inspection')}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border-2 border-umber px-3.5 text-xs font-bold text-espresso whitespace-nowrap shrink-0 transition-colors hover:bg-umber hover:text-offwhite sm:h-12 sm:gap-2 sm:px-6 sm:text-sm"
          >
            <span>Free Site Visit</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
