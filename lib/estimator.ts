import { buildWhatsAppUrl } from './brand';

export type PropertyType = 'villa' | 'apartment' | 'commercial' | 'high-rise';

export type FinishTier =
  | 'interior-architectural-painting'
  | 'exterior-coastal-facade'
  | 'rockwall-architectural-textures'
  | 'builder-turnkey-highrise'
  | 'roof-waterproofing-heatproofing'
  | 'epoxy-floor-coatings'
  | 'wood-polish-deco-refinishing';

export type WallCondition = 'fresh-plaster' | 'good-existing' | 'dampness-repair';

export type PlotPresetSqYds = 120 | 250 | 500 | 1000 | 2000;
export type PlotPresetMarla = 5 | 10 | 20 | 40;

export interface EstimatorInput {
  propertyType: PropertyType;
  areaSqFt: number;
  finishTier: FinishTier;
  wallCondition: WallCondition;
}

export interface EstimatorOutput {
  areaSqFt: number;
  lowPkr: number;
  highPkr: number;
  rateLowPerSqFt: number;
  rateHighPerSqFt: number;
  estimatedDaysMin: number;
  estimatedDaysMax: number;
  recommendedSystem: string;
  prepSummary: string;
}

export const PROPERTY_LABELS: Record<PropertyType, string> = {
  villa: 'Bungalow / Villa',
  apartment: 'Apartment / Penthouse',
  commercial: 'Commercial / Office',
  'high-rise': 'High-Rise / Developer',
};

export const FINISH_TIERS: Record<
  FinishTier,
  {
    label: string;
    shortLabel: string;
    baseLow: number;
    baseHigh: number;
    system: string;
    dailyProductivitySqFt: number;
  }
> = {
  'interior-architectural-painting': {
    label: 'Interior Architectural Painting',
    shortLabel: 'Interior Painting',
    baseLow: 55,
    baseHigh: 140,
    system:
      'Moisture audit + dustless skim putty + alkali-resistant primer + 2–3 coats velvet matte / low-VOC eggshell',
    dailyProductivitySqFt: 520,
  },
  'exterior-coastal-facade': {
    label: 'Exterior & Coastal Facade Protection',
    shortLabel: 'Coastal Facade',
    baseLow: 65,
    baseHigh: 160,
    system:
      'High-pressure salt-wash + elastomeric crack bridging + penetrating sealer + UV-stable weather shield topcoats',
    dailyProductivitySqFt: 500,
  },
  'rockwall-architectural-textures': {
    label: 'Rockwall, Limewash & Microcement',
    shortLabel: 'Rockwall & Limewash',
    baseLow: 90,
    baseHigh: 480,
    system:
      'Daylight sample board + quartz grip base coat + hand-troweled natural stone Rockwall / limewash + hydrophobic seal',
    dailyProductivitySqFt: 300,
  },
  'builder-turnkey-highrise': {
    label: 'High-Rise & Developer Turnkey',
    shortLabel: 'Developer Turnkey',
    baseLow: 50,
    baseHigh: 150,
    system:
      'Technical BOQ specification + multi-floor swing-stage & interior turnkey execution + daily QA logs & snag clearance',
    dailyProductivitySqFt: 800,
  },
  'roof-waterproofing-heatproofing': {
    label: 'Roof Waterproofing & Heat Proofing',
    shortLabel: 'Roof Waterproofing',
    baseLow: 85,
    baseHigh: 190,
    system:
      'Thermal/moisture scan + parapet fillet sealing + fiber-mesh elastomeric membrane + solar-reflective cool-roof topcoat',
    dailyProductivitySqFt: 600,
  },
  'epoxy-floor-coatings': {
    label: 'Industrial & Architectural Epoxy Flooring',
    shortLabel: 'Epoxy Flooring',
    baseLow: 180,
    baseHigh: 450,
    system:
      'Planetary diamond grinding + moisture-barrier epoxy primer + self-leveling resin body coat + UV/anti-slip PU seal',
    dailyProductivitySqFt: 420,
  },
  'wood-polish-deco-refinishing': {
    label: 'Fine Wood Polish, PU Lacquer & Deco',
    shortLabel: 'Wood Polish & Deco',
    baseLow: 150,
    baseHigh: 380,
    system:
      'Stripping & progressive grain prep + wood-rot consolidation + 2K PU sealer coats + dust-free spray matte/gloss topcoat',
    dailyProductivitySqFt: 240,
  },
};

export const CONDITION_MULTIPLIERS: Record<
  WallCondition,
  {
    label: string;
    multiplier: number;
    prepSummary: string;
  }
