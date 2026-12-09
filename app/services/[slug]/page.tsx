import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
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
    description: `${service.summary} Benchmark: ${service.rateBenchmarkPkr}. Engineered by Dura-Pro Painting Co. Karachi since 2013.`,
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

      {/* Hero Split */}
      <section className="border-b border-stone bg-alabaster py-12 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-taupe hover:text-espresso"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All 7 Coating Systems</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
                  {service.index}. · {service.category}
                </p>
                <h1 className="mt-4 font-serif text-4xl font-normal leading-tight text-espresso sm:text-5xl">
                  {service.title}
                </h1>
                <p className="mt-5 text-base leading-relaxed text-taupe">{service.summary}</p>

                <dl className="mt-8 grid grid-cols-1 gap-4 border-y border-stone py-5 sm:grid-cols-2">
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.16em] text-taupe">
                      Karachi 2026 Rate Benchmark
                    </dt>
                    <dd className="mt-1.5 font-mono text-sm font-medium text-espresso tabular-nums">
                      {service.rateBenchmarkPkr}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.16em] text-taupe">
                      Performance Guarantee
                    </dt>
                    <dd className="mt-1.5 text-sm text-espresso">{service.warrantyNote}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <BookServiceButton
                  scopeTitle={service.title}
                  label="Book Free Site Inspection"
                />
                <a
                  href={buildWhatsAppUrl(
                    `Assalam-o-Alaikum Dura-Pro Team, I would like technical advice and a quotation for ${service.title} in Karachi.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 border border-stone px-6 text-sm font-medium text-espresso transition-colors hover:bg-travertine"
                >
                  <span>WhatsApp Technical Desk</span>
                  <ArrowUpRight className="h-4 w-4 text-taupe" />
                </a>
              </div>
            </div>

            <div className="relative min-h-[340px] border border-stone bg-travertine lg:col-span-6 lg:min-h-[440px]">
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
          </div>
        </div>
      </section>

      {/* Substrate Layer Breakdown & Climate Notes */}
      <section className="border-b border-stone bg-travertine py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
                Karachi Climate Engineering
              </p>
              <h2 className="mt-3 font-serif text-3xl font-normal text-espresso">
                Built for Coastal Salt Air &amp; Monsoon Moisture
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-taupe sm:text-base">
                {service.climateEngineering}
              </p>
              <div className="mt-6 border-t border-stone pt-5">
                <p className="text-[11px] uppercase tracking-[0.16em] text-taupe">
                  Ideal Properties
                </p>
                <p className="mt-2 text-sm text-espresso">{service.idealFor}</p>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-7">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
                Multi-Layer Substrate Architecture
              </p>
              {service.substrateSpecs.map((spec) => (
                <div key={spec.layer} className="border border-stone bg-alabaster p-6">
                  <p className="font-mono text-xs text-taupe">{spec.layer}</p>
                  <h3 className="mt-1.5 font-serif text-2xl font-normal text-espresso">
                    {spec.material}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-taupe">{spec.purpose}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service FAQs & Related Landmarks */}
      <section className="border-b border-stone bg-alabaster py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
                Technical Questions
              </p>
              <h2 className="mt-3 font-serif text-3xl font-normal text-espresso">
                {service.shortTitle} FAQ
              </h2>
              <div className="mt-6 space-y-6 border-t border-stone pt-6">
                {service.faqs.map((faq) => (
                  <div key={faq.question} className="border-b border-stone pb-6">
                    <h3 className="font-serif text-xl font-normal text-espresso">{faq.question}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-taupe">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-stone bg-travertine p-6 sm:p-8 lg:col-span-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
                Karachi Reference Portfolio
              </p>
              <h3 className="mt-2 font-serif text-2xl font-normal text-espresso">
                Proven Across Verified Landmarks
              </h3>
              <ul className="mt-5 divide-y divide-stone border-y border-stone">
                {sampleProjects.map((project) => (
                  <li key={project.id} className="py-3.5 text-sm">
                    <p className="font-serif text-lg text-espresso">{project.name}</p>
                    <p className="text-xs text-taupe">
                      {project.developer} · {project.area}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs text-taupe">
                Direct technical desk: {BRAND.primaryPhone} ({BRAND.shortAddress})
              </p>
            </div>
          </div>

          {/* Related Systems */}
          <div className="mt-16 border-t border-stone pt-12">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
              Complementary Coating Systems
            </p>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {otherServices.map((item) => (
                <Link
                  key={item.id}
                  href={`/services/${item.id}`}
                  className="border border-stone bg-travertine p-6 transition-colors hover:border-espresso/40"
                >
                  <p className="text-xs text-taupe">
                    {item.index}. · {item.category}
                  </p>
                  <h3 className="mt-2 font-serif text-xl text-espresso">{item.title}</h3>
                  <p className="mt-2 font-mono text-xs text-espresso/80 tabular-nums">
                    {item.rateBenchmarkPkr}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
