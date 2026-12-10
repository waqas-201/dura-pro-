import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { SERVICES, LANDMARK_PROJECTS, getServiceBySlug } from '@/lib/catalog';
import { BRAND, buildWhatsAppUrl } from '@/lib/brand';
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildServiceJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { ArchitecturalImage } from '@/components/ArchitecturalImage';
import { BookServiceButton } from '@/components/BookServiceButton';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: 'Service Not Found' };
  }
  return {
    title: `${service.title} in Karachi`,
    description: `${service.summary} Benchmark: ${service.rateBenchmarkPkr}. Available with full skilled labor for homeowners and supply-only or turnkey for builders.`,
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  const otherServices = SERVICES.filter((s) => s.id !== service.id).slice(0, 3);
  const sampleProjects = LANDMARK_PROJECTS.slice(0, 4);

  return (
    <>
      <JsonLd
        data={[
          buildServiceJsonLd(service),
          buildFaqJsonLd(service.faqs),
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: service.title, path: `/services/${service.id}` },
          ]),
        ]}
      />

      {/* Full-Viewport Split Hero */}
      <section className="grid min-h-[calc(100svh-4rem)] w-full grid-cols-1 border-b border-stone bg-alabaster sm:min-h-[calc(100svh-5rem)] lg:grid-cols-12">
        <div className="flex flex-col justify-between px-6 py-12 sm:px-10 lg:col-span-6 lg:px-14 lg:py-14">
          <div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-slate-navy uppercase hover:opacity-80"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>All 7 Coating Systems</span>
            </Link>

            <p className="mt-8 font-mono text-xs font-bold tracking-[0.14em] text-terracotta uppercase tabular-nums">
              {service.index}. · {service.category}
            </p>
            <h1 className="mt-3 font-sans text-[clamp(2.4rem,4.6vw,4.2rem)] font-extrabold leading-[0.97] tracking-[-0.035em] text-espresso text-balance">
              {service.title}
            </h1>
            <p className="mt-5 max-w-xl text-base font-medium leading-relaxed text-taupe sm:text-lg">
              {service.summary}
            </p>

            <dl className="mt-8 grid grid-cols-1 gap-5 border-y border-stone py-5 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-bold tracking-[0.14em] text-taupe uppercase">
                  Karachi 2026 Benchmark
                </dt>
                <dd className="mt-1.5 font-mono text-base font-bold text-espresso tabular-nums">
                  {service.rateBenchmarkPkr}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold tracking-[0.14em] text-taupe uppercase">
                  Labor &amp; Supply Modes
                </dt>
                <dd className="mt-1.5 text-sm font-bold text-slate-navy">
                  Homeowner Full Labor · Builder Supply-Only / Turnkey
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <BookServiceButton
              scopeTitle={service.title}
              label="Book Free Site Inspection"
              variant="orange"
            />
            <a
              href={buildWhatsAppUrl(
                `Assalam-o-Alaikum Dura-Pro Team, I need a quote for ${service.title} in Karachi (please share both turnkey with labor and bulk supply options).`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-13 items-center gap-2 rounded-full border-2 border-umber px-6 text-sm font-bold text-espresso whitespace-nowrap shrink-0 transition-colors hover:bg-umber hover:text-offwhite"
            >
              <span>WhatsApp Technical Desk</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="relative min-h-[360px] border-t border-stone bg-travertine lg:col-span-6 lg:min-h-full lg:border-t-0 lg:border-l">
          <ArchitecturalImage
            src={service.image}
            alt={service.imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            fallbackLabel={service.title}
          />
        </div>
      </section>

      {/* Full-Viewport Climate & Multi-Layer Substrate Spec */}
      <section className="flex min-h-[calc(100svh-4rem)] w-full flex-col justify-center border-b border-stone bg-travertine px-6 py-16 sm:min-h-[calc(100svh-5rem)] sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-slate-navy uppercase">
                Karachi Climate Engineering
              </p>
              <h2 className="mt-3 font-sans text-[clamp(2rem,3.6vw,3.4rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-espresso text-balance">
                Engineered Against Salt Air &amp; Monsoon Dampness.
              </h2>
              <p className="mt-5 text-base font-medium leading-relaxed text-taupe">
                {service.climateEngineering}
              </p>
            </div>

            <div className="mt-8 space-y-3 border-t border-stone pt-6">
              <p className="text-xs font-bold tracking-[0.14em] text-espresso uppercase">
                Ideal Applications &amp; Warranty
              </p>
              <p className="text-sm font-bold text-espresso">{service.idealFor}</p>
              <p className="flex items-center gap-2 text-sm font-semibold text-slate-navy">
                <Check className="h-4 w-4 text-terracotta shrink-0" aria-hidden="true" />
                <span>{service.warrantyNote}</span>
              </p>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-7">
            <p className="text-xs font-bold tracking-[0.16em] text-slate-navy uppercase">
              Multi-Layer Substrate Architecture
            </p>
            {service.substrateSpecs.map((spec) => (
              <div key={spec.layer} className="border border-stone bg-alabaster p-6 sm:p-7">
                <p className="font-mono text-xs font-bold text-terracotta">{spec.layer}</p>
                <h3 className="mt-1.5 font-sans text-xl font-extrabold tracking-[-0.02em] text-espresso sm:text-2xl">
                  {spec.material}
                </h3>
                <p className="mt-2 text-sm font-medium leading-relaxed text-taupe">
                  {spec.purpose}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Viewport FAQ, Reference Projects & Related Systems */}
      <section className="flex min-h-[calc(100svh-4rem)] w-full flex-col justify-center bg-alabaster px-6 py-16 sm:min-h-[calc(100svh-5rem)] sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold tracking-[0.16em] text-slate-navy uppercase">
              Technical Questions
            </p>
            <h2 className="mt-3 font-sans text-[clamp(2rem,3.4vw,3rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-espresso">
              {service.shortTitle} FAQ
            </h2>
            <div className="mt-6 space-y-6 border-t border-stone pt-6">
              {service.faqs.map((faq) => (
                <div key={faq.question} className="border-b border-stone pb-6">
                  <h3 className="font-sans text-lg font-extrabold text-espresso sm:text-xl">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-taupe">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between border border-stone bg-umber p-6 text-offwhite sm:p-8 lg:col-span-5">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-champagne uppercase">
                Verified Karachi Landmarks
              </p>
              <h3 className="mt-2 font-sans text-2xl font-extrabold text-offwhite">
                Proven Across 16+ Towers
              </h3>
              <ul className="mt-5 divide-y divide-offwhite/15 border-y border-offwhite/15">
                {sampleProjects.map((project) => (
                  <li key={project.id} className="py-3.5">
                    <p className="font-sans text-base font-extrabold text-offwhite">
                      {project.name}
                    </p>
                    <p className="text-xs font-medium text-offwhite/75">
                      {project.developer} · {project.area}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-xs text-champagne tabular-nums">
                Desk: {BRAND.primaryPhone}
              </p>
              <Link
                href="/builders-architects"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-offwhite underline underline-offset-4 hover:text-champagne"
              >
                <span>Builder BOQ &amp; Supply Portal</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-stone pt-10">
          <p className="text-xs font-bold tracking-[0.16em] text-slate-navy uppercase">
            Complementary Systems
          </p>
          <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3">
            {otherServices.map((item) => (
              <Link
                key={item.id}
                href={`/services/${item.id}`}
                className="border border-stone bg-travertine p-6 transition-colors hover:border-umber"
              >
                <p className="font-mono text-xs font-bold text-slate-navy tabular-nums">
                  {item.index}. · {item.category}
                </p>
                <h3 className="mt-2 font-sans text-xl font-extrabold text-espresso">
                  {item.title}
                </h3>
                <p className="mt-2 font-mono text-xs font-semibold text-espresso/80 tabular-nums">
                  {item.rateBenchmarkPkr}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
