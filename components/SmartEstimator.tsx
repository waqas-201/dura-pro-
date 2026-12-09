'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { BRAND } from '@/lib/brand';
import {
  PropertyType,
  FinishTier,
  WallCondition,
  PlotPresetSqYds,
  PlotPresetMarla,
  PROPERTY_LABELS,
  FINISH_TIERS,
  CONDITION_MULTIPLIERS,
  convertPlotSqYdsToPaintableSqFt,
  convertMarlaToPaintableSqFt,
  calculateProjectEstimate,
  formatPkr,
  buildEstimateWhatsAppUrl,
  validatePakistaniPhone,
} from '@/lib/estimator';
import { useConcierge } from './ConciergeProvider';

const PLOT_PRESETS_SQ_YDS: PlotPresetSqYds[] = [120, 250, 500, 1000, 2000];
const PLOT_PRESETS_MARLA: { value: PlotPresetMarla; label: string }[] = [
  { value: 5, label: '5 Marla' },
  { value: 10, label: '10 Marla' },
  { value: 20, label: '20 Marla (1 Kanal)' },
  { value: 40, label: '40 Marla (2 Kanal)' },
];
const PROPERTY_KEYS: PropertyType[] = ['villa', 'apartment', 'commercial', 'high-rise'];
const FINISH_KEYS: FinishTier[] = [
  'interior-architectural-painting',
  'exterior-coastal-facade',
  'rockwall-architectural-textures',
  'builder-turnkey-highrise',
  'roof-waterproofing-heatproofing',
  'epoxy-floor-coatings',
  'wood-polish-deco-refinishing',
];
const CONDITION_KEYS: WallCondition[] = ['good-existing', 'fresh-plaster', 'dampness-repair'];

