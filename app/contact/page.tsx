import React from 'react';
import type { Metadata } from 'next';
import { ArrowUpRight, Phone } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '@/lib/brand';
import { buildBreadcrumbJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { ContactSchedulerForm } from '@/components/ContactSchedulerForm';

export const metadata: Metadata = {
  title: 'Contact & Book Free Site Visit or Builder Quote in Karachi',
  description:
    'Visit Dura-Pro Painting Co. at 60/3 Bahadurabad, Karachi or book a free homeowner texture/paint inspection (+92 333 2166297) or builder bulk/turnkey quote (+92 346 4672443).',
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

      {/* Full-Viewport Split Conversion Hero + Scheduler */}
      <section className="grid min-h-[calc(100svh-4rem)] w-full grid-cols-1 border-b border-stone sm:min-h-[calc(100svh-5rem)] lg:grid-cols-12">
        {/* Left: Deep Royal Navy Studio NAP & Direct Lines */}
        <div className="flex flex-col justify-between bg-umber px-6 py-12 text-offwhite sm:px-10 lg:col-span-5 lg:px-14 lg:py-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-champagne">
              BAHADURABAD STUDIO · KARACHI FIELD DESKS
            </p>
            <h1 className="mt-4 font-sans text-[clamp(2.4rem,4.4vw,4rem)] font-extrabold leading-[0.96] tracking-[-0.035em] text-offwhite text-balance">
              Book Your Free Visit or Builder Quote.
            </h1>
            <p className="mt-4 text-base font-medium leading-relaxed text-offwhite/85">
              Zero-fee moisture inspection &amp; texture samples for homeowners — or direct bulk
              material / turnkey pricing for Karachi builders.
            </p>

            <dl className="mt-8 space-y-5 border-t border-offwhite/15 pt-6">
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.14em] text-champagne">
                  Homeowners Desk (With Full Labor)
                </dt>
                <dd className="mt-1">
                  <a
                    href={`tel:+${BRAND.primaryPhoneDigits}`}
                    className="inline-flex items-center gap-2 font-mono text-lg font-bold text-offwhite tabular-nums hover:text-champagne"
                  >
                    <Phone className="h-4 w-4 text-terracotta shrink-0" aria-hidden="true" />
                    <span>{BRAND.primaryPhone}</span>
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.14em] text-champagne">
                  Builders &amp; Developers Desk (With / Without Labor)
                </dt>
                <dd className="mt-1">
                  <a
                    href={`tel:+${BRAND.corporatePhoneDigits}`}
                    className="inline-flex items-center gap-2 font-mono text-lg font-bold text-offwhite tabular-nums hover:text-champagne"
                  >
                    <Phone className="h-4 w-4 text-terracotta shrink-0" aria-hidden="true" />
                    <span>{BRAND.corporatePhone}</span>
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.14em] text-offwhite/65">
                  Head Office &amp; Sample Studio
                </dt>
                <dd className="mt-1 text-sm font-bold text-offwhite">{BRAND.address}</dd>
                <dd className="mt-0.5 text-xs font-medium text-offwhite/70">
                  {BRAND.workingHours}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.14em] text-offwhite/65">
                  Email &amp; Instagram
                </dt>
                <dd className="mt-1 text-sm font-semibold text-offwhite">
                  <a href={`mailto:${BRAND.email}`} className="underline underline-offset-4">
                    {BRAND.email}
                  </a>{' '}
                  · {BRAND.instagram}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-8 flex flex-wrap gap-3 border-t border-offwhite/15 pt-6">
            <a
              href={buildWhatsAppUrl(
                'Assalam-o-Alaikum Dura-Pro Painting Co., I would like to book a free site visit in Karachi.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-terracotta px-6 text-xs font-bold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#DC610D]"
            >
              <span>WhatsApp Residential</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <a
              href={buildWhatsAppUrl(
                'Assalam-o-Alaikum Dura-Pro Corporate Desk, I need bulk paint/texture supply or turnkey builder pricing in Karachi.',
                true
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full border-2 border-offwhite/80 px-6 text-xs font-bold text-offwhite whitespace-nowrap shrink-0 transition-colors hover:bg-offwhite hover:text-espresso"
            >
              <span>WhatsApp Builders</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right: Site Inspection & Quote Form */}
        <div className="flex flex-col justify-center bg-travertine px-6 py-12 sm:px-10 lg:col-span-7 lg:px-14 lg:py-14">
          <ContactSchedulerForm />
        </div>
      </section>

      {/* Full-Width Bahadurabad Map Band */}
      <section className="w-full bg-alabaster">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone px-6 py-4 sm:px-10 lg:px-14">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-navy">
            STUDIO LOCATION · 60/3 BAHADURABAD, KARACHI
          </p>
          <p className="font-mono text-xs font-semibold text-taupe">
            Serving DHA Phases 1–8 · Clifton · PECHS · Gulshan · Bahria Town
          </p>
        </div>
        <iframe
          title="Dura-Pro Painting Co. Bahadurabad Karachi Location Map"
          src="https://www.google.com/maps?q=Bahadurabad,+Karachi,+Pakistan&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-[460px] w-full border-0"
        />
      </section>
    </>
  );
}
