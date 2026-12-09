import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '@/lib/catalog';
import { ArchitecturalImage } from './ArchitecturalImage';

export function ServicesSection() {
  const featuredServices = SERVICES.slice(0, 2);
  const coreServices = SERVICES.slice(2);

  return (
    <section id="services" className="border-b border-stone bg-alabaster py-20 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-stone pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
              Seven Architectural Coating Systems
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal leading-tight text-espresso sm:text-4xl lg:text-[42px]">
              Engineered Substrates &amp; Signature Surfaces
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-espresso underline underline-offset-4 whitespace-nowrap shrink-0 transition-opacity hover:opacity-75"
          >
            <span>Explore Full Technical Specs</span>
            <ArrowUpRight className="h-4 w-4 text-taupe" />
          </Link>
        </div>

        {/* Marquee Pair (01 & 02) with Architectural Photography */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {featuredServices.map((service) => (
            <Link
              key={service.id}
              href={`/services/${service.id}`}
              className="group flex flex-col border border-stone bg-travertine transition-colors hover:border-espresso/40"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-stone bg-alabaster">
                <ArchitecturalImage
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  fallbackLabel={service.title}
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex items-center justify-between gap-4 text-xs text-taupe">
                    <span>
                      {service.index}. · {service.category}
                    </span>
                    <span className="font-mono text-espresso tabular-nums">
                      {service.rateBenchmarkPkr}
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif text-2xl font-normal text-espresso sm:text-[28px]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-taupe">{service.summary}</p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-stone pt-4 text-xs">
                  <span className="text-taupe">{service.warrantyNote}</span>
                  <span className="inline-flex items-center gap-1 font-medium text-espresso whitespace-nowrap shrink-0">
                    Inspect System
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Asymmetric Grid for Systems 03–07 */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {coreServices.map((service, idx) => {
            const spanClass = idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
            return (
              <Link
                key={service.id}
                href={`/services/${service.id}`}
                className={`group flex flex-col justify-between border border-stone bg-travertine p-6 sm:p-7 transition-colors hover:border-espresso/40 ${spanClass}`}
              >
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-taupe">
                    <span>
                      {service.index}. · {service.category}
                    </span>
                    <span className="font-mono text-espresso tabular-nums">
                      {service.rateBenchmarkPkr}
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif text-2xl font-normal leading-snug text-espresso">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-taupe">{service.summary}</p>
                  <p className="mt-4 text-xs text-espresso/80">
                    <span className="text-taupe">Ideal for: </span>
                    {service.idealFor}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-stone pt-4 text-xs">
                  <span className="truncate text-taupe">{service.process.slice(0, 2).join(' · ')}</span>
                  <span className="inline-flex items-center gap-1 font-medium text-espresso whitespace-nowrap shrink-0">
                    Specification
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
