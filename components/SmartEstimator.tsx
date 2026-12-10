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
  { value: 20, label: '1 Kanal' },
  { value: 40, label: '2 Kanal' },
];
const PROPERTY_KEYS: PropertyType[] = ['villa', 'apartment', 'commercial', 'high-rise'];
const FINISH_KEYS: FinishTier[] = [
  'interior-architectural-painting',
  'exterior-coastal-facade',
  'rockwall-architectural-textures',
  'roof-waterproofing-heatproofing',
  'epoxy-floor-coatings',
  'wood-polish-deco-refinishing',
];
const SHORT_FINISH_LABELS: Record<FinishTier, string> = {
  'interior-architectural-painting': 'Interior Painting',
  'exterior-coastal-facade': 'Coastal Exterior',
  'rockwall-architectural-textures': 'Rockwall & Textures',
  'builder-turnkey-highrise': 'High-Rise Turnkey',
  'roof-waterproofing-heatproofing': 'Roof Waterproofing',
  'epoxy-floor-coatings': 'Epoxy Flooring',
  'wood-polish-deco-refinishing': 'Wood Polish & PU',
};
const CONDITION_KEYS: WallCondition[] = ['good-existing', 'fresh-plaster', 'dampness-repair'];
const SHORT_CONDITION_LABELS: Record<WallCondition, string> = {
  'good-existing': 'Good Walls',
  'fresh-plaster': 'New Plaster',
  'dampness-repair': 'Dampness Repair',
};

const MATERIAL_ONLY_RATIO = 0.56;