> = {
  'good-existing': {
    label: 'Good Existing Surface',
    multiplier: 1.0,
    prepSummary: 'Light dustless sanding, hairline spot filling, and uniform primer lock.',
  },
  'fresh-plaster': {
    label: 'Fresh Bare Plaster / Concrete',
    multiplier: 1.15,
    prepSummary: 'Full two-coat polymer skim putty, moisture check, and deep alkali-resistant priming.',
  },
  'dampness-repair': {
    label: 'Dampness / Seepage Repair',
    multiplier: 1.32,
    prepSummary:
      'Efflorescence stripping, damp-barrier chemical treatment, waterproofing coat, and full putty restoration.',
  },
};

export const PROPERTY_MULTIPLIERS: Record<PropertyType, number> = {
  villa: 1.0,
  apartment: 0.96,
  commercial: 1.04,
  'high-rise': 0.92,
};

function scaleFootprintToSurfaceArea(footprintSqFt: number, finishTier: FinishTier): number {
  if (finishTier === 'roof-waterproofing-heatproofing') {
    return Math.round((footprintSqFt * 0.68) / 50) * 50;
  }
  if (finishTier === 'epoxy-floor-coatings') {
    return Math.round((footprintSqFt * 0.72) / 50) * 50;
  }
  if (finishTier === 'wood-polish-deco-refinishing') {
    return Math.max(250, Math.round((footprintSqFt * 0.28) / 50) * 50);
  }
  if (
    finishTier === 'exterior-coastal-facade' ||
    finishTier === 'rockwall-architectural-textures'
  ) {
    return Math.round((footprintSqFt * 1.45) / 50) * 50;
  }
  // Multi-floor interior walls & ceilings paintable surface area (~3.2x plot footprint)
  return Math.round((footprintSqFt * 3.2) / 50) * 50;
}

/**
 * Converts a standard Karachi plot size (in square yards) into approximate
 * paintable/treatable surface area (sq. ft.) based on the selected coating system.
 */
export function convertPlotSqYdsToPaintableSqFt(
  sqYds: PlotPresetSqYds,
  finishTier: FinishTier
): number {
  return scaleFootprintToSurfaceArea(sqYds * 9, finishTier);
}

/**
 * Converts a Pakistani Marla plot size (1 Marla = 272.25 sq. ft.) into
 * approximate paintable/treatable surface area (sq. ft.).
 */
export function convertMarlaToPaintableSqFt(
  marla: PlotPresetMarla,
  finishTier: FinishTier
): number {
  return scaleFootprintToSurfaceArea(marla * 272.25, finishTier);
}

export function calculateProjectEstimate(input: EstimatorInput): EstimatorOutput {
  const safeArea = Math.max(200, Math.min(50000, Math.round(input.areaSqFt)));
  const tier = FINISH_TIERS[input.finishTier];
  const condition = CONDITION_MULTIPLIERS[input.wallCondition];
  const propertyFactor = PROPERTY_MULTIPLIERS[input.propertyType];

  const rateLowPerSqFt = Math.round(tier.baseLow * condition.multiplier * propertyFactor);
  const rateHighPerSqFt = Math.round(tier.baseHigh * condition.multiplier * propertyFactor);

  // Round totals to nearest PKR 1,000 for transparent executive presentation
  const lowPkr = Math.round((safeArea * rateLowPerSqFt) / 1000) * 1000;
  const highPkr = Math.round((safeArea * rateHighPerSqFt) / 1000) * 1000;

  const baseDays = Math.max(
    2,
    Math.ceil((safeArea / tier.dailyProductivitySqFt) * condition.multiplier)
  );
  const estimatedDaysMin = baseDays;
  const estimatedDaysMax = Math.max(baseDays + 2, Math.ceil(baseDays * 1.35));

  return {
    areaSqFt: safeArea,
    lowPkr,
    highPkr,
    rateLowPerSqFt,
    rateHighPerSqFt,
    estimatedDaysMin,
    estimatedDaysMax,
    recommendedSystem: tier.system,
    prepSummary: condition.prepSummary,
  };
}

export function formatPkr(amount: number): string {
  return `PKR ${amount.toLocaleString('en-US')}`;
}

export function buildEstimateWhatsAppUrl(
  input: EstimatorInput,
  output: EstimatorOutput
): string {
  const message = [
    'Assalam-o-Alaikum Dura-Pro Team,',
    'I would like to book a complimentary site inspection based on this estimate:',
    `• Property: ${PROPERTY_LABELS[input.propertyType]}`,
    `• Surface Area: ${output.areaSqFt.toLocaleString('en-US')} sq. ft.`,
    `• System: ${FINISH_TIERS[input.finishTier].label}`,
    `• Surface Condition: ${CONDITION_MULTIPLIERS[input.wallCondition].label}`,
    `• Estimated Range: ${formatPkr(output.lowPkr)} – ${formatPkr(output.highPkr)}`,
    'Please confirm available inspection slots.',
  ].join('\n');

  return buildWhatsAppUrl(message);
}

export function validatePakistaniPhone(phone: string): boolean {
  const digits = phone.replace(/[^\d]/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}
