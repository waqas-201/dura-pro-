import React from 'react';
import type { Metadata } from 'next';
import { ArrowDown, ArrowUpRight, Check, Phone } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '@/lib/brand';
import { LANDMARK_PROJECTS } from '@/lib/catalog';
import { buildBreadcrumbJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { BoqTenderForm } from '@/components/BoqTenderForm';

export const metadata: Metadata = {
  title: 'Builders & Developers: Wall Paint & Textures With or Without Labor',
  description:
    'Factory-direct bulk wall paint & Rockwall texture supply (without labor) or full turnkey high-rise painting crews (with labor) for Karachi builders, developers, and architects.',
};

const SLA_GUARANTEES = [
  {
    title: 'Supply-Only OR Full Crew',
    detail:
      'Order sealed bulk paint & Rockwall drums for your own crew, or deploy our insured high-rise applicators.',
  },
  {
    title: 'Dedicated Site Engineer & Daily QA',
    detail:
      'Floor-by-floor dry-film inspection, batch consistency tracking, and daily WhatsApp site reports.',
  },
  {
    title: 'Insured Swing-Stage Rigging',
    detail:
      'Motorized suspended cradles, full-body HSE harnesses, and wind-speed safety compliance for 15–30+ storey towers.',
  },
  {
    title: 'Mockup Wall & 48-Hour BOQ',
    detail:
      'On-site mockup room and facade approval locked before bulk dispatch, with itemized commercial proposals in 48 hours.',
  },
];

const TDS_SPECS = [
  {
    code: 'TDS-EXT-01',
    name: 'Coastal Elastomeric Weather-Shield',
    spec: 'Penetrating Sealer + 2–3 Coats High-Build Elastomeric (DFT 180–220 µm)',
  },
  {
    code: 'TDS-TEX-02',
    name: 'Natural Rockwall & Stone Texture',
    spec: 'Tinted Quartz Bonding Primer + Hand-Troweled Crushed Marble Aggregate + Hydrophobic Seal',
  },
  {
    code: 'TDS-INT-03',
    name: 'Turnkey Interior Emulsion Suite',
    spec: '2-Coat Polymer Skim Putty + Alkali Primer + 2–3 Coats Low-VOC Washable Emulsion',
  },
  {
    code: 'TDS-EPX-04',
    name: 'Parking Epoxy & Roof Waterproofing',
    spec: 'Diamond-Grind 2mm Self-Leveling Epoxy / Fiber-Mesh Cool-Roof Elastomeric Membrane',
  },
];

export default function BuildersArchitectsPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Builders & Architects', path: '/builders-architects' },
        ])}
      />

      {/* Full-Viewport Hero */}
      <section className="flex min-h-[calc(100svh-4rem)] w-full flex-col justify-between border-b border-offwhite/15 bg-umber text-offwhite sm:min-h-[calc(100svh-5rem)]">
        <div className="flex flex-1 flex-col justify-center px-6 py-12 sm:px-10 lg:px-14">
          <p className="text-xs font-bold tracking-[0.16em] text-champagne sm:text-sm">
            BUILDERS, DEVELOPERS &amp; ARCHITECTS · SINCE 2013
          </p>
          <h1 className="mt-4 max-w-5xl font-sans text-[clamp(2.6rem,5.8vw,5.2rem)] font-extrabold leading-[0.95] tracking-[-0.035em] text-offwhite text-balance">
            Wall Paint &amp; Textures. With or Without Labor.
          </h1>
          <p className="mt-5 max-w-2xl text-base font-medium leading-relaxed text-offwhite/85 sm:text-xl">
            Choose factory-direct bulk coating supply for your own site crew, or award a complete
            turnkey BOQ contract backed by our insured high-rise teams.
          </p>

          {/* Dual Builder Options */}
          <div className="mt-8 grid max-w-4xl grid-cols-1 gap-4 md:grid-cols-2">
            <div className="border border-offwhite/20 bg-[#0E2049] p-5">
              <p className="font-mono text-xs font-bold tracking-[0.14em] text-champagne uppercase">
                Option 01 · Without Labor
              </p>
              <h2 className="mt-2 font-sans text-xl font-extrabold text-offwhite">
                Bulk Material Supply Only
              </h2>
              <p className="mt-2 text-xs font-medium leading-relaxed text-offwhite/80 sm:text-sm">
                Factory-sealed drums of interior emulsions, coastal weather-shield, primers, and
                Rockwall texture bags delivered to your Karachi site at trade volume rates.
              </p>
            </div>
            <div className="border border-terracotta/60 bg-[#0E2049] p-5">
              <p className="font-mono text-xs font-bold tracking-[0.14em] text-terracotta uppercase">
                Option 02 · With Labor
              </p>
              <h2 className="mt-2 font-sans text-xl font-extrabold text-offwhite">
                Turnkey Supply + Insured Crew
              </h2>
              <p className="mt-2 text-xs font-medium leading-relaxed text-offwhite/80 sm:text-sm">
                End-to-end execution across exterior elevations, tower apartments, Rockwall
                facades, and parking epoxy with dedicated site engineering &amp; milestone SLAs.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#boq-portal"
              className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-terracotta px-7 text-sm font-bold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#DC610D]"
            >
              <span>Submit BOQ / Request Trade Rates</span>
              <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <a
              href={buildWhatsAppUrl(
                'Assalam-o-Alaikum Dura-Pro Corporate Desk, I am a builder/developer inquiring about bulk wall paint & texture supply (with or without labor) in Karachi.',
                true
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-13 items-center justify-center gap-2 rounded-full border-2 border-offwhite/80 px-6 text-sm font-bold text-offwhite whitespace-nowrap shrink-0 transition-colors hover:bg-offwhite hover:text-espresso"
            >
              <span>WhatsApp Corporate Desk</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <a
              href={`tel:+${BRAND.corporatePhoneDigits}`}
              className="inline-flex h-13 items-center gap-2 text-sm font-bold text-champagne underline underline-offset-4 whitespace-nowrap shrink-0 hover:text-offwhite"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">{BRAND.corporatePhone}</span>
            </a>
          </div>
        </div>

        <div className="w-full border-t border-offwhite/15 bg-[#0E2049] px-6 pt-5 pb-16 sm:py-5 sm:pl-10 sm:pr-56 lg:pl-14 lg:pr-64">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <div>
              <p className="font-sans text-xl font-extrabold text-offwhite tabular-nums sm:text-2xl">
                {LANDMARK_PROJECTS.length}+ Towers
              </p>
              <p className="text-xs font-medium text-offwhite/75">Verified Karachi Deliveries</p>
            </div>
            <div>
              <p className="font-sans text-xl font-extrabold text-champagne sm:text-2xl">
                48 Hours
              </p>
              <p className="text-xs font-medium text-offwhite/75">Itemized BOQ Turnaround</p>
            </div>
            <div>
              <p className="font-sans text-xl font-extrabold text-offwhite sm:text-2xl">
                Trade Bulk
              </p>
              <p className="text-xs font-medium text-offwhite/75">Material-Only Direct Dispatch</p>
            </div>
            <div>
              <p className="font-sans text-xl font-extrabold text-offwhite sm:text-2xl">
                Insured HSE
              </p>
              <p className="text-xs font-medium text-offwhite/75">Swing-Stage High-Rise Crews</p>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Portal & Technical Matrix */}
      <section
        id="boq-portal"
        className="min-h-[calc(100svh-4rem)] w-full border-b border-stone bg-travertine px-6 py-16 sm:min-h-[calc(100svh-5rem)] sm:px-10 lg:px-14 lg:py-20"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Institutional Guarantees & TDS */}
          <div className="space-y-10 lg:col-span-5">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-slate-navy uppercase">
                Builder SLA Commitments
              </p>
              <div className="mt-4 divide-y divide-stone border-y border-stone">
                {SLA_GUARANTEES.map((item, idx) => (
                  <div key={item.title} className="py-4">
                    <p className="font-mono text-xs font-bold text-terracotta tabular-nums">
                      {String(idx + 1).padStart(2, '0')}.
                    </p>
                    <h2 className="mt-1 font-sans text-xl font-extrabold text-espresso">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-sm font-medium leading-relaxed text-taupe">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-slate-navy uppercase">
                Technical Datasheet (TDS) Reference
              </p>
              <div className="mt-4 space-y-3">
                {TDS_SPECS.map((tds) => (
                  <div key={tds.code} className="border border-stone bg-alabaster p-5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-mono text-xs font-bold text-slate-navy">{tds.code}</p>
                      <Check className="h-4 w-4 text-terracotta shrink-0" aria-hidden="true" />
                    </div>
                    <p className="mt-1 font-sans text-lg font-extrabold text-espresso">{tds.name}</p>
                    <p className="mt-1 text-xs font-medium leading-relaxed text-taupe">
                      {tds.spec}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: BOQ Submission Portal */}
          <div className="lg:col-span-7">
            <BoqTenderForm />
          </div>
        </div>
      </section>
    </>
  );
}
