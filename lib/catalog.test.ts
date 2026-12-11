import test from 'node:test';
import assert from 'node:assert/strict';
import { BRAND } from './brand';
import {
  SERVICES,
  LANDMARK_PROJECTS,
  SHADE_COLLECTIONS,
  SHADE_COLLECTION_META,
  VILLA_TESTIMONIALS,
  ARCHITECTURAL_PARTNERS,
  getServiceBySlug,
  filterProjectsByGroup,
  filterTestimonialsByArea,
  filterPartnersByDiscipline,
  getAverageTestimonialRating,
} from './catalog';

test('brand includes all 11 official Karachi service areas', () => {
  assert.equal(BRAND.serviceAreas.length, 11);
  assert.ok(BRAND.serviceAreas.includes('Gulistan-e-Johar'));
  assert.ok(BRAND.serviceAreas.includes('Scheme 33'));
  assert.ok(BRAND.serviceAreas.includes('North Nazimabad'));
});

test('catalog contains all 7 official Dura-Pro services and valid slug lookup', () => {
  assert.equal(SERVICES.length, 7);
  const coastal = getServiceBySlug('exterior-coastal-facade');
  assert.ok(coastal);
  assert.equal(coastal.title, 'Exterior & Coastal Facade Protection');
  assert.equal(getServiceBySlug('non-existent-slug'), undefined);
});

test('catalog contains all 19 verified Karachi landmark projects and accurate filtering', () => {
  assert.equal(LANDMARK_PROJECTS.length, 19);

  const coastal = filterProjectsByGroup('coastal');
  assert.equal(coastal.length, 2);
  assert.ok(coastal.some((p) => p.name === 'Country Infinity Tower'));
  assert.ok(coastal.some((p) => p.name === 'Address Tower'));

  const searchShayan = filterProjectsByGroup('all', 'shayan');
  assert.equal(searchShayan.length, 5);

  const linkedShayan = LANDMARK_PROJECTS.filter((p) => p.projectUrl?.includes('shayanbuilders.com'));
  assert.equal(linkedShayan.length, 4);
  for (const project of linkedShayan) {
    assert.ok(project.image?.startsWith('/images/projects/'));
    assert.ok(project.gallery && project.gallery.length >= 2);
    assert.equal(project.developerLogo, '/images/partners/shayan-builders-logo.png');
  }

  const linkedIconic = LANDMARK_PROJECTS.filter((p) =>
    p.projectUrl?.includes('iconicbuildersdevelopers.pk')
  );
  assert.equal(linkedIconic.length, 2);
  for (const project of linkedIconic) {
    assert.ok(project.image?.startsWith('/images/projects/'));
    assert.ok(project.gallery && project.gallery.length >= 2);
    assert.equal(project.developerLogo, '/images/partners/iconic-builders-logo.png');
  }

  const searchClifton = filterProjectsByGroup('all', 'clifton');
  assert.equal(searchClifton.length, 3);
});

test('canonical 2027 shade collections include DP-101 through DP-411 across 4 collections', () => {
  assert.equal(SHADE_COLLECTION_META.length, 4);
  assert.equal(SHADE_COLLECTIONS.length, 16);
  assert.equal(SHADE_COLLECTIONS[0].code, 'DP-101');
  assert.equal(SHADE_COLLECTIONS[0].name, 'Bahadurabad Linen');
  assert.equal(SHADE_COLLECTIONS[15].code, 'DP-411');
  assert.equal(SHADE_COLLECTIONS[15].name, 'Olive Moss Plaster');

  const categories = new Set(SHADE_COLLECTIONS.map((s) => s.collection));
  assert.equal(categories.size, 4);
  for (const shade of SHADE_COLLECTIONS) {
    assert.ok(shade.lrv >= 0 && shade.lrv <= 100);
    assert.ok(shade.hex.startsWith('#'));
    assert.ok(shade.bestFor.length > 0);
  }
});

test('verified DHA and Clifton villa testimonials support area filtering and before/after notes', () => {
  assert.equal(VILLA_TESTIMONIALS.length, 4);
  assert.equal(filterTestimonialsByArea('all').length, 4);
  assert.equal(filterTestimonialsByArea('dha').length, 2);
  assert.equal(filterTestimonialsByArea('clifton').length, 2);
  assert.equal(getAverageTestimonialRating(), 5);
  assert.equal(getAverageTestimonialRating([]), 0);

  for (const review of VILLA_TESTIMONIALS) {
    assert.ok(review.rating >= 4 && review.rating <= 5);
    assert.ok(review.beforeNote.length > 20);
    assert.ok(review.afterNote.length > 20);
    assert.ok(review.quote.length > 40);
  }
});

test('architectural partner ticker includes developers and structural consultants with discipline filter', () => {
  assert.equal(ARCHITECTURAL_PARTNERS.length, 13);
  const developers = filterPartnersByDiscipline('developer');
  const consultants = filterPartnersByDiscipline('consultant');
  assert.equal(developers.length, 9);
  assert.equal(consultants.length, 4);
  assert.equal(filterPartnersByDiscipline('all').length, 13);
  const shayan = developers.find((p) => p.id === 'shayan-builders');
  assert.ok(shayan);
  assert.equal(shayan.logo, '/images/partners/shayan-builders-logo.png');
  assert.equal(shayan.websiteUrl, 'https://shayanbuilders.com/');
  const iconic = developers.find((p) => p.id === 'iconic-builders');
  assert.ok(iconic);
  assert.equal(iconic.logo, '/images/partners/iconic-builders-logo.png');
  assert.equal(iconic.websiteUrl, 'https://iconicbuildersdevelopers.pk/');
  assert.ok(consultants.some((p) => p.disciplineLabel === 'Structural Consultant'));
});
