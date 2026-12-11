'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { LANDMARK_PROJECTS, LandmarkProject, filterProjectsByGroup } from '@/lib/catalog';
import { ArchitecturalImage } from './ArchitecturalImage';

const FILTERS: { id: 'all' | LandmarkProject['filterGroup']; label: string }[] = [
  { id: 'all', label: `All (${LANDMARK_PROJECTS.length})` },
  { id: 'high-rise', label: 'High-Rise Residential' },
  { id: 'coastal', label: 'Coastal & Clifton' },
  { id: 'commercial', label: 'Commercial & Malls' },
  { id: 'specialized', label: 'Sports & Specialized' },
];

function FeaturedProjectCard({
  project,
  priority,
}: {
  project: LandmarkProject;
  priority: boolean;
}) {
  const photos =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : project.image
        ? [project.image]
        : [];
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const currentSrc = photos[activePhotoIndex] || project.image!;

  return (
    <article className="flex flex-col border border-stone bg-alabaster">
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-stone bg-umber">
        <ArchitecturalImage
          src={currentSrc}
          alt={project.imageAlt || project.name}
          fill
          priority={priority}
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover object-[50%_20%]"
          fallbackLabel={project.name}
        />
      </div>

      {photos.length > 1 && (
        <div
          className="flex items-center gap-2 border-b border-stone bg-travertine px-4 py-2.5"
          aria-label={`${project.name} photo views`}
        >
          {photos.map((photoSrc, photoIdx) => {
            const selected = photoIdx === activePhotoIndex;
            return (
              <button
                key={photoSrc}
                type="button"
                onClick={() => setActivePhotoIndex(photoIdx)}
                aria-label={`View ${project.name} photo ${photoIdx + 1} of ${photos.length}`}
                aria-pressed={selected}
                className={`relative h-12 w-16 overflow-hidden border-2 transition-opacity ${
                  selected
                    ? 'border-terracotta opacity-100'
                    : 'border-stone opacity-70 hover:opacity-100'
                }`}
              >
                <Image
                  src={photoSrc}
                  alt={`${project.name} view ${photoIdx + 1}`}
                  fill
                  sizes="64px"
                  className="object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </button>
            );
          })}
          <span className="ml-auto font-mono text-[11px] font-semibold text-taupe tabular-nums">
            {activePhotoIndex + 1} / {photos.length}
          </span>
        </div>
      )}

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
        <div>
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs font-bold tracking-[0.12em] text-slate-navy uppercase">
                {project.area} · {project.type}
              </p>
              <h3 className="mt-2 font-sans text-2xl font-extrabold tracking-[-0.025em] text-espresso sm:text-3xl">
                {project.name}
              </h3>
              <p className="mt-1 text-sm font-bold text-terracotta">{project.developer}</p>
            </div>

            {project.developerLogo && (
              <div className="flex h-11 shrink-0 items-center justify-center bg-umber px-3 py-1.5">
                <Image
                  src={project.developerLogo}
                  alt={`${project.developer} logo`}
                  width={84}
                  height={38}
                  className="h-7 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            )}
          </div>

          <p className="mt-3 text-sm font-medium leading-relaxed text-taupe">{project.scope}</p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-stone pt-4">
          <div className="text-xs font-semibold text-espresso">
            <span className="text-taupe">System: </span>
            {project.systemUsed}
          </div>

          {project.projectUrl && (
            <a
              href={project.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-navy underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors hover:text-terracotta"
            >
              <span>View Complete Project</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProjectsPortfolioClient() {
  const [group, setGroup] = useState<'all' | LandmarkProject['filterGroup']>('all');
  const [query, setQuery] = useState('');

  const results = useMemo(() => filterProjectsByGroup(group, query), [group, query]);
  const featuredCases = LANDMARK_PROJECTS.filter((p) => p.featured && p.image);

  return (
    <>
      <div className="w-full px-6 py-16 sm:px-10 lg:px-14 lg:py-24">
        {/* Featured Visual Case Studies */}
        <div>
          <p className="text-xs font-bold tracking-[0.16em] text-slate-navy uppercase">
            Selected Architectural Case Studies
          </p>
          <h2 className="mt-3 font-sans text-[clamp(2rem,4vw,3.6rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-espresso">
            Signature Karachi Commissions.
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {featuredCases.slice(0, 6).map((project, idx) => (
              <FeaturedProjectCard key={project.id} project={project} priority={idx === 0} />
            ))}
          </div>
        </div>

        {/* Filterable Complete Verified Project Archive */}
        <div id="portfolio-ledger" className="mt-20 border-t border-stone pt-14">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-slate-navy uppercase">
                Complete Karachi Portfolio Ledger
              </p>
              <h2 className="mt-2 font-sans text-[clamp(2rem,3.6vw,3.2rem)] font-extrabold leading-[1] tracking-[-0.03em] text-espresso">
                All {LANDMARK_PROJECTS.length} Verified Landmarks.
              </h2>
            </div>

            <div className="w-full lg:w-80">
              <label htmlFor="project-search" className="sr-only">
                Search Karachi projects by name, developer, or neighborhood
              </label>
              <input
                id="project-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tower, developer, area..."
                className="h-11 w-full border border-stone bg-alabaster px-4 text-sm font-medium text-espresso placeholder:text-taupe/60"
              />
            </div>
          </div>

          <div
            className="mt-6 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter projects by sector"
          >
            {FILTERS.map((item) => {
              const active = group === item.id;
              return (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setGroup(item.id)}
                  className={`h-11 border px-4 text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'border-umber bg-umber text-offwhite'
                      : 'border-stone bg-alabaster text-espresso hover:border-umber'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div data-testid="portfolio-results" className="mt-6 border-t border-stone bg-alabaster">
            {results.length === 0 ? (
              <div className="p-10 text-center text-sm font-medium text-taupe">
                No landmark projects matched “{query}”.
              </div>
            ) : (
              results.map((project, idx) => (
                <div
                  key={project.id}
                  className="grid grid-cols-1 gap-3 border-b border-stone px-5 py-5 md:grid-cols-12 md:items-center"
                >
                  <div className="md:col-span-3">
                    <span className="mr-2 font-mono text-xs font-bold text-terracotta tabular-nums">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <span className="font-sans text-lg font-extrabold text-espresso">
                      {project.name}
                    </span>
                  </div>
                  <div className="text-sm font-bold text-espresso/85 md:col-span-3">
                    {project.developer}
                  </div>
                  <div className="text-xs font-medium text-taupe md:col-span-2">
                    {project.area}
                    <br />
                    {project.type}
                  </div>
                  <div className="flex flex-col justify-between gap-2 text-xs leading-relaxed text-espresso/85 md:col-span-4 md:flex-row md:items-center">
                    <div>
                      <p className="font-bold text-espresso">{project.scope}</p>
                      <p className="mt-1 text-taupe">{project.systemUsed}</p>
                    </div>
                    {project.projectUrl && (
                      <a
                        href={project.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-slate-navy underline underline-offset-4 whitespace-nowrap shrink-0 hover:text-terracotta"
                      >
                        <span>Project Page</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Full-Viewport Closing B2B CTA Band */}
      <section className="flex min-h-[calc(100svh-4rem)] w-full flex-col justify-center bg-umber px-6 py-16 text-offwhite sm:min-h-[calc(100svh-5rem)] sm:px-10 lg:px-14">
        <p className="text-xs font-bold tracking-[0.16em] text-champagne uppercase">
          B2B DEVELOPER SUPPLY &amp; TURNKEY DESK
        </p>
        <h2 className="mt-4 max-w-4xl font-sans text-[clamp(2.5rem,5.5vw,4.8rem)] font-extrabold leading-[0.96] tracking-[-0.035em] text-offwhite text-balance">
          Building a Tower, Mall, or Villa Project in Karachi?
        </h2>
        <p className="mt-5 max-w-2xl text-base font-medium leading-relaxed text-offwhite/85 sm:text-xl">
          Order factory-direct bulk wall paint &amp; Rockwall texture materials without labor — or
          lock a full turnkey BOQ contract with our insured high-rise crew.
        </p>
        <div className="mt-9">
          <Link
            href="/builders-architects"
            className="inline-flex h-13 items-center gap-2 rounded-full bg-terracotta px-8 text-sm font-bold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#DC610D]"
          >
            <span>Open Builders &amp; BOQ Portal</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