export function SmartEstimator() {
  const { setConciergeContext } = useConcierge();

  const [propertyType, setPropertyType] = useState<PropertyType>('villa');
  const [finishTier, setFinishTier] = useState<FinishTier>('interior-architectural-painting');
  const [wallCondition, setWallCondition] = useState<WallCondition>('good-existing');
  const [plotUnit, setPlotUnit] = useState<'sq-yds' | 'marla'>('sq-yds');
  const [activeSqYds, setActiveSqYds] = useState<PlotPresetSqYds | null>(500);
  const [activeMarla, setActiveMarla] = useState<PlotPresetMarla | null>(null);
  const [areaSqFt, setAreaSqFt] = useState<number>(() =>
    convertPlotSqYdsToPaintableSqFt(500, 'interior-architectural-painting')
  );
  const [hasInteracted, setHasInteracted] = useState(false);

  // Inline booking lock form
  const [showLockForm, setShowLockForm] = useState(false);
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientArea, setClientArea] = useState('DHA Phase 6–8');
  const [formError, setFormError] = useState<string | null>(null);
  const [lockedRef, setLockedRef] = useState<string | null>(null);

  const estimate = useMemo(
    () =>
      calculateProjectEstimate({
        propertyType,
        areaSqFt,
        finishTier,
        wallCondition,
      }),
    [propertyType, areaSqFt, finishTier, wallCondition]
  );

  const whatsappHref = useMemo(
    () =>
      buildEstimateWhatsAppUrl(
        { propertyType, areaSqFt, finishTier, wallCondition },
        estimate
      ),
    [propertyType, areaSqFt, finishTier, wallCondition, estimate]
  );

  useEffect(() => {
    if (!hasInteracted) return;
    const label = `${formatPkr(estimate.lowPkr)}–${formatPkr(estimate.highPkr)}`;
    const msg = [
      'Assalam-o-Alaikum Dura-Pro Team,',
      'I calculated an architectural painting estimate on your website:',
      `• Property: ${PROPERTY_LABELS[propertyType]}`,
      `• Area: ${estimate.areaSqFt.toLocaleString('en-US')} sq. ft.`,
      `• System: ${FINISH_TIERS[finishTier].label}`,
      `• Condition: ${CONDITION_MULTIPLIERS[wallCondition].label}`,
      `• Range: ${label}`,
    ].join('\n');
    setConciergeContext(msg, 'WhatsApp Estimate');
  }, [
    hasInteracted,
    propertyType,
    finishTier,
    wallCondition,
    estimate.areaSqFt,
    estimate.lowPkr,
    estimate.highPkr,
    setConciergeContext,
  ]);

  const handleSelectSqYds = (sqYds: PlotPresetSqYds) => {
    setHasInteracted(true);
    setActiveSqYds(sqYds);
    setActiveMarla(null);
    setAreaSqFt(convertPlotSqYdsToPaintableSqFt(sqYds, finishTier));
  };

  const handleSelectMarla = (marla: PlotPresetMarla) => {
    setHasInteracted(true);
    setActiveMarla(marla);
    setActiveSqYds(null);
    setAreaSqFt(convertMarlaToPaintableSqFt(marla, finishTier));
  };

  const handleSelectFinish = (nextFinish: FinishTier) => {
    setHasInteracted(true);
    setFinishTier(nextFinish);
    if (activeSqYds !== null) {
      setAreaSqFt(convertPlotSqYdsToPaintableSqFt(activeSqYds, nextFinish));
    } else if (activeMarla !== null) {
      setAreaSqFt(convertMarlaToPaintableSqFt(activeMarla, nextFinish));
    }
  };

  const handleManualArea = (nextArea: number) => {
    setHasInteracted(true);
    setActiveSqYds(null);
    setActiveMarla(null);
    setAreaSqFt(nextArea);
  };

  const handleLockEstimate = (e: React.FormEvent) => {
    e.preventDefault();
    if (clientName.trim().length < 2) {
      setFormError('Please enter your name to lock this written estimate.');
      return;
    }
    if (!validatePakistaniPhone(clientPhone)) {
      setFormError('Please enter a valid Pakistani mobile number (e.g. +92 333 2166297).');
      return;
    }
    setFormError(null);
    setLockedRef(`DP-EST-${String(Date.now()).slice(-6)}`);
  };

  return (
    <section id="estimator" className="border-b border-stone bg-alabaster py-20 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="max-w-2xl border-b border-stone pb-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
            Karachi PKR 2026 Transparent Pricing Engine · All 7 Systems
          </p>
          <h2 className="mt-3 font-serif text-3xl font-normal leading-tight text-espresso sm:text-4xl lg:text-[42px]">
            Smart Architectural Cost &amp; Area Estimator
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-taupe sm:text-base">
            Convert Karachi Sq. Yds. or Marla plot sizes into transparent turnkey PKR ranges across
            all seven coating systems before scheduling your zero-fee on-site measurement.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Controls */}
          <div className="space-y-8 border border-stone bg-travertine p-6 sm:p-8 lg:col-span-7">
            {/* 1. Property Type */}
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
                01. Property Type
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {PROPERTY_KEYS.map((key) => {
                  const active = propertyType === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setHasInteracted(true);
                        setPropertyType(key);
                      }}
                      className={`h-11 border px-3 text-xs font-medium whitespace-nowrap transition-colors ${
                        active
                          ? 'border-umber bg-umber text-offwhite'
                          : 'border-stone bg-alabaster text-espresso hover:border-espresso/40'
                      }`}
                    >
                      {PROPERTY_LABELS[key]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Plot Converter (Sq. Yds. / Marla) & Surface Area */}
            <div className="border-t border-stone pt-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
                  02. Karachi Plot Converter (Sq. Yds. / Marla) or Sq. Ft.
                </p>
                <div className="flex items-center gap-3">
                  <div className="inline-flex border border-stone bg-alabaster" role="group" aria-label="Plot unit toggle">
                    <button
                      type="button"
                      aria-pressed={plotUnit === 'sq-yds'}
                      onClick={() => setPlotUnit('sq-yds')}
                      className={`h-8 px-3 text-[11px] font-medium transition-colors ${
                        plotUnit === 'sq-yds'
                          ? 'bg-umber text-offwhite'
                          : 'text-taupe hover:text-espresso'
                      }`}
                    >
                      Sq. Yds.
                    </button>
                    <button
                      type="button"
                      aria-pressed={plotUnit === 'marla'}
                      onClick={() => setPlotUnit('marla')}
                      className={`h-8 px-3 text-[11px] font-medium transition-colors ${
                        plotUnit === 'marla'
                          ? 'bg-umber text-offwhite'
                          : 'text-taupe hover:text-espresso'
                      }`}
                    >
                      Marla
                    </button>
                  </div>
                  <span className="font-mono text-sm font-medium text-espresso tabular-nums whitespace-nowrap">
                    {areaSqFt.toLocaleString('en-US')} sq. ft.
                  </span>
                </div>
              </div>

              {plotUnit === 'sq-yds' ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  {PLOT_PRESETS_SQ_YDS.map((sqYds) => {
                    const active = activeSqYds === sqYds;
                    return (
                      <button
                        key={sqYds}
                        type="button"
                        aria-pressed={active}
                        onClick={() => handleSelectSqYds(sqYds)}
                        className={`h-9 border px-3.5 font-mono text-xs tabular-nums whitespace-nowrap transition-colors ${
                          active
                            ? 'border-espresso bg-espresso text-offwhite'
                            : 'border-stone bg-alabaster text-espresso hover:border-espresso/40'
                        }`}
                      >
                        {sqYds} Sq. Yds.
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="mt-3 flex flex-wrap gap-2">
                  {PLOT_PRESETS_MARLA.map((preset) => {
                    const active = activeMarla === preset.value;
                    return (
                      <button
                        key={preset.value}
                        type="button"
                        aria-pressed={active}
                        onClick={() => handleSelectMarla(preset.value)}
                        className={`h-9 border px-3.5 font-mono text-xs tabular-nums whitespace-nowrap transition-colors ${
                          active
                            ? 'border-espresso bg-espresso text-offwhite'
                            : 'border-stone bg-alabaster text-espresso hover:border-espresso/40'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="mt-5">
                <label htmlFor="area-sqft-slider" className="sr-only">
                  Paintable surface area in square feet
                </label>
                <input
                  id="area-sqft-slider"
                  type="range"
                  min={400}
                  max={25000}
                  step={100}
                  value={Math.min(25000, areaSqFt)}
                  onChange={(e) => handleManualArea(Number(e.target.value))}
                  className="h-1.5 w-full cursor-pointer appearance-none bg-stone accent-umber"
                />
                <div className="mt-2 flex justify-between font-mono text-[11px] text-taupe tabular-nums">
                  <span>400 sq. ft.</span>
                  <span>12,500 sq. ft.</span>
                  <span>25,000 sq. ft.</span>
                </div>
              </div>
            </div>

            {/* 3. All 7 Architectural Coating Systems */}
            <div className="border-t border-stone pt-7">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
                03. Architectural Coating System (7 Systems)
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {FINISH_KEYS.map((key) => {
                  const tier = FINISH_TIERS[key];
                  const active = finishTier === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleSelectFinish(key)}
                      className={`flex flex-col border p-3.5 text-left transition-colors ${
                        active
                          ? 'border-umber bg-umber text-offwhite'
                          : 'border-stone bg-alabaster text-espresso hover:border-espresso/40'
                      }`}
                    >
                      <span className="text-xs font-medium">{tier.label}</span>
                      <span
                        className={`mt-1 font-mono text-[11px] tabular-nums ${
                          active ? 'text-champagne' : 'text-taupe'
                        }`}
                      >
                        Base PKR {tier.baseLow} – {tier.baseHigh} / sq. ft.
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Wall Condition */}
            <div className="border-t border-stone pt-7">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
                04. Existing Surface &amp; Moisture Condition
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {CONDITION_KEYS.map((key) => {
                  const item = CONDITION_MULTIPLIERS[key];
                  const active = wallCondition === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setHasInteracted(true);
                        setWallCondition(key);
                      }}
                      className={`h-11 border px-3 text-xs font-medium whitespace-nowrap transition-colors ${
                        active
                          ? 'border-umber bg-umber text-offwhite'
                          : 'border-stone bg-alabaster text-espresso hover:border-espresso/40'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Executive Estimate Summary (Dark Editorial Card) */}
          <div
            data-testid="estimator-summary-card"
            className="border border-champagne/25 bg-umber p-6 text-offwhite sm:p-8 lg:sticky lg:top-24 lg:col-span-5"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-champagne">
              Turnkey Material &amp; Execution Estimate
            </p>

            <div className="mt-5 border-b border-offwhite/15 pb-6">
              <p
                data-testid="estimator-pkr-range"
                className="font-mono text-2xl font-medium tracking-tight text-offwhite tabular-nums sm:text-3xl"
              >
                {formatPkr(estimate.lowPkr)} – {formatPkr(estimate.highPkr)}
              </p>
              <p className="mt-2 font-mono text-xs text-offwhite/70 tabular-nums">
                Effective Rate: PKR {estimate.rateLowPerSqFt} – {estimate.rateHighPerSqFt} / sq. ft.
              </p>
            </div>

            <dl className="mt-6 space-y-3.5 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-offwhite/65">Estimated Surface Area</dt>
                <dd className="font-mono text-offwhite tabular-nums">
                  {estimate.areaSqFt.toLocaleString('en-US')} sq. ft.
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-offwhite/65">Estimated Timeline</dt>
                <dd className="font-mono text-offwhite tabular-nums">
                  {estimate.estimatedDaysMin} – {estimate.estimatedDaysMax} working days
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-offwhite/65">Site Moisture Audit</dt>
                <dd className="text-champagne">Complimentary (PKR 0)</dd>
              </div>
            </dl>

            <div className="mt-6 space-y-3 border-t border-offwhite/15 pt-5 text-xs leading-relaxed text-offwhite/80">
              <p>
                <span className="font-medium text-offwhite">Recommended System: </span>
                {estimate.recommendedSystem}
              </p>
              <p>
                <span className="font-medium text-offwhite">Substrate Prep: </span>
                {estimate.prepSummary}
              </p>
            </div>

            <div className="mt-7 space-y-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="estimator-whatsapp-cta"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-alabaster px-5 text-center text-xs font-semibold text-espresso transition-opacity hover:opacity-90 sm:text-sm"
              >
                <span>Send Estimate &amp; Book on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>

              <button
                type="button"
                onClick={() => {
                  setShowLockForm((prev) => !prev);
                  setFormError(null);
                }}
                className="inline-flex h-11 w-full items-center justify-center border border-champagne/40 px-5 text-xs font-medium text-offwhite transition-colors hover:bg-offwhite/5"
              >
                {showLockForm ? 'Hide Written Inspection Form' : 'Lock Estimate & Request Callback'}
              </button>
            </div>

            {showLockForm && (
              <div className="mt-5 border-t border-offwhite/15 pt-5">
                {lockedRef ? (
                  <div
                    role="status"
                    data-testid="estimate-locked-confirmation"
                    className="border border-champagne/40 bg-offwhite/5 p-4 text-xs text-offwhite"
                  >
                    <div className="flex items-center gap-2 text-champagne">
                      <Check className="h-4 w-4" />
                      <span className="font-mono uppercase tracking-[0.14em]">{lockedRef}</span>
                    </div>
                    <p className="mt-2 leading-relaxed text-offwhite/90">
                      Estimate locked for {clientName} ({clientArea}). Our Bahadurabad supervisor
                      will reach out on {clientPhone} to confirm your zero-fee inspection.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleLockEstimate} noValidate className="space-y-3">
                    {formError && (
                      <p role="alert" className="text-xs text-champagne">
                        {formError}
                      </p>
                    )}
                    <div>
                      <label htmlFor="est-name" className="block text-[11px] uppercase tracking-[0.16em] text-offwhite/70">
                        Your Name *
                      </label>
                      <input
                        id="est-name"
                        type="text"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="e.g. Ayesha Siddiqui"
                        className="mt-1 h-10 w-full border border-offwhite/25 bg-umber px-3 text-sm text-offwhite placeholder:text-offwhite/40"
                      />
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label htmlFor="est-phone" className="block text-[11px] uppercase tracking-[0.16em] text-offwhite/70">
                          Mobile / WhatsApp *
                        </label>
                        <input
                          id="est-phone"
                          type="tel"
                          value={clientPhone}
                          onChange={(e) => setClientPhone(e.target.value)}
                          placeholder="+92 300 0000000"
                          className="mt-1 h-10 w-full border border-offwhite/25 bg-umber px-3 text-sm text-offwhite placeholder:text-offwhite/40"
                        />
                      </div>
                      <div>
                        <label htmlFor="est-area" className="block text-[11px] uppercase tracking-[0.16em] text-offwhite/70">
                          Karachi Area
                        </label>
                        <select
                          id="est-area"
                          value={clientArea}
                          onChange={(e) => setClientArea(e.target.value)}
                          className="mt-1 h-10 w-full border border-offwhite/25 bg-umber px-2.5 text-sm text-offwhite"
                        >
                          {BRAND.serviceAreas.map((areaName) => (
                            <option key={areaName} value={areaName}>
                              {areaName}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <button
                      type="submit"
                      className="h-10 w-full bg-champagne px-4 text-xs font-semibold text-espresso transition-opacity hover:opacity-90"
                    >
                      Confirm Estimate &amp; Book Inspection
                    </button>
                  </form>
                )}
              </div>
            )}

            <p className="mt-5 text-[11px] text-offwhite/55">
              Direct WhatsApp Desk: {BRAND.primaryPhone} · Exact pricing confirmed after free laser
              measurement &amp; moisture test.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
