import React from 'react';
import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '@/lib/brand';
import { buildBreadcrumbJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { ContactSchedulerForm } from '@/components/ContactSchedulerForm';

export const metadata: Metadata = {
  title: 'Contact & Book Free Site Inspection in Karachi',
  description:
    'Visit Dura-Pro Painting Co. at 60/3 Bahadurabad, Karachi or message our WhatsApp desk (+92 333 2166297) to schedule a complimentary architectural site audit.',
};

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ])}
      />

      <section className="border-b border-stone bg-alabaster py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-4">
              <span className="h-[2px] w-8 bg-terracotta shrink-0" aria-hidden="true" />
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
                Bahadurabad Studio &amp; Karachi Field Desks
              </p>
            </div>
            <h1 className="mt-5 font-serif text-4xl font-normal leading-tight text-espresso sm:text-5xl lg:text-[56px]">
              Begin Your Architectural Finish Consultation
            </h1>
            <p className="mt-5 text-base leading-relaxed text-taupe">
              Schedule a zero-fee on-site moisture reading and itemized PKR estimate across DHA,
              Clifton, PECHS, Bahadurabad, Gulshan, or Bahria Town Karachi.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-travertine py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left: Studio NAP & Embedded Bahadurabad Map */}
            <div className="space-y-6 lg:col-span-5">
              <div className="border border-stone bg-alabaster p-6 sm:p-8 space-y-5">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-taupe">
                    Head Office &amp; Sample Studio
                  </p>
                  <p className="mt-2 font-serif text-2xl text-espresso">{BRAND.address}</p>
                  <p className="mt-1 text-xs text-taupe">{BRAND.workingHours}</p>
                </div>

                <dl className="space-y-3 border-t border-stone pt-5 text-sm">
                  <div>
                    <dt className="text-xs text-taupe">Primary Residential &amp; WhatsApp Desk</dt>
                    <dd className="mt-0.5 font-mono text-sm text-espresso tabular-nums">
                      <a href={`tel:${BRAND.primaryPhone.replace(/\s+/g, '')}`} className="underline underline-offset-4">
                        {BRAND.primaryPhone}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-taupe">Corporate &amp; Developer Tender Line</dt>
                    <dd className="mt-0.5 font-mono text-sm text-espresso tabular-nums">
                      <a href={`tel:${BRAND.corporatePhone.replace(/\s+/g, '')}`} className="underline underline-offset-4">
                        {BRAND.corporatePhone}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-taupe">Email</dt>
                    <dd className="mt-0.5 text-espresso">
                      <a href={`mailto:${BRAND.email}`} className="underline underline-offset-4">
                        {BRAND.email}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-taupe">Instagram Archive</dt>
                    <dd className="mt-0.5 text-espresso">{BRAND.instagram}</dd>
                  </div>
                </dl>

                <div className="pt-2">
                  <a
                    href={buildWhatsAppUrl(
                      'Assalam-o-Alaikum Dura-Pro Painting Co., I would like to schedule a complimentary site inspection in Karachi.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-umber px-5 text-xs font-medium text-offwhite transition-opacity hover:opacity-90"
                  >
                    <span>Message Directly on WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              {/* Embedded Bahadurabad Karachi Map */}
              <div className="overflow-hidden border border-stone bg-alabaster">
                <div className="border-b border-stone px-5 py-3 text-[11px] uppercase tracking-[0.16em] text-taupe">
                  Map · 60/3 Bahadurabad, Karachi
                </div>
                <iframe
                  title="Dura-Pro Painting Co. Bahadurabad Karachi Location Map"
                  src="https://www.google.com/maps?q=Bahadurabad,+Karachi,+Pakistan&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-72 w-full border-0 grayscale-[35%] contrast-[95%]"
                />
              </div>
            </div>

            {/* Right: Site Inspection Scheduler */}
            <div className="lg:col-span-7">
              <ContactSchedulerForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
