import React from 'react';
import type { Metadata } from 'next';
import { buildBreadcrumbJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { ProjectsPortfolioClient } from '@/components/ProjectsPortfolioClient';

export const metadata: Metadata = {
  title: 'Karachi Landmark Projects & Developer Portfolio',
  description:
    'Explore 16 verified Karachi landmark towers, commercial malls, and coastal developments painted and weatherproofed by Dura-Pro Painting Co. since 2013.',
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

      <section className="border-b border-stone bg-alabaster py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-4">
              <span className="h-[2px] w-8 bg-terracotta shrink-0" aria-hidden="true" />
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
                Verified Execution Record · 2013 – 2026
              </p>
            </div>
            <h1 className="mt-5 font-serif text-4xl font-normal leading-tight text-espresso sm:text-5xl lg:text-[56px]">
              Landmark Karachi Portfolio
            </h1>
            <p className="mt-5 text-base leading-relaxed text-taupe">
              Sixteen verified residential towers, commercial centers, coastal facades, and
              specialized facilities executed alongside Karachi’s most respected real estate
              developers.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-travertine/50">
        <ProjectsPortfolioClient />
      </section>
    </>
  );
}
