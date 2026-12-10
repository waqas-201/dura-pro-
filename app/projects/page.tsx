import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { buildBreadcrumbJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { ProjectsPortfolioClient } from '@/components/ProjectsPortfolioClient';
import { BookServiceButton } from '@/components/BookServiceButton';

export const metadata: Metadata = {
  title: '16 Karachi Landmark Projects & Developer Portfolio',
  description:
    'Explore 16 verified Karachi landmark towers, commercial malls, and coastal developments painted and supplied by Dura-Pro Painting Co. since 2013.',
};

export default function ProjectsPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Projects', path: '/projects' },
        ])}
      />

      {/* Full-Viewport Hero */}
      <section className="flex min-h-[calc(100svh-4rem)] w-full flex-col justify-between border-b border-offwhite/15 bg-umber text-offwhite sm:min-h-[calc(100svh-5rem)]">
        <div className="flex flex-1 flex-col justify-center px-6 py-14 sm:px-10 lg:px-14">
          <p className="text-xs font-bold tracking-[0.16em] text-champagne sm:text-sm">
            VERIFIED KARACHI TRACK RECORD · 2013 – 2026
          </p>
          <h1 className="mt-5 max-w-5xl font-sans text-[clamp(2.75rem,6vw,5.4rem)] font-extrabold leading-[0.95] tracking-[-0.035em] text-offwhite text-balance">
            16 Karachi Landmarks. Zero Shortcuts.
          </h1>
          <p className="mt-6 max-w-2xl text-base font-medium leading-relaxed text-offwhite/85 sm:text-xl">
            High-rise towers, commercial malls, coastal facades, and DHA/Clifton villas delivered
            on schedule — via full turnkey crews or factory-direct bulk coating supply.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/builders-architects"
              className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-terracotta px-7 text-sm font-bold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#DC610D]"
            >
              <span>Request Builder Quote / BOQ</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
            <BookServiceButton
              scopeTitle="Villa Painting & Texture Visit"
              label="Homeowners: Book Villa Visit"
              variant="light"
            />
            <a
              href="#portfolio-ledger"
              className="inline-flex h-13 items-center gap-1.5 text-sm font-bold text-champagne underline underline-offset-4 whitespace-nowrap shrink-0 hover:text-offwhite"
            >
              <span>Jump to 16-Project Ledger</span>
              <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="w-full border-t border-offwhite/15 bg-[#0E2049] px-6 pt-5 pb-16 sm:py-5 sm:pl-10 sm:pr-56 lg:pl-14 lg:pr-64">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <div>
              <p className="font-sans text-xl font-extrabold text-offwhite tabular-nums sm:text-2xl">
                16+ Towers
              </p>
              <p className="text-xs font-medium text-offwhite/75">Verified Karachi Landmarks</p>
            </div>
            <div>
              <p className="font-sans text-xl font-extrabold text-champagne tabular-nums sm:text-2xl">
                13+ Years
              </p>
              <p className="text-xs font-medium text-offwhite/75">Coastal Execution Since 2013</p>
            </div>
            <div>
              <p className="font-sans text-xl font-extrabold text-offwhite sm:text-2xl">
                Supply / Turnkey
              </p>
              <p className="text-xs font-medium text-offwhite/75">With or Without Labor</p>
            </div>
            <div>
              <p className="font-sans text-xl font-extrabold text-offwhite sm:text-2xl">
                Snag-Free
              </p>
              <p className="text-xs font-medium text-offwhite/75">Milestone Handover SLA</p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-travertine/50">
        <ProjectsPortfolioClient />
      </section>
    </>
  );
}
