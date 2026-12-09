'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { LANDMARK_PROJECTS, LandmarkProject, filterProjectsByGroup } from '@/lib/catalog';
import { ArchitecturalImage } from './ArchitecturalImage';

const FILTERS: { id: 'all' | LandmarkProject['filterGroup']; label: string }[] = [
  { id: 'all', label: `All (${LANDMARK_PROJECTS.length})` },
  { id: 'high-rise', label: 'High-Rise Residential' },
  { id: 'coastal', label: 'Coastal & Clifton' },
  { id: 'commercial', label: 'Commercial & Malls' },
  { id: 'specialized', label: 'Sports & Specialized' },
];

export function ProjectsPortfolioClient() {
  const [group, setGroup] = useState<'all' | LandmarkProject['filterGroup']>('all');
  const [query, setQuery] = useState('');

  const results = useMemo(() => filterProjectsByGroup(group, query), [group, query]);
  const featuredCases = LANDMARK_PROJECTS.filter((p) => p.featured && p.image);

  return (
    <div className="mx-auto max-w-[1360px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
      {/* Featured Visual Case Studies */}
      <div>
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
          Selected Architectural Case Studies
        </p>
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {featuredCases.slice(0, 4).map((project, idx) => (
            <article
              key={project.id}
              className="flex flex-col border border-stone bg-alabaster"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-stone bg-travertine">
                <ArchitecturalImage
                  src={project.image!}
                  alt={project.imageAlt || project.name}
                  fill
                  priority={idx === 0}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  fallbackLabel={project.name}
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <p className="text-xs text-taupe">
                    {project.area} · {project.type}
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-normal text-espresso">
                    {project.name}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-espresso/85">{project.developer}</p>
                  <p className="mt-4 text-sm leading-relaxed text-taupe">{project.scope}</p>
                </div>
                <div className="mt-6 border-t border-stone pt-4 text-xs text-espresso/80">
                  <span className="text-taupe">Specified System: </span>
                  {project.systemUsed}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Filterable Complete 16-Project Archive */}
      <div className="mt-16 border-t border-stone pt-12">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
              Complete Karachi Portfolio Ledger
            </p>
            <h2 className="mt-2 font-serif text-3xl font-normal text-espresso">
              All 16 Verified Developer &amp; Landmark Commissions
            </h2>
          </div>

          <div className="w-full lg:w-72">
            <label htmlFor="project-search" className="sr-only">
              Search Karachi projects by name, developer, or neighborhood
            </label>
            <input
              id="project-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tower, developer, area..."
              className="h-10 w-full border border-stone bg-alabaster px-3.5 text-sm text-espresso placeholder:text-taupe/60"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by sector">
          {FILTERS.map((item) => {
            const active = group === item.id;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setGroup(item.id)}
                className={`h-10 border px-4 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'border-umber bg-umber text-offwhite'
                    : 'border-stone bg-alabaster text-espresso hover:border-espresso/40'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div data-testid="portfolio-results" className="mt-6 border-t border-stone bg-alabaster">
          {results.length === 0 ? (
            <div className="p-10 text-center text-sm text-taupe">
              No landmark projects matched “{query}”.
            </div>
          ) : (
            results.map((project, idx) => (
              <div
                key={project.id}
                className="grid grid-cols-1 gap-3 border-b border-stone px-5 py-5 md:grid-cols-12 md:items-center"
              >
                <div className="md:col-span-3">
                  <span className="mr-2 font-mono text-xs text-taupe tabular-nums">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span className="font-serif text-xl text-espresso">{project.name}</span>
                </div>
                <div className="text-sm text-espresso/85 md:col-span-3">{project.developer}</div>
                <div className="text-xs text-taupe md:col-span-2">
                  {project.area}
                  <br />
                  {project.type}
                </div>
                <div className="text-xs leading-relaxed text-espresso/80 md:col-span-4">
                  <p className="font-medium text-espresso">{project.scope}</p>
                  <p className="mt-1 text-taupe">{project.systemUsed}</p>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border border-stone bg-umber p-8 text-offwhite sm:flex-row sm:items-center">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-champagne">
              B2B Turnkey Partnerships
            </p>
            <h3 className="mt-1 font-serif text-2xl font-normal text-offwhite">
              Developing a High-Rise, Mall, or Villa Community in Karachi?
            </h3>
          </div>
          <Link
            href="/builders-architects"
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-alabaster px-6 text-xs font-semibold text-espresso whitespace-nowrap transition-opacity hover:opacity-90"
          >
            <span>Open Builders &amp; BOQ Portal</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
