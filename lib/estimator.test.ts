import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FINISH_TIERS,
  calculateProjectEstimate,
  convertPlotSqYdsToPaintableSqFt,
  convertMarlaToPaintableSqFt,
  buildEstimateWhatsAppUrl,
  validatePakistaniPhone,
  validateEmail,
  formatPkr,
} from './estimator';

test('estimator supports all 7 official Dura-Pro coating systems', () => {
  assert.equal(Object.keys(FINISH_TIERS).length, 7);
  assert.equal(FINISH_TIERS['interior-architectural-painting'].baseLow, 55);
  assert.equal(FINISH_TIERS['interior-architectural-painting'].baseHigh, 140);
  assert.equal(FINISH_TIERS['rockwall-architectural-textures'].baseHigh, 480);
  assert.equal(FINISH_TIERS['epoxy-floor-coatings'].baseLow, 180);
  assert.equal(FINISH_TIERS['wood-polish-deco-refinishing'].baseLow, 150);
});

test('Sq. Yds. and Marla converters scale interior, exterior, roof, and wood accurately', () => {
  const interior500 = convertPlotSqYdsToPaintableSqFt(500, 'interior-architectural-painting');
  const exterior500 = convertPlotSqYdsToPaintableSqFt(500, 'exterior-coastal-facade');
  const roof500 = convertPlotSqYdsToPaintableSqFt(500, 'roof-waterproofing-heatproofing');
  const marla10Interior = convertMarlaToPaintableSqFt(10, 'interior-architectural-painting');

  assert.equal(interior500, 14400);
  assert.equal(exterior500, 6550);
  assert.equal(roof500, 3050);
  assert.equal(marla10Interior, 8700);
  assert.ok(interior500 > exterior500 && exterior500 > roof500);
});

test('calculateProjectEstimate respects finish tiers, dampness multipliers, and clamping', () => {
  const baseline = calculateProjectEstimate({
    propertyType: 'villa',
    areaSqFt: 5000,
    finishTier: 'interior-architectural-painting',
    wallCondition: 'good-existing',
  });

  const dampArtisan = calculateProjectEstimate({
    propertyType: 'villa',
    areaSqFt: 5000,
    finishTier: 'rockwall-architectural-textures',
    wallCondition: 'dampness-repair',
  });

  assert.equal(baseline.rateLowPerSqFt, 55);
  assert.equal(baseline.rateHighPerSqFt, 140);
  assert.equal(baseline.lowPkr, 275000);
  assert.equal(baseline.highPkr, 700000);
  assert.ok(dampArtisan.highPkr > baseline.highPkr);
  assert.ok(dampArtisan.estimatedDaysMax > dampArtisan.estimatedDaysMin);

  const clamped = calculateProjectEstimate({
    propertyType: 'apartment',
    areaSqFt: 10,
    finishTier: 'epoxy-floor-coatings',
    wallCondition: 'fresh-plaster',
  });
  assert.equal(clamped.areaSqFt, 200);
});

test('buildEstimateWhatsAppUrl includes official Dura-Pro phone and formatted PKR range', () => {
  const input = {
    propertyType: 'villa' as const,
    areaSqFt: 2000,
    finishTier: 'exterior-coastal-facade' as const,
    wallCondition: 'good-existing' as const,
  };
  const output = calculateProjectEstimate(input);
  const url = buildEstimateWhatsAppUrl(input, output);

  assert.ok(url.startsWith('https://wa.me/923332166297?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes(formatPkr(output.lowPkr)));
  assert.ok(decoded.includes(formatPkr(output.highPkr)));
  assert.ok(decoded.includes('Exterior & Coastal Facade Protection'));
});

test('phone and email validators accept valid inputs and reject invalid ones', () => {
  assert.equal(validatePakistaniPhone('+92 333 2166297'), true);
  assert.equal(validatePakistaniPhone('03001234567'), true);
  assert.equal(validatePakistaniPhone('12345'), false);

  assert.equal(validateEmail('duraprocolors@gmail.com'), true);
  assert.equal(validateEmail('invalid-email'), false);
});
