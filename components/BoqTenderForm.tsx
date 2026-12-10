'use client';

import React, { useState } from 'react';
import { Check, ArrowUpRight, ArrowRight, FileText, Download } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '@/lib/brand';
import { validateEmail, validatePakistaniPhone } from '@/lib/estimator';

const DELIVERY_MODES = [
  'Material Supply Only (Without Labor)',
  'Turnkey Supply + Skilled Labor',
  'Compare Both Quotes',
] as const;

type DeliveryMode = (typeof DELIVERY_MODES)[number];

const B2B_SCOPES = [
  'Bulk Wall Paint & Emulsion Supply / Application',
  'Natural Rockwall / Mineral Texture Elevations',
  'Exterior Coastal Facade & Swing-Stage Rigging',
  'Basement Parking Self-Leveling Epoxy',
  'Roof Elastomeric Waterproofing & Heat Proofing',
  'Architectural Wood Polish & 2K PU Millwork',
];

interface TenderReceipt {
  reference: string;
  deliveryMode: DeliveryMode;
  firm: string;
  contactName: string;
  role: string;
  phone: string;
  email: string;
  projectLocation: string;
  estimatedArea: string;
  selectedScopes: string[];
  boqFileName: string | null;
}

export function BoqTenderForm() {
  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode>(
    'Material Supply Only (Without Labor)'
  );
  const [firm, setFirm] = useState('');
  const [contactName, setContactName] = useState('');
  const [role, setRole] = useState('Developer / Builder');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [projectLocation, setProjectLocation] = useState('Clifton / DHA Karachi');
  const [estimatedArea, setEstimatedArea] = useState('50,000+ sq. ft.');
  const [selectedScopes, setSelectedScopes] = useState<string[]>([B2B_SCOPES[0], B2B_SCOPES[1]]);
  const [boqFileName, setBoqFileName] = useState<string | null>(null);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<TenderReceipt | null>(null);

  const toggleScope = (scope: string) => {
    setSelectedScopes((prev) =>
      prev.includes(scope) ? prev.filter((item) => item !== scope) : [...prev, scope]
    );
  };

  const handleDownloadProfile = () => {
    const content = [
      'DURA-PRO PAINTING CO. — CORPORATE CAPABILITY & TECHNICAL BRIEF (2026)',
      '======================================================================',
      `Legal Name: ${BRAND.legalName}`,
      `Established: ${BRAND.foundedYear} (Karachi, Pakistan)`,
      `Headquarters: ${BRAND.address}`,
      `Corporate & Tender Desk: ${BRAND.corporatePhone}`,
      `WhatsApp Concierge: ${BRAND.primaryPhone}`,
      `Email: ${BRAND.email}`,
      '',
      'TWO BUILDER ENGAGEMENT MODELS:',
      'A) Material Supply Only (Without Labor) — Factory-direct bulk wall paint & Rockwall texture dispatch',
      'B) Turnkey Supply + Skilled Labor — Complete BOQ execution with insured high-rise swing-stage crews',
      '',
      'CORE INSTITUTIONAL CAPABILITIES:',
      '01. High-Rise Exterior Elastomeric & Salt-Air Coastal Facade Systems',
      '02. Multi-Floor Turnkey Residential & Commercial Interior Painting',
      '03. Hand-Troweled Natural Stone Rockwall, Limewash & Microcement',
      '04. Zero-Demolition Fiber-Reinforced Roof Waterproofing & Heat Proofing',
      '05. Diamond-Ground Self-Leveling Basement Parking & Court Epoxy',
      '06. Fine 2K Polyurethane Millwork & Deco Refinishing',
      '',
      'VERIFIED KARACHI LANDMARK PORTFOLIO (16 PROJECTS):',
      '- Shayan Grand Residency (Shayan Builders & Developers)',
      '- Country Infinity Tower (Country Group, Clifton)',
      '- Address Tower (Greystone Developers, Clifton)',
      '- Sadiq Trade Center (Al Sadiq Group, SMCHS)',
      '- City Tower Mall & Residency (Zain Group, Safoora)',
      '- Iconic Goldline, Shayan Iconic Homes, Garden Square',
      '- Afroze Mobile Mall & Residency (Thara Group)',
      '- Faizan Heights & Landmark, Centric Tower, RJ Haven, DR Tower',
      '- Airport Residency, Tricon Tower, Ignite Clifton Sports Pavilion',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Dura-Pro-Corporate-Capability-Brief-2026.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (firm.trim().length < 2) {
      setError('Please enter your builder, developer, or architectural studio name.');
      return;
    }
    if (contactName.trim().length < 2) {
      setError('Please enter the point-of-contact name.');
      return;
    }
    if (!validatePakistaniPhone(phone)) {
      setError('Please enter a valid contact phone number.');
      return;
    }
    if (email.trim() && !validateEmail(email)) {
      setError('Please enter a valid corporate email address.');
      return;
    }
    if (selectedScopes.length === 0) {
      setError('Please select at least one coating scope for your tender.');
      return;
    }

    const reference = `DP-BOQ-${String(Date.now()).slice(-6)}`;
    setError(null);
    setReceipt({
      reference,
      deliveryMode,
      firm: firm.trim(),
      contactName: contactName.trim(),
      role,
      phone: phone.trim(),
      email: email.trim() || 'Not provided',
      projectLocation,
      estimatedArea,
      selectedScopes,
      boqFileName,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border border-stone bg-alabaster p-5">
        <div className="flex items-center gap-3">
          <FileText className="h-5 w-5 text-slate-navy shrink-0" aria-hidden="true" />
          <div>
            <p className="text-sm font-extrabold text-espresso">
              Corporate Pre-Qualification &amp; Capability Brief (2026)
            </p>
            <p className="text-xs font-medium text-taupe">
              16 verified Karachi landmark references, trade supply terms &amp; HSE rigging specs.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleDownloadProfile}
          className="inline-flex h-10 items-center gap-2 border border-umber bg-umber px-4 text-xs font-bold text-offwhite whitespace-nowrap shrink-0 transition-colors hover:bg-slate-navy"
        >
          <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Download Brief</span>
        </button>
      </div>

      <div className="border border-stone bg-alabaster p-6 sm:p-8">
        {receipt ? (
          <div data-testid="boq-confirmation" className="space-y-6">
            <div className="border border-stone bg-travertine p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-terracotta text-white">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-navy">
                    Builder Quote &amp; BOQ Registered
                  </p>
                  <p className="font-mono text-sm font-bold text-espresso tabular-nums">
                    {receipt.reference}
                  </p>
                </div>
              </div>

              <dl className="mt-5 grid grid-cols-1 gap-4 border-t border-stone pt-5 text-sm sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <dt className="text-xs font-bold text-taupe uppercase">Delivery Mode</dt>
                  <dd className="mt-0.5 font-sans text-base font-extrabold text-terracotta">
                    {receipt.deliveryMode}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-bold text-taupe uppercase">Organization</dt>
                  <dd className="font-bold text-espresso">{receipt.firm}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold text-taupe uppercase">Contact Person</dt>
                  <dd className="font-medium text-espresso">
                    {receipt.contactName} ({receipt.role})
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-bold text-taupe uppercase">Direct Phone</dt>
                  <dd className="font-mono text-xs font-bold text-espresso tabular-nums">
                    {receipt.phone}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-bold text-taupe uppercase">Scale &amp; Location</dt>
                  <dd className="font-medium text-espresso">
                    {receipt.estimatedArea} · {receipt.projectLocation}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs font-bold text-taupe uppercase">Selected Scopes</dt>
                  <dd className="mt-1 text-xs font-medium leading-relaxed text-espresso">
                    {receipt.selectedScopes.join(' · ')}
                  </dd>
                </div>
                {receipt.boqFileName && (
                  <div className="sm:col-span-2">
                    <dt className="text-xs font-bold text-taupe uppercase">
                      Referenced BOQ / Drawing File
                    </dt>
                    <dd className="font-mono text-xs font-bold text-espresso">
                      {receipt.boqFileName}
                    </dd>
                  </div>
                )}
              </dl>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={buildWhatsAppUrl(
                  `Corporate Builder Quote (${receipt.reference})\nDelivery Mode: ${receipt.deliveryMode}\nFirm: ${receipt.firm}\nContact: ${receipt.contactName} (${receipt.role})\nLocation: ${receipt.projectLocation}\nScale: ${receipt.estimatedArea}\nScopes: ${receipt.selectedScopes.join(', ')}`,
                  true
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-13 items-center gap-2 rounded-full bg-terracotta px-7 text-sm font-bold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#DC610D]"
              >
                <span>Dispatch to Corporate Desk ({BRAND.corporatePhone})</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => setReceipt(null)}
                className="inline-flex h-13 items-center rounded-full border-2 border-umber px-6 text-sm font-bold text-espresso whitespace-nowrap shrink-0 hover:bg-umber hover:text-offwhite"
              >
                Submit Another Quote
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-navy">
                48-Hour Commercial Proposal SLA
              </p>
              <h2 className="mt-2 font-sans text-2xl font-extrabold tracking-[-0.025em] text-espresso sm:text-3xl">
                Request Bulk Trade Supply or Turnkey BOQ
              </h2>
            </div>

            {error && (
              <div
                role="alert"
                className="border border-terracotta bg-travertine px-4 py-3 text-sm font-bold text-espresso"
              >
                {error}
              </div>
            )}

            {/* Required Delivery Mode Selector: Without Labor vs With Labor */}
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-espresso">
                Select Builder Delivery Mode *
              </p>
              <div
                role="radiogroup"
                aria-label="Builder delivery mode"
                className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3"
              >
                {DELIVERY_MODES.map((mode) => {
                  const active = deliveryMode === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setDeliveryMode(mode)}
                      className={`border px-3.5 py-3 text-left text-xs font-bold leading-snug transition-colors ${
                        active
                          ? 'border-terracotta bg-umber text-offwhite'
                          : 'border-stone bg-travertine text-espresso hover:border-umber'
                      }`}
                    >
                      {mode}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="boq-firm"
                  className="block text-xs font-bold uppercase tracking-[0.12em] text-espresso"
                >
                  Builder / Developer / Firm *
                </label>
                <input
                  id="boq-firm"
                  type="text"
                  required
                  value={firm}
                  onChange={(e) => setFirm(e.target.value)}
                  placeholder="e.g. Horizon Builders / Studio A"
                  className="mt-2 h-11 w-full border border-stone bg-alabaster px-3.5 text-sm font-medium text-espresso"
                />
              </div>

              <div>
                <label
                  htmlFor="boq-contact"
                  className="block text-xs font-bold uppercase tracking-[0.12em] text-espresso"
                >
                  Contact Person *
                </label>
                <input
                  id="boq-contact"
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="e.g. Engr. Salman Qureshi"
                  className="mt-2 h-11 w-full border border-stone bg-alabaster px-3.5 text-sm font-medium text-espresso"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="boq-role"
                  className="block text-xs font-bold uppercase tracking-[0.12em] text-espresso"
                >
                  Role
                </label>
                <select
                  id="boq-role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="mt-2 h-11 w-full border border-stone bg-alabaster px-3 text-sm font-medium text-espresso"
                >
                  <option value="Developer / Builder">Developer / Builder</option>
                  <option value="Principal Architect">Principal Architect</option>
                  <option value="Interior Designer">Interior Designer</option>
                  <option value="Procurement / QS Engineer">Procurement / QS Engineer</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="boq-phone"
                  className="block text-xs font-bold uppercase tracking-[0.12em] text-espresso"
                >
                  Phone / WhatsApp *
                </label>
                <input
                  id="boq-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+92 346 4672443"
                  className="mt-2 h-11 w-full border border-stone bg-alabaster px-3.5 text-sm font-medium text-espresso"
                />
              </div>

              <div>
                <label
                  htmlFor="boq-email"
                  className="block text-xs font-bold uppercase tracking-[0.12em] text-espresso"
                >
                  Corporate Email
                </label>
                <input
                  id="boq-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="projects@company.pk"
                  className="mt-2 h-11 w-full border border-stone bg-alabaster px-3.5 text-sm font-medium text-espresso"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="boq-location"
                  className="block text-xs font-bold uppercase tracking-[0.12em] text-espresso"
                >
                  Project Location
                </label>
                <input
                  id="boq-location"
                  type="text"
                  value={projectLocation}
                  onChange={(e) => setProjectLocation(e.target.value)}
                  className="mt-2 h-11 w-full border border-stone bg-alabaster px-3.5 text-sm font-medium text-espresso"
                />
              </div>

              <div>
                <label
                  htmlFor="boq-area"
                  className="block text-xs font-bold uppercase tracking-[0.12em] text-espresso"
                >
                  Estimated Project Scale
                </label>
                <select
                  id="boq-area"
                  value={estimatedArea}
                  onChange={(e) => setEstimatedArea(e.target.value)}
                  className="mt-2 h-11 w-full border border-stone bg-alabaster px-3 text-sm font-medium text-espresso"
                >
                  <option value="10,000 – 50,000 sq. ft.">10,000 – 50,000 sq. ft.</option>
                  <option value="50,000+ sq. ft.">50,000 – 150,000 sq. ft. (Mid-Rise)</option>
                  <option value="150,000+ sq. ft. (High-Rise Tower)">
                    150,000+ sq. ft. (High-Rise / Mall)
                  </option>
                  <option value="Multi-Villa / Residential Precinct">
                    Multi-Villa / Residential Precinct
                  </option>
                </select>
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-espresso">
                Required Paint &amp; Texture Packages *
              </p>
              <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {B2B_SCOPES.map((scope) => {
                  const checked = selectedScopes.includes(scope);
                  return (
                    <label
                      key={scope}
                      className={`flex cursor-pointer items-center gap-3 border px-3.5 py-3 text-xs transition-colors ${
                        checked
                          ? 'border-umber bg-travertine font-bold text-espresso'
                          : 'border-stone bg-alabaster font-medium text-taupe hover:text-espresso'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleScope(scope)}
                        className="h-4 w-4 accent-umber"
                      />
                      <span>{scope}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="boq-file"
                className="block text-xs font-bold uppercase tracking-[0.12em] text-espresso"
              >
                Attach BOQ / Elevation Schedule (Optional)
              </label>
              <input
                id="boq-file"
                type="file"
                accept=".pdf,.xlsx,.xls,.csv,.dwg,.doc,.docx"
                onChange={(e) => setBoqFileName(e.target.files?.[0]?.name || null)}
                className="mt-2 block w-full border border-stone bg-travertine px-3 py-2.5 text-xs font-medium text-espresso file:mr-4 file:border-0 file:bg-umber file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-offwhite"
              />
            </div>

            <div>
              <label
                htmlFor="boq-notes"
                className="block text-xs font-bold uppercase tracking-[0.12em] text-espresso"
              >
                Volume / Specification Notes
              </label>
              <textarea
                id="boq-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Drum counts, Rockwall bag volume, preferred brand spec (Jotun, Dulux, Nippon), or mobilization timeline..."
                className="mt-2 w-full border border-stone bg-alabaster p-3.5 text-sm font-medium text-espresso"
              />
            </div>

            <button
              type="submit"
              className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-terracotta px-7 text-sm font-bold text-white transition-colors hover:bg-[#DC610D]"
            >
              <span>Submit Builder Quote / BOQ</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
