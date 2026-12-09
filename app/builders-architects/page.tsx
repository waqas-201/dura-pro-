import React from 'react';
import type { Metadata } from 'next';
import { BRAND } from '@/lib/brand';
import { LANDMARK_PROJECTS } from '@/lib/catalog';
import { buildBreadcrumbJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { BoqTenderForm } from '@/components/BoqTenderForm';

export const metadata: Metadata = {
  title: 'Builders, Developers & Architects B2B Portal',
  description:
    'Turnkey high-rise painting, coastal facade protection, basement epoxy, BOQ tender quoting, and Technical Datasheets for Karachi developers and architects.',
};

const SLA_GUARANTEES = [
  {
    title: 'Dedicated Site Engineer & Daily QA Logs',
    detail:
      'Floor-by-floor dry-film inspection, batch verification, and structured daily photographic reporting to your project manager.',
  },
  {
    title: 'Insured Swing-Stage & Rope-Access Rigging',
    detail:
      'Motorized suspended cradles, full-body safety harnesses, and wind-speed protocols compliant with high-rise site HSE norms.',
  },
  {
    title: 'Mockup Apartment & Elevation Approval',
    detail:
      'Full-scale sample rooms and exterior facade swatches locked prior to bulk procurement to eliminate post-handover snags.',
  },
  {
    title: 'Predictable Milestone Delivery',
    detail:
      'Scalable multi-crew deployment engineered to keep handover schedules intact across 15 to 30+ storey towers.',
  },
];

const TDS_SPECS = [
  {
    code: 'TDS-EXT-01',
    name: 'Coastal Elastomeric Weather-Shield System',
    spec: 'Silane/Acrylic Penetrating Sealer + 2–3 Coats High-Build Elastomeric (DFT 180–220 µm)',
  },
  {
    code: 'TDS-INT-02',
    name: 'Turnkey Architectural Interior Matte Suite',
    spec: '2-Coat Polymer Skim Putty + Alkali Primer + 2–3 Coats Low-VOC Washable Emulsion',
  },
  {
    code: 'TDS-EPX-03',
    name: 'Basement Parking & Commercial Floor Epoxy',
    spec: 'CSP-3 Diamond Grind + Moisture Barrier Primer + 2mm Self-Leveling Resin + PU Seal',
  },
  {
    code: 'TDS-WTP-04',
    name: 'Zero-Demolition Roof Waterproofing & Cool Roof',
    spec: 'PU Fillet Sealant + Fiber-Mesh Reinforced Elastomeric Membrane + High-SRI Topcoat',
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

      <section className="border-b border-stone bg-umber py-16 text-offwhite lg:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-4">
              <span className="h-[2px] w-8 bg-champagne shrink-0" aria-hidden="true" />
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-champagne">
                Institutional &amp; Trade Division · Since 2013
              </p>
            </div>
            <h1 className="mt-5 font-serif text-4xl font-normal leading-tight text-offwhite sm:text-5xl lg:text-[56px]">
              Turnkey High-Rise &amp; Architectural Trade Portal
            </h1>
            <p className="mt-5 text-base leading-relaxed text-offwhite/80">
              Partnering with Karachi’s premier real estate developers, structural consultants, and
              interior architects to deliver snag-free tower elevations, commercial malls, and
              bespoke luxury residences.
            </p>
            <p className="mt-6 font-mono text-xs text-champagne tabular-nums">
              Direct Corporate Desk: {BRAND.corporatePhone} · {LANDMARK_PROJECTS.length} Verified
              Karachi Landmarks Delivered
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-stone bg-travertine py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left: Institutional Guarantees & TDS */}
            <div className="space-y-10 lg:col-span-5">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
                  Execution SLA Commitments
                </p>
                <div className="mt-4 divide-y divide-stone border-y border-stone">
                  {SLA_GUARANTEES.map((item, idx) => (
                    <div key={item.title} className="py-4">
                      <p className="font-mono text-[11px] text-taupe tabular-nums">
                        {String(idx + 1).padStart(2, '0')}.
                      </p>
                      <h2 className="mt-1 font-serif text-xl font-normal text-espresso">
                        {item.title}
                      </h2>
                      <p className="mt-1.5 text-xs leading-relaxed text-taupe">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
                  Technical Datasheet (TDS) Reference Matrix
                </p>
                <div className="mt-4 space-y-3">
                  {TDS_SPECS.map((tds) => (
                    <div key={tds.code} className="border border-stone bg-alabaster p-4">
                      <p className="font-mono text-[11px] text-slate-navy">{tds.code}</p>
                      <p className="mt-1 font-serif text-lg text-espresso">{tds.name}</p>
                      <p className="mt-1 text-xs leading-relaxed text-taupe">{tds.spec}</p>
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
        </div>
      </section>
    </>
  );
}