export function SmartEstimator() {
  const { setConciergeContext } = useConcierge();

  const [executionMode, setExecutionMode] = useState<'with-labor' | 'material-only'>('with-labor');
  const [propertyType, setPropertyType] = useState<PropertyType>('villa');
  const [finishTier, setFinishTier] = useState<FinishTier>('rockwall-architectural-textures');
  const [wallCondition, setWallCondition] = useState<WallCondition>('good-existing');
  const [plotUnit, setPlotUnit] = useState<'sq-yds' | 'marla'>('sq-yds');
  const [activeSqYds, setActiveSqYds] = useState<PlotPresetSqYds | null>(500);
  const [activeMarla, setActiveMarla] = useState<PlotPresetMarla | null>(null);
  const [areaSqFt, setAreaSqFt] = useState<number>(() =>
    convertPlotSqYdsToPaintableSqFt(500, 'rockwall-architectural-textures')
  );
  const [hasInteracted, setHasInteracted] = useState(false);

  const [showLockForm, setShowLockForm] = useState(false);
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientArea, setClientArea] = useState('DHA Phase 6–8');
  const [formError, setFormError] = useState<string | null>(null);
  const [lockedRef, setLockedRef] = useState<string | null>(null);

  const baseEstimate = useMemo(
    () =>
      calculateProjectEstimate({
        propertyType,
        areaSqFt,
        finishTier,
        wallCondition,
      }),
    [propertyType, areaSqFt, finishTier, wallCondition]
  );

  const displayEstimate = useMemo(() => {
    if (executionMode === 'with-labor') return baseEstimate;
    return {
      ...baseEstimate,
      lowPkr: Math.round((baseEstimate.lowPkr * MATERIAL_ONLY_RATIO) / 1000) * 1000,
      highPkr: Math.round((baseEstimate.highPkr * MATERIAL_ONLY_RATIO) / 1000) * 1000,
      rateLowPerSqFt: Math.round(baseEstimate.rateLowPerSqFt * MATERIAL_ONLY_RATIO),
      rateHighPerSqFt: Math.round(baseEstimate.rateHighPerSqFt * MATERIAL_ONLY_RATIO),
    };
  }, [baseEstimate, executionMode]);

  const whatsappHref = useMemo(() => {
    if (executionMode === 'with-labor') {
      return buildEstimateWhatsAppUrl(
        { propertyType, areaSqFt, finishTier, wallCondition },
        displayEstimate
      );
    }
    const modeMsg = [
      'Assalam-o-Alaikum Dura-Pro Corporate Desk,',
      'I calculated a BUILDER MATERIAL-ONLY (WITHOUT LABOR) supply estimate:',
      `• Property: ${PROPERTY_LABELS[propertyType]}`,
      `• Area: ${displayEstimate.areaSqFt.toLocaleString('en-US')} sq. ft.`,
      `• Material: ${FINISH_TIERS[finishTier].label}`,
      `• Estimated Bulk Material Range: ${formatPkr(displayEstimate.lowPkr)} – ${formatPkr(displayEstimate.highPkr)}`,
      'Please share bulk trade rates and delivery schedule.',
    ].join('\n');
    return `https://wa.me/${BRAND.corporatePhoneDigits}?text=${encodeURIComponent(modeMsg)}`;
  }, [executionMode, propertyType, areaSqFt, finishTier, wallCondition, displayEstimate]);

  useEffect(() => {
    if (!hasInteracted) return;
    const label = `${formatPkr(displayEstimate.lowPkr)}–${formatPkr(displayEstimate.highPkr)}`;
    const modeLabel =
      executionMode === 'with-labor'
        ? 'Turnkey (Material + Labor)'
        : 'Builder Supply Only (Without Labor)';
    const msg = [
      'Assalam-o-Alaikum Dura-Pro Team,',
      'I calculated an estimate on your website:',
      `• Mode: ${modeLabel}`,
      `• Property: ${PROPERTY_LABELS[propertyType]}`,
      `• Area: ${displayEstimate.areaSqFt.toLocaleString('en-US')} sq. ft.`,
      `• System: ${FINISH_TIERS[finishTier].label}`,
      `• Condition: ${CONDITION_MULTIPLIERS[wallCondition].label}`,
      `• Range: ${label}`,
    ].join('\n');
    setConciergeContext(msg, 'WhatsApp Estimate');
  }, [
    hasInteracted,
    executionMode,
    propertyType,
    finishTier,
    wallCondition,
    displayEstimate.areaSqFt,
    displayEstimate.lowPkr,
    displayEstimate.highPkr,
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
      setFormError('Please enter your name.');
      return;
    }
    if (!validatePakistaniPhone(clientPhone)) {
      setFormError('Enter a valid Pakistani mobile number (e.g. +92 333 2166297).');
      return;
    }
    setFormError(null);
    setLockedRef(`DP-EST-${String(Date.now()).slice(-6)}`);
  };

  return (
    <section
      id="estimator"
      className="flex min-h-[calc(100svh-4rem)] w-full scroll-mt-16 flex-col justify-center border-b border-stone bg-travertine px-6 py-12 sm:min-h-[calc(100svh-5rem)] sm:scroll-mt-20 sm:px-10 lg:px-14"
    >
      <div className="w-full">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-slate-navy sm:text-sm">
              30-Second Quote Calculator
            </p>
            <h2 className="mt-2 font-sans text-[clamp(2.25rem,4.6vw,4.25rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-espresso text-balance">
              Instant PKR Quote.
            </h2>
          </div>

          {/* With Labor vs Material Only Mode Toggle */}
          <div
            role="tablist"
            aria-label="Quote execution mode"
            className="flex max-w-full flex-wrap border border-stone bg-alabaster"
          >
            <button
              type="button"
              role="tab"
              aria-selected={executionMode === 'with-labor'}
              onClick={() => {
                setHasInteracted(true);
                setExecutionMode('with-labor');
              }}
              className={`px-4 py-2.5 text-xs font-bold whitespace-nowrap transition-colors sm:text-sm ${
                executionMode === 'with-labor'
                  ? 'bg-umber text-offwhite'
                  : 'text-taupe hover:bg-travertine hover:text-espresso'
              }`}
            >
              With Labor (Homeowners &amp; Turnkey)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={executionMode === 'material-only'}
              onClick={() => {
                setHasInteracted(true);
                setExecutionMode('material-only');
              }}
              className={`px-4 py-2.5 text-xs font-bold whitespace-nowrap transition-colors sm:text-sm ${
                executionMode === 'material-only'
                  ? 'bg-terracotta text-white'
                  : 'text-taupe hover:bg-travertine hover:text-espresso'
              }`}
            >
              Material Only (Builders · No Labor)
            </button>
          </div>
        </div>

        <div className="mt-8 grid w-full grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left Selector Panel */}
          <div className="flex flex-col justify-between space-y-6 border border-stone bg-alabaster p-6 sm:p-8 lg:col-span-7">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.08em] text-taupe">
                  01. Property
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2.5">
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
                        className={`h-11 border px-3 text-xs font-bold whitespace-nowrap transition-colors ${
                          active
                            ? 'border-umber bg-umber text-offwhite'
                            : 'border-stone bg-travertine/50 text-espresso hover:border-slate-navy/60'
                        }`}
                      >
                        {PROPERTY_LABELS[key]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-taupe">
                    02. Plot Size
                  </p>
                  <div
                    className="inline-flex border border-stone bg-travertine/50"
                    role="group"
                    aria-label="Plot unit toggle"
                  >
                    <button
                      type="button"
                      aria-pressed={plotUnit === 'sq-yds'}
                      onClick={() => setPlotUnit('sq-yds')}
                      className={`h-7 px-3 text-[11px] font-bold whitespace-nowrap transition-colors ${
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
                      className={`h-7 px-3 text-[11px] font-bold whitespace-nowrap transition-colors ${
                        plotUnit === 'marla'
                          ? 'bg-umber text-offwhite'
                          : 'text-taupe hover:text-espresso'
                      }`}
                    >
                      Marla
                    </button>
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
                          className={`h-10 border px-3.5 font-mono text-xs font-semibold tabular-nums whitespace-nowrap transition-colors ${
                            active
                              ? 'border-slate-navy bg-slate-navy text-offwhite'
                              : 'border-stone bg-travertine/50 text-espresso hover:border-slate-navy/60'
                          }`}
                        >
                          {sqYds}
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
                          className={`h-10 border px-3.5 font-mono text-xs font-semibold tabular-nums whitespace-nowrap transition-colors ${
                            active
                              ? 'border-slate-navy bg-slate-navy text-offwhite'
                              : 'border-stone bg-travertine/50 text-espresso hover:border-slate-navy/60'
                          }`}
                        >
                          {preset.label}
                        </button>
                      );
                    })}
                  </div>
                )}

                <div className="mt-4 flex items-center gap-3">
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
                    className="h-2 flex-1 cursor-pointer appearance-none bg-stone accent-umber"
                  />
                  <span className="font-mono text-sm font-semibold text-espresso tabular-nums whitespace-nowrap shrink-0">
                    {areaSqFt.toLocaleString('en-US')} sq. ft.
                  </span>
                </div>
              </div>
            </div>

            <div className="border-t border-stone pt-6">
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-taupe">
                03. Paint or Texture System
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {FINISH_KEYS.map((key) => {
                  const tier = FINISH_TIERS[key];
                  const active = finishTier === key;
                  const lowRate =
                    executionMode === 'with-labor'
                      ? tier.baseLow
                      : Math.round(tier.baseLow * MATERIAL_ONLY_RATIO);
                  const highRate =
                    executionMode === 'with-labor'
                      ? tier.baseHigh
                      : Math.round(tier.baseHigh * MATERIAL_ONLY_RATIO);
                  return (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleSelectFinish(key)}
                      className={`flex flex-col border px-4 py-3 text-left transition-colors ${
                        active
                          ? 'border-umber bg-umber text-offwhite'
                          : 'border-stone bg-travertine/50 text-espresso hover:border-slate-navy/60'
                      }`}
                    >
                      <span className="text-sm font-bold whitespace-nowrap truncate">
                        {SHORT_FINISH_LABELS[key]}
                      </span>
                      <span
                        className={`mt-1 font-mono text-xs tabular-nums ${
                          active ? 'text-champagne' : 'text-taupe'
                        }`}
                      >
                        PKR {lowRate}–{highRate}/sf
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-stone pt-6">
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-taupe">
                04. Surface Condition
              </p>
              <div className="mt-3 grid grid-cols-3 gap-2.5">
                {CONDITION_KEYS.map((key) => {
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
                      className={`h-11 border px-3 text-xs font-bold whitespace-nowrap transition-colors sm:text-sm ${
                        active
                          ? 'border-umber bg-umber text-offwhite'
                          : 'border-stone bg-travertine/50 text-espresso hover:border-slate-navy/60'
                      }`}
                    >
                      {SHORT_CONDITION_LABELS[key]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right High-Impact Dark Royal Navy Quote Card */}
          <div
            data-testid="estimator-summary-card"
            className="flex flex-col justify-between border border-slate-navy/40 bg-umber p-7 text-offwhite sm:p-9 lg:col-span-5"
          >
            <div>
              <p className="text-xs font-bold tracking-[0.14em] text-champagne sm:text-sm">
                {executionMode === 'with-labor'
                  ? 'Turnkey Estimate · Material + Labor'
                  : 'Builder Trade Estimate · Material Only (No Labor)'}
              </p>

              <div className="mt-5 border-b border-offwhite/15 pb-7">
                <p
                  data-testid="estimator-pkr-range"
                  className="font-sans text-[clamp(1.85rem,3vw,2.95rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-offwhite tabular-nums"
                >
                  {formatPkr(displayEstimate.lowPkr)} – {formatPkr(displayEstimate.highPkr)}
                </p>
                <p className="mt-3 font-mono text-sm font-medium text-offwhite/80 tabular-nums">
                  PKR {displayEstimate.rateLowPerSqFt}–{displayEstimate.rateHighPerSqFt} / sq. ft.{' '}
                  {executionMode === 'with-labor'
                    ? `· ${displayEstimate.estimatedDaysMin}–${displayEstimate.estimatedDaysMax} days`
                    : '· Factory-Direct Dispatch'}
                </p>
              </div>

              <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-offwhite/65">Coverage Area</dt>
                  <dd className="mt-1 font-mono text-lg font-semibold text-offwhite tabular-nums">
                    {displayEstimate.areaSqFt.toLocaleString('en-US')} sq. ft.
                  </dd>
                </div>
                <div>
                  <dt className="text-offwhite/65">
                    {executionMode === 'with-labor' ? 'Site Moisture Test' : 'Sample Batch'}
                  </dt>
                  <dd className="mt-1 font-mono text-lg font-semibold text-champagne">
                    PKR 0 (Free)
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 space-y-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="estimator-whatsapp-cta"
                className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-terracotta px-6 text-base font-bold text-white whitespace-nowrap transition-colors duration-200 hover:bg-[#DC610D]"
              >
                <span>
                  {executionMode === 'with-labor'
                    ? 'Send Turnkey Quote on WhatsApp'
                    : 'Order Material Supply on WhatsApp'}
                </span>
                <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => {
                  setShowLockForm((prev) => !prev);
                  setFormError(null);
                }}
                className="inline-flex h-12 w-full items-center justify-center rounded-full border-2 border-offwhite/35 px-5 text-sm font-bold text-offwhite whitespace-nowrap transition-colors hover:bg-offwhite/10"
              >
                {showLockForm ? 'Hide Callback Form' : 'Lock Rate & Request Callback'}
              </button>

              {showLockForm && (
                <div className="mt-4 border-t border-offwhite/15 pt-4">
                  {lockedRef ? (
                    <div
                      role="status"
                      data-testid="estimate-locked-confirmation"
                      className="border border-champagne/40 bg-offwhite/5 p-4 text-sm text-offwhite"
                    >
                      <div className="flex items-center gap-2 text-champagne font-mono font-semibold">
                        <Check className="h-4 w-4 shrink-0" />
                        <span>{lockedRef}</span>
                      </div>
                      <p className="mt-1.5 text-offwhite/90">
                        Locked for {clientName} ({clientArea}). Calling {clientPhone} shortly.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleLockEstimate} noValidate className="space-y-3">
                      {formError && (
                        <p role="alert" className="text-xs font-semibold text-champagne">
                          {formError}
                        </p>
                      )}
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        <div>
                          <label htmlFor="est-name" className="sr-only">
                            Your Name
                          </label>
                          <input
                            id="est-name"
                            type="text"
                            value={clientName}
                            onChange={(e) => setClientName(e.target.value)}
                            placeholder="Your Name *"
                            className="h-11 w-full border border-offwhite/30 bg-umber px-3.5 text-sm text-offwhite placeholder:text-offwhite/55"
                          />
                        </div>
                        <div>
                          <label htmlFor="est-phone" className="sr-only">
                            Mobile / WhatsApp
                          </label>
                          <input
                            id="est-phone"
                            type="tel"
                            value={clientPhone}
                            onChange={(e) => setClientPhone(e.target.value)}
                            placeholder="+92 300 0000000 *"
                            className="h-11 w-full border border-offwhite/30 bg-umber px-3.5 text-sm text-offwhite placeholder:text-offwhite/55"
                          />
                        </div>
                      </div>
                      <div className="flex gap-2.5">
                        <label htmlFor="est-area" className="sr-only">
                          Karachi Area
                        </label>
                        <select
                          id="est-area"
                          value={clientArea}
                          onChange={(e) => setClientArea(e.target.value)}
                          className="h-11 flex-1 border border-offwhite/30 bg-umber px-3 text-xs font-medium text-offwhite"
                        >
                          {BRAND.serviceAreas.map((areaName) => (
                            <option key={areaName} value={areaName}>
                              {areaName}
                            </option>
                          ))}
                        </select>
                        <button
                          type="submit"
                          className="h-11 rounded-full bg-offwhite px-6 text-xs font-bold text-umber whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
                        >
                          Lock Rate
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
