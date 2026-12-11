'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { BRAND } from '@/lib/brand';
import {
  FinishTier,
  PlotPresetSqYds,
  FINISH_TIERS,
  convertPlotSqYdsToPaintableSqFt,
  calculateProjectEstimate,
  formatPkr,
  buildEstimateWhatsAppUrl,
  validatePakistaniPhone,
} from '@/lib/estimator';
import { useConcierge } from './ConciergeProvider';

const PLOT_PRESETS: PlotPresetSqYds[] = [120, 250, 500, 1000];

const CORE_FINISHES: { id: FinishTier; label: string }[] = [
  { id: 'rockwall-architectural-textures', label: 'Rockwall Texture' },
  { id: 'interior-architectural-painting', label: 'Interior Paint' },
  { id: 'exterior-coastal-facade', label: 'Coastal Exterior' },
  { id: 'roof-waterproofing-heatproofing', label: 'Waterproofing' },
];

const MATERIAL_ONLY_RATIO = 0.56;

export function SmartEstimator() {
  const { setConciergeContext } = useConcierge();

  const [executionMode, setExecutionMode] = useState<'with-labor' | 'material-only'>('with-labor');
  const [finishTier, setFinishTier] = useState<FinishTier>('rockwall-architectural-textures');
  const [activeSqYds, setActiveSqYds] = useState<PlotPresetSqYds | null>(500);
  const [areaSqFt, setAreaSqFt] = useState<number>(() =>
    convertPlotSqYdsToPaintableSqFt(500, 'rockwall-architectural-textures')
  );
  const [hasDampness, setHasDampness] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const [showCallback, setShowCallback] = useState(false);
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [lockedRef, setLockedRef] = useState<string | null>(null);

  const wallCondition = hasDampness ? 'dampness-repair' : 'good-existing';

  const baseEstimate = useMemo(
    () =>
      calculateProjectEstimate({
        propertyType: 'villa',
        areaSqFt,
        finishTier,
        wallCondition,
      }),
    [areaSqFt, finishTier, wallCondition]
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
        { propertyType: 'villa', areaSqFt, finishTier, wallCondition },
        displayEstimate
      );
    }
    const modeMsg = [
      'Assalam-o-Alaikum Dura-Pro Corporate Desk,',
      'I calculated a Material-Only (No Labor) estimate:',
      `• Finish: ${FINISH_TIERS[finishTier].label}`,
      `• Area: ${displayEstimate.areaSqFt.toLocaleString('en-US')} sq. ft.`,
      `• Estimated Range: ${formatPkr(displayEstimate.lowPkr)} – ${formatPkr(displayEstimate.highPkr)}`,
      'Please share bulk supply rates.',
    ].join('\n');
    return `https://wa.me/${BRAND.corporatePhoneDigits}?text=${encodeURIComponent(modeMsg)}`;
  }, [executionMode, areaSqFt, finishTier, wallCondition, displayEstimate]);

  useEffect(() => {
    if (!hasInteracted) return;
    const rangeText = `${formatPkr(displayEstimate.lowPkr)}–${formatPkr(displayEstimate.highPkr)}`;
    const modeLabel = executionMode === 'with-labor' ? 'With Labor' : 'Material Only (No Labor)';
    const msg = [
      'Assalam-o-Alaikum Dura-Pro Team,',
      'I calculated an instant quote on your website:',
      `• Mode: ${modeLabel}`,
      `• Finish: ${FINISH_TIERS[finishTier].label}`,
      `• Area: ${displayEstimate.areaSqFt.toLocaleString('en-US')} sq. ft.`,
      `• Estimate: ${rangeText}`,
    ].join('\n');
    setConciergeContext(msg, 'WhatsApp Estimate');
  }, [
    hasInteracted,
    executionMode,
    finishTier,
    displayEstimate.areaSqFt,
    displayEstimate.lowPkr,
    displayEstimate.highPkr,
    setConciergeContext,
  ]);

  const handleSelectPlot = (sqYds: PlotPresetSqYds) => {
    setHasInteracted(true);
    setActiveSqYds(sqYds);
    setAreaSqFt(convertPlotSqYdsToPaintableSqFt(sqYds, finishTier));
  };

  const handleSelectFinish = (nextFinish: FinishTier) => {
    setHasInteracted(true);
    setFinishTier(nextFinish);
    if (activeSqYds !== null) {
      setAreaSqFt(convertPlotSqYdsToPaintableSqFt(activeSqYds, nextFinish));
    }
  };

  const handleManualArea = (nextArea: number) => {
    setHasInteracted(true);
    setActiveSqYds(null);
    setAreaSqFt(nextArea);
  };

  const handleLockEstimate = (e: React.FormEvent) => {
    e.preventDefault();
    if (clientName.trim().length < 2) {
      setFormError('Please enter your name.');
      return;
    }
    if (!validatePakistaniPhone(clientPhone)) {
      setFormError('Enter a valid Pakistani mobile number.');
      return;
    }
    setFormError(null);
    setLockedRef(`DP-EST-${String(Date.now()).slice(-6)}`);
  };

  return (
    <section
      id="estimator"
      className="flex min-h-[calc(100svh-4rem)] w-full snap-start flex-col justify-center border-b border-stone bg-travertine px-4 py-6 sm:min-h-[calc(100svh-5rem)] sm:px-10 sm:py-10 lg:px-14"
    >
      <div className="w-full">
        {/* Clean Focused Header */}
        <div className="max-w-2xl">
          <p className="text-[11px] font-bold tracking-[0.14em] text-slate-navy uppercase sm:text-sm">
            Instant Estimate
          </p>
          <h2 className="mt-1 font-sans text-[clamp(1.7rem,4.4vw,4rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-espresso text-balance sm:mt-2">
            Get Your Price in 3 Clicks.
          </h2>
        </div>

        <div className="mt-4 grid w-full grid-cols-1 items-stretch gap-4 sm:mt-8 sm:gap-8 lg:grid-cols-12">
          {/* Left: Calm 3-Step Selector */}
          <div className="flex flex-col justify-between space-y-4 border border-stone bg-alabaster p-4 sm:space-y-7 sm:p-8 lg:col-span-7">
            {/* Step 1: With Labor vs Material Only */}
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-taupe sm:text-xs">
                1. Choose Service
              </p>
              <div
                role="tablist"
                aria-label="Service delivery mode"
                className="mt-2 grid grid-cols-2 gap-2.5 sm:mt-3 sm:gap-3"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={executionMode === 'with-labor'}
                  onClick={() => {
                    setHasInteracted(true);
                    setExecutionMode('with-labor');
                  }}
                  className={`h-10 border px-3 text-xs font-bold whitespace-nowrap transition-colors sm:h-12 sm:px-4 sm:text-sm ${
                    executionMode === 'with-labor'
                      ? 'border-umber bg-umber text-offwhite'
                      : 'border-stone bg-travertine/40 text-espresso hover:border-umber/50'
                  }`}
                >
                  With Labor
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={executionMode === 'material-only'}
                  onClick={() => {
                    setHasInteracted(true);
                    setExecutionMode('material-only');
                  }}
                  className={`h-10 border px-3 text-xs font-bold whitespace-nowrap transition-colors sm:h-12 sm:px-4 sm:text-sm ${
                    executionMode === 'material-only'
                      ? 'border-umber bg-umber text-offwhite'
                      : 'border-stone bg-travertine/40 text-espresso hover:border-umber/50'
                  }`}
                >
                  Material Only
                </button>
              </div>
            </div>

            {/* Step 2: Core Finish */}
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-taupe sm:text-xs">
                2. Pick Finish
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2.5 sm:mt-3 sm:gap-3">
                {CORE_FINISHES.map((item) => {
                  const active = finishTier === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleSelectFinish(item.id)}
                      className={`h-10 border px-3 text-left text-xs font-bold whitespace-nowrap transition-colors sm:h-12 sm:px-4 sm:text-sm ${
                        active
                          ? 'border-umber bg-umber text-offwhite'
                          : 'border-stone bg-travertine/40 text-espresso hover:border-umber/50'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Plot Size + Simple Slider */}
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-taupe sm:text-xs">
                  3. Property Size
                </p>
                <span className="font-mono text-xs font-bold text-espresso tabular-nums sm:text-sm">
                  {areaSqFt.toLocaleString('en-US')} sq. ft.
                </span>
              </div>

              <div className="mt-2 grid grid-cols-4 gap-2 sm:mt-3 sm:gap-2.5">
                {PLOT_PRESETS.map((sqYds) => {
                  const active = activeSqYds === sqYds;
                  return (
                    <button
                      key={sqYds}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleSelectPlot(sqYds)}
                      className={`h-9 border px-1.5 font-mono text-xs font-bold tabular-nums whitespace-nowrap transition-colors sm:h-11 sm:px-2 sm:text-sm ${
                        active
                          ? 'border-umber bg-umber text-offwhite'
                          : 'border-stone bg-travertine/40 text-espresso hover:border-umber/50'
                      }`}
                    >
                      {sqYds} Yd
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 sm:mt-5">
                <label htmlFor="area-sqft-slider" className="sr-only">
                  Adjust wall area in square feet
                </label>
                <input
                  id="area-sqft-slider"
                  type="range"
                  min={400}
                  max={25000}
                  step={100}
                  value={Math.min(25000, areaSqFt)}
                  onChange={(e) => handleManualArea(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none bg-stone accent-umber"
                />
              </div>

              <label className="mt-2.5 inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-taupe hover:text-espresso sm:mt-4 sm:gap-2.5 sm:text-sm">
                <input
                  type="checkbox"
                  checked={hasDampness}
                  onChange={(e) => {
                    setHasInteracted(true);
                    setHasDampness(e.target.checked);
                  }}
                  className="h-4 w-4 accent-umber"
                />
                <span>Include dampness / seepage treatment</span>
              </label>
            </div>
          </div>

          {/* Right: Clean Single-Focus Quote Card */}
          <div
            data-testid="estimator-summary-card"
            className="flex flex-col justify-between border border-slate-navy/40 bg-umber p-5 text-offwhite sm:p-9 lg:col-span-5"
          >
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-champagne sm:text-xs">
                {executionMode === 'with-labor'
                  ? 'With Labor · Estimated Total'
                  : 'Material Only · Builder Trade Estimate'}
              </p>

              <p
                data-testid="estimator-pkr-range"
                className="mt-2.5 font-sans text-[clamp(1.6rem,3vw,3rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-offwhite tabular-nums sm:mt-5"
              >
                {formatPkr(displayEstimate.lowPkr)} – {formatPkr(displayEstimate.highPkr)}
              </p>

              <p className="mt-2 font-mono text-xs font-medium text-offwhite/80 tabular-nums sm:mt-4 sm:text-sm">
                PKR {displayEstimate.rateLowPerSqFt}–{displayEstimate.rateHighPerSqFt} / sq. ft. ·{' '}
                {executionMode === 'with-labor'
                  ? `${displayEstimate.estimatedDaysMin}–${displayEstimate.estimatedDaysMax} days`
                  : 'Direct Site Delivery'}
              </p>

              <p className="mt-3 hidden border-t border-offwhite/15 pt-4 text-sm font-medium text-offwhite/80 sm:mt-6 sm:block sm:pt-5">
                Free site visit &amp; exact written quote included — no obligation.
              </p>
            </div>

            <div className="mt-4 space-y-2.5 sm:mt-8 sm:space-y-4">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="estimator-whatsapp-cta"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-terracotta px-5 text-sm font-bold text-white whitespace-nowrap transition-colors duration-200 hover:bg-[#DC610D] sm:h-14 sm:px-6 sm:text-base"
              >
                <span>Send Quote on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
              </a>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => {
                    setShowCallback((prev) => !prev);
                    setFormError(null);
                  }}
                  className="text-xs font-semibold text-offwhite/80 underline underline-offset-4 transition-colors hover:text-champagne sm:text-sm"
                >
                  {showCallback ? 'Close callback form' : 'Or request a free callback'}
                </button>
              </div>

              {showCallback && (
                <div className="border-t border-offwhite/15 pt-4">
                  {lockedRef ? (
                    <div
                      role="status"
                      data-testid="estimate-locked-confirmation"
                      className="border border-champagne/40 bg-offwhite/5 p-4 text-sm text-offwhite"
                    >
                      <div className="flex items-center gap-2 font-mono font-semibold text-champagne">
                        <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{lockedRef}</span>
                      </div>
                      <p className="mt-1.5 text-offwhite/90">
                        Thanks, {clientName}. Calling {clientPhone} shortly.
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
                        <input
                          id="est-name"
                          type="text"
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder="Your Name *"
                          aria-label="Your Name"
                          className="h-11 w-full border border-offwhite/30 bg-umber px-3.5 text-sm text-offwhite placeholder:text-offwhite/55"
                        />
                        <input
                          id="est-phone"
                          type="tel"
                          value={clientPhone}
                          onChange={(e) => setClientPhone(e.target.value)}
                          placeholder="+92 300 0000000 *"
                          aria-label="Mobile or WhatsApp number"
                          className="h-11 w-full border border-offwhite/30 bg-umber px-3.5 text-sm text-offwhite placeholder:text-offwhite/55"
                        />
                      </div>
                      <button
                        type="submit"
                        className="h-11 w-full rounded-full bg-offwhite px-6 text-xs font-bold text-umber transition-opacity hover:opacity-90"
                      >
                        Request Free Callback
                      </button>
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
