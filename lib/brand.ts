export const BRAND = {
  legalName: 'Dura-Pro Painting Co.',
  shortName: 'DURA-PRO',
  tagline: 'Quality, Stress-Free Painting',
  heritage: 'Since 2013 · Karachi',
  foundedYear: 2013,
  yearsActive: 13,
  address: '60/3 Bahadurabad, Karachi, Sindh, Pakistan',
  shortAddress: '60/3 Bahadurabad, Karachi',
  primaryPhone: '+92 333 2166297',
  primaryPhoneDigits: '923332166297',
  corporatePhone: '+92 346 4672443',
  corporatePhoneDigits: '923464672443',
  email: 'duraprocolors@gmail.com',
  instagram: '@durapro.colors',
  instagramUrl: 'https://instagram.com/durapro.colors',
  domain: 'https://duraprocolors.com',
  workingHours: 'Monday – Saturday · 9:00 AM – 7:00 PM PKT',
  developerPartners: [
    'Shayan Builders',
    'Country Group',
    'Zain Group',
    'Al Sadiq Group',
    'Thara Group',
  ],
  serviceAreas: [
    'DHA Phases 1–8',
    'Clifton',
    'Bahadurabad',
    'PECHS',
    'SMCHS',
    'Gulshan-e-Iqbal',
    'Gulistan-e-Johar',
    'Scheme 33',
    'Safoora',
    'North Nazimabad',
    'Bahria Town Karachi',
  ],
} as const;

export const ASSETS = {
  logo: '/images/durapro-logo.png',
  heroVilla: '/images/hero_karachi_coastal_villa_1796728243923.jpg',
  studioSalon: '/images/studio_salon_interior_1796728245453.jpg',
  coastalTower: '/images/coastal_highrise_facade_1796728244971.jpg',
  rockwallTexture: '/images/rockwall_limewash_texture_1796728247731.jpg',
  commercialLobby: '/images/commercial_lobby_epoxy_1796728247238.jpg',
  craftsmanPlaster: '/images/craftsman_precision_finish_1796728246091.jpg',
} as const;

export function buildWhatsAppUrl(message: string, useCorporate = false): string {
  const digits = useCorporate ? BRAND.corporatePhoneDigits : BRAND.primaryPhoneDigits;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
