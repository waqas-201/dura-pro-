import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Phone } from 'lucide-react';
import { SERVICES } from '@/lib/catalog';
import { BRAND } from '@/lib/brand';
import { buildBreadcrumbJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { ArchitecturalImage } from '@/components/ArchitecturalImage';
import { BookServiceButton } from '@/components/BookServiceButton';

export const metadata: Metadata = {
  title: 'Architectural Textures & Painting Systems in Karachi',
  description:
    'Explore all seven Dura-Pro systems in Karachi: Rockwall, limewash & microcement with full skilled labor for homeowners, plus bulk paint & texture supply with or without labor for builders.',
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

      {/* Full-Viewport Hero */}
      <section className="flex min-h-[calc(100svh-4rem)] w-full flex-col justify-between border-b border-offwhite/15 bg-umber text-offwhite sm:min-h-[calc(100svh-5rem)]">
        <div className="flex flex-1 flex-col justify-center px-6 py-14 sm:px-10 lg:px-14">
          <p className="text-xs font-bold tracking-[0.16em] text-champagne sm:text-sm">
            SEVEN ENGINEERED SYSTEMS · KARACHI 2026 RATES
          </p>
          <h1 className="mt-5 max-w-5xl font-sans text-[clamp(2.75rem,6vw,5.4rem)] font-extrabold leading-[0.95] tracking-[-0.035em] text-offwhite text-balance">
            State-of-the-Art Textures &amp; Wall Coatings.
          </h1>
          <p className="mt-6 max-w-2xl text-base font-medium leading-relaxed text-offwhite/85 sm:text-xl">
            Full in-house labor for homeowners seeking museum-grade Rockwall, limewash &amp; villa
            interiors — plus bulk material supply with or without labor for Karachi builders.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <BookServiceButton
              scopeTitle="Homeowner Texture & Painting (With Labor)"
              label="Homeowners: Book With Labor"
              variant="orange"
            />
            <Link
              href="/builders-architects"
              className="inline-flex h-13 items-center justify-center gap-2 rounded-full border-2 border-offwhite/80 bg-transparent px-7 text-sm font-bold text-offwhite whitespace-nowrap shrink-0 transition-colors hover:bg-offwhite hover:text-espresso"
            >
              <span>Builders: With or Without Labor</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
            <a
              href={`tel:+${BRAND.primaryPhoneDigits}`}
              className="inline-flex h-13 items-center gap-2 text-sm font-bold text-champagne underline underline-offset-4 whitespace-nowrap shrink-0 hover:text-offwhite"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">{BRAND.primaryPhone}</span>
            </a>
          </div>
        </div>

        <div className="w-full border-t border-offwhite/15 bg-[#0E2049] px-6 pt-5 pb-16 sm:py-5 sm:pl-10 sm:pr-56 lg:pl-14 lg:pr-64">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <div>
              <p className="font-sans text-xl font-extrabold text-offwhite tabular-nums sm:text-2xl">
                07 Systems
              </p>
              <p className="text-xs font-medium text-offwhite/75">Textures, Paint &amp; Epoxy</p>
            </div>
            <div>
              <p className="font-sans text-xl font-extrabold text-champagne sm:text-2xl">
                Full Labor
              </p>
              <p className="text-xs font-medium text-offwhite/75">Turnkey for Homeowners</p>
            </div>
            <div>
              <p className="font-sans text-xl font-extrabold text-offwhite sm:text-2xl">
                With / Without
              </p>
              <p className="text-xs font-medium text-offwhite/75">Builder Labor Options</p>
            </div>
            <div>
              <p className="font-sans text-xl font-extrabold text-offwhite sm:text-2xl">
                Written PKR
              </p>
              <p className="text-xs font-medium text-offwhite/75">Fixed Scope Guarantee</p>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width 7-System Catalog */}
      <section className="w-full border-b border-stone bg-travertine px-6 py-16 sm:px-10 lg:px-14 lg:py-24">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-stone pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.16em] text-slate-navy sm:text-sm">
              COMPLETE SYSTEM DIRECTORY
            </p>
            <h2 className="mt-3 font-sans text-[clamp(2rem,4vw,3.6rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-espresso">
              Built for Karachi’s Salt Air &amp; Sun.
            </h2>
          </div>
          <Link
            href="/#estimator"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-umber px-6 text-xs font-bold text-offwhite whitespace-nowrap shrink-0 transition-colors hover:bg-slate-navy sm:text-sm"
          >
            <span>Calculate Instant PKR Quote</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>

        <div className="space-y-8">
          {SERVICES.map((service, idx) => (
            <article
              key={service.id}
              className="grid grid-cols-1 border border-stone bg-alabaster lg:grid-cols-12"
            >
              <div className="relative min-h-[280px] border-b border-stone bg-travertine lg:col-span-5 lg:border-b-0 lg:border-r">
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
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <span className="font-mono text-xs font-semibold text-slate-navy tabular-nums">
                      {service.index}. · {service.category}
                    </span>
                    <span className="font-mono text-sm font-bold text-espresso tabular-nums">
                      {service.rateBenchmarkPkr}
                    </span>
                  </div>

                  <h2 className="mt-3 font-sans text-2xl font-extrabold leading-[1.06] tracking-[-0.025em] text-espresso sm:text-4xl">
                    {service.title}
                  </h2>

                  <p className="mt-3 text-sm font-medium leading-relaxed text-taupe sm:text-base">
                    {service.summary}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-4 border-t border-stone pt-5 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-bold tracking-[0.12em] text-espresso uppercase">
                        Execution Steps
                      </p>
                      <ul className="mt-2 space-y-1.5 text-xs font-medium text-espresso/85">
                        {service.process.slice(0, 4).map((step) => (
                          <li key={step}>· {step}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-xs font-bold tracking-[0.12em] text-espresso uppercase">
                        Delivery Modes
                      </p>
                      <p className="mt-2 text-xs font-semibold text-slate-navy">
                        Homeowners: Full Skilled Labor · Builders: Material-Only or Turnkey Crew
                      </p>
                      <p className="mt-2 text-xs font-medium text-taupe">{service.warrantyNote}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-stone pt-6">
                  <BookServiceButton
                    scopeTitle={service.title}
                    label="Book Free Site Visit"
                    variant="orange"
                  />
                  <Link
                    href={`/services/${service.id}`}
                    className="inline-flex h-13 items-center gap-2 rounded-full border-2 border-umber px-6 text-sm font-bold text-espresso whitespace-nowrap shrink-0 transition-colors hover:bg-umber hover:text-offwhite"
                  >
                    <span>Technical Specs</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Full-Viewport Closing CTA */}
      <section className="flex min-h-[calc(100svh-4rem)] w-full flex-col justify-center bg-umber px-6 py-16 text-offwhite sm:min-h-[calc(100svh-5rem)] sm:px-10 lg:px-14">
        <p className="text-xs font-bold tracking-[0.16em] text-champagne sm:text-sm">
          ZERO-FEE TECHNICAL AUDIT · KARACHI
        </p>
        <h2 className="mt-4 max-w-4xl font-sans text-[clamp(2.5rem,5.5vw,4.8rem)] font-extrabold leading-[0.96] tracking-[-0.035em] text-offwhite text-balance">
          Not Sure Which Texture or Coating Fits Your Walls?
        </h2>
        <p className="mt-5 max-w-2xl text-base font-medium leading-relaxed text-offwhite/85 sm:text-xl">
          Book a free Protimeter moisture inspection for your villa — or request bulk paint and
          texture supply rates for your construction project.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <BookServiceButton
            scopeTitle="Technical Coating Consultation"
            label="Book Free Site Audit"
            variant="orange"
          />
          <Link
            href="/builders-architects"
            className="inline-flex h-13 items-center gap-2 rounded-full border-2 border-offwhite/80 px-7 text-sm font-bold text-offwhite whitespace-nowrap shrink-0 transition-colors hover:bg-offwhite hover:text-espresso"
          >
            <span>Request Builder Bulk / BOQ Quote</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
