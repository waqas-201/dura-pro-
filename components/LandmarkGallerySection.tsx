'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { LANDMARK_PROJECTS, LandmarkProject, filterProjectsByGroup } from '@/lib/catalog';
import { ArchitecturalImage } from './ArchitecturalImage';

const FILTERS: { id: 'all' | LandmarkProject['filterGroup']; label: string }[] = [
  { id: 'all', label: `All ${LANDMARK_PROJECTS.length} Landmarks` },
  { id: 'high-rise', label: 'High-Rise Residential' },
  { id: 'coastal', label: 'Coastal & Clifton' },
  { id: 'commercial', label: 'Commercial & Malls' },
  { id: 'specialized', label: 'Sports & Specialized' },
];

export function LandmarkGallerySection() {
  const [activeFilter, setActiveFilter] = useState<'all' | LandmarkProject['filterGroup']>('all');
  const filteredProjects = filterProjectsByGroup(activeFilter);
  const featuredVisuals = LANDMARK_PROJECTS.filter((p) => p.featured && p.image).slice(0, 4);

  return (
    <section id="projects" className="border-b border-stone bg-travertine py-20 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-stone pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
              Verified Karachi Proof of Work · 2013 – 2026
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal leading-tight text-espresso sm:text-4xl lg:text-[42px]">
              16 Landmark Towers, Malls &amp; Coastal Developments
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-espresso underline underline-offset-4 whitespace-nowrap shrink-0 hover:opacity-75"
            >
              <span>View Portfolio Dossiers</span>
              <ArrowUpRight className="h-4 w-4 text-taupe" />
            </Link>
            <Link
              href="/builders-architects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-navy underline underline-offset-4 whitespace-nowrap shrink-0 hover:opacity-75"
            >
              <span>Submit Developer BOQ</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* 4 Visual Highlight Case Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredVisuals.map((project) => (
            <article
              key={project.id}
              className="flex flex-col border border-stone bg-alabaster"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-stone bg-travertine">
                <ArchitecturalImage
                  src={project.image!}
                  alt={project.imageAlt || project.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                  fallbackLabel={project.name}
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-xs text-taupe">
                    {project.area} · {project.type}
                  </p>
                  <h3 className="mt-2 font-serif text-xl font-normal text-espresso">
                    {project.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-espresso/85">{project.developer}</p>
                </div>
                <p className="mt-4 border-t border-stone pt-3 text-xs leading-relaxed text-taupe">
                  {project.scope}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Filterable Complete Registry of All 16 Verified Karachi Projects */}
        <div className="mt-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <h3 className="font-serif text-2xl font-normal text-espresso">
              Complete Verified Project Ledger
            </h3>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter verified Karachi landmarks">
              {FILTERS.map((filter) => {
                const active = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`h-9 border px-3.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'border-umber bg-umber text-offwhite'
                        : 'border-stone bg-alabaster text-espresso hover:border-espresso/40'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            data-testid="landmark-ledger-list"
            className="mt-6 border-t border-stone bg-alabaster"
          >
            <div className="hidden grid-cols-12 gap-4 border-b border-stone px-5 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-taupe md:grid">
              <span className="col-span-3">Project</span>
              <span className="col-span-3">Developer / Partner</span>
              <span className="col-span-2">Location &amp; Type</span>
              <span className="col-span-4">Executed Coating Scope</span>
            </div>

            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                className="grid grid-cols-1 gap-2 border-b border-stone px-5 py-4 text-sm transition-colors hover:bg-travertine/50 md:grid-cols-12 md:items-center md:gap-4"
              >
                <div className="md:col-span-3">
                  <span className="font-mono text-[11px] text-taupe tabular-nums mr-2">
                    {String(index + 1).padStart(2, '0')}.
                  </span>
                  <span className="font-serif text-lg font-medium text-espresso">
                    {project.name}
                  </span>
                </div>
                <div className="text-xs text-espresso/85 md:col-span-3 md:text-sm">
                  {project.developer}
                </div>
                <div className="text-xs text-taupe md:col-span-2">
                  {project.area} · {project.type}
                </div>
                <div className="text-xs leading-relaxed text-espresso/80 md:col-span-4">
                  {project.scope}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
