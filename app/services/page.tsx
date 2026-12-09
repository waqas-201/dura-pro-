import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '@/lib/catalog';
import { buildBreadcrumbJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { ArchitecturalImage } from '@/components/ArchitecturalImage';
import { BookServiceButton } from '@/components/BookServiceButton';

export const metadata: Metadata = {
  title: 'Architectural Painting & Coating Systems',
  description:
    'Explore all seven Dura-Pro coating systems in Karachi: luxury interiors, coastal facades, Rockwall & limewash, high-rise turnkey, roof waterproofing, epoxy, and wood PU.',
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ])}
      />

      <section className="border-b border-stone bg-alabaster py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-4">
              <span className="h-[2px] w-8 bg-terracotta shrink-0" aria-hidden="true" />
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
                Seven Engineered Systems · Karachi 2026 Rates
              </p>
            </div>
            <h1 className="mt-5 font-serif text-4xl font-normal leading-tight text-espresso sm:text-5xl lg:text-[56px]">
              Architectural Painting &amp; Protective Coating Systems
            </h1>
            <p className="mt-5 text-base leading-relaxed text-taupe">
              From museum-grade interior emulsions for DHA and Clifton villas to salt-air facade
              envelopes and industrial epoxy basements, every Dura-Pro system is specified to match
              Karachi’s coastal substrate physics.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-stone bg-travertine py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] space-y-8 px-5 sm:px-8 lg:px-12">
          {SERVICES.map((service, idx) => (
            <article
              key={service.id}
              className="grid grid-cols-1 border border-stone bg-alabaster lg:grid-cols-12"
            >
              <div className="relative min-h-[260px] border-b border-stone lg:col-span-5 lg:border-b-0 lg:border-r">
                <ArchitecturalImage
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  priority={idx === 0}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                  fallbackLabel={service.title}
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-3 text-xs text-taupe">
                    <span>
                      {service.index}. · {service.category}
                    </span>
                    <span className="font-mono text-espresso tabular-nums">
                      {service.rateBenchmarkPkr}
                    </span>
                  </div>

                  <h2 className="mt-3 font-serif text-3xl font-normal text-espresso">
                    {service.title}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-taupe sm:text-base">
                    {service.summary}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-4 border-t border-stone pt-5 sm:grid-cols-2">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.16em] text-taupe">
                        Execution Sequence
                      </p>
                      <ul className="mt-2 space-y-1.5 text-xs text-espresso/85">
                        {service.process.map((step) => (
                          <li key={step}>· {step}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.16em] text-taupe">
                        Ideal Applications
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-espresso/85">
                        {service.idealFor}
                      </p>
                      <p className="mt-3 text-xs text-taupe">{service.warrantyNote}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-stone pt-6">
                  <Link
                    href={`/services/${service.id}`}
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-umber px-6 text-xs font-medium text-offwhite transition-opacity hover:opacity-90"
                  >
                    <span>Read Technical Specification</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/#estimator"
                    className="inline-flex h-11 items-center border border-stone px-5 text-xs font-medium text-espresso transition-colors hover:bg-travertine"
                  >
                    Estimate in PKR
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-umber py-16 text-offwhite">
        <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center lg:px-12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-champagne">
              Zero-Fee Site Inspection
            </p>
            <h2 className="mt-2 font-serif text-3xl font-normal text-offwhite">
              Unsure Which Substrate System Fits Your Building?
            </h2>
          </div>
          <BookServiceButton
            scopeTitle="Technical Coating Consultation"
            label="Schedule Complimentary Site Audit"
            variant="light"
          />
        </div>
      </section>
    </>
  );
}
