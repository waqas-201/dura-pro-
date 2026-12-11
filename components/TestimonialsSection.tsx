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
      className="flex min-h-[calc(100svh-4rem)] w-full scroll-mt-16 flex-col justify-between border-b border-stone bg-alabaster px-6 py-12 sm:min-h-[calc(100svh-5rem)] sm:scroll-mt-20 sm:px-10 sm:py-14 lg:px-14"
    >
      {/* Full-Width Bold Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-navy sm:text-sm">
            Proven Across Karachi
          </p>
          <h2
            id="testimonials-heading"
            className="mt-2 font-sans text-[clamp(2.25rem,4.6vw,4.25rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-espresso text-balance"
          >
            50+ Towers &amp; Landmarks.
          </h2>
        </div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-navy underline underline-offset-4 whitespace-nowrap shrink-0 hover:opacity-80"
        >
          <span>Explore full project portfolio</span>
          <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </Link>
      </div>

      {/* Full-Width 6-Landmark Visual Strip (3x2 on desktop) */}
      <div className="mt-8 grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {featuredLandmarks.map((project) => {
          const cardContent = (
            <>
              <ArchitecturalImage
                src={project.image!}
                alt={project.imageAlt || project.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover object-[50%_20%] transition-transform duration-500 group-hover:scale-[1.03]"
                fallbackLabel={project.name}
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0A183B]/95 via-[#0A183B]/30 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-5">
                {project.developerLogo && (
                  <div className="mb-2 inline-flex h-8 items-center justify-center bg-umber/90 px-2.5 py-1">
                    <Image
                      src={project.developerLogo}
                      alt={`${project.developer} logo`}
                      width={72}
                      height={32}
                      className="h-6 w-auto object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}
                <p className="font-sans text-lg font-extrabold leading-tight tracking-[-0.02em] text-offwhite sm:text-xl">
                  {project.name}
                </p>
                <p className="mt-1 text-xs font-medium text-offwhite/85">
                  {project.area} · {project.developer}
                </p>
                {project.projectUrl && (
                  <p className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-champagne">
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
              className="group relative aspect-[4/3] overflow-hidden border border-stone bg-umber"
            >
              {cardContent}
            </a>
          ) : (
            <Link
              key={project.id}
              href="/projects"
              className="group relative aspect-[4/3] overflow-hidden border border-stone bg-umber"
            >
              {cardContent}
            </Link>
          );
        })}
      </div>

      {/* Authentic Google Reviews Integration Panel (Zero Fake Reviews) */}
      <div className="mt-8 flex flex-col justify-between gap-6 border border-stone bg-travertine p-7 sm:p-10 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-slate-navy">
            <MapPin className="h-4 w-4 text-terracotta shrink-0" aria-hidden="true" />
            <span>Official Google Business Profile</span>
          </p>
          <h3 className="mt-3 font-sans text-2xl font-extrabold leading-tight tracking-[-0.025em] text-espresso sm:text-3xl">
            Read Verified Client Reviews on Google.
          </h3>
          <p className="mt-2 text-sm font-medium leading-relaxed text-taupe sm:text-base">
            No fabricated quotes — inspect real homeowner and developer reviews directly on our
            official Google Maps profile.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3.5 shrink-0">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="google-reviews-link"
            className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-terracotta px-7 text-sm font-bold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#DC610D]"
          >
            <span>View Google Reviews</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => openBookingDrawer('Complimentary Site Inspection')}
            className="inline-flex h-13 items-center justify-center gap-2 rounded-full border-2 border-umber px-7 text-sm font-bold text-espresso whitespace-nowrap shrink-0 transition-colors hover:bg-umber hover:text-offwhite"
          >
            <span>Book Free Site Visit</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
