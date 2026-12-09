import { ASSETS, BRAND } from './brand';
import { HOME_FAQS, ServiceItem } from './catalog';

export function getBaseUrl(): string {
  return process.env.APP_URL || BRAND.domain;
}

export function buildOrganizationJsonLd() {
  const baseUrl = getBaseUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    name: BRAND.legalName,
    url: baseUrl,
    logo: `${baseUrl}${ASSETS.logo}`,
    telephone: BRAND.primaryPhone,
    email: BRAND.email,
    foundingDate: String(BRAND.foundedYear),
    description:
      'Karachi architectural painting, natural Rockwall texture, coastal facade protection, waterproofing, and high-rise developer turnkey coating contractors since 2013.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '60/3 Bahadurabad',
      addressLocality: 'Karachi',
      addressRegion: 'Sindh',
      addressCountry: 'PK',
    },
    areaServed: [...BRAND.serviceAreas],
    sameAs: [BRAND.instagramUrl],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: BRAND.primaryPhone,
        contactType: 'customer service',
        areaServed: 'PK',
        availableLanguage: ['English', 'Urdu'],
      },
      {
        '@type': 'ContactPoint',
        telephone: BRAND.corporatePhone,
        contactType: 'sales',
        areaServed: 'PK',
        availableLanguage: ['English', 'Urdu'],
      },
    ],
  };
}

export function buildFaqJsonLd(faqs: { question: string; answer: string }[] = HOME_FAQS) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildServiceJsonLd(service: ServiceItem) {
  const baseUrl = getBaseUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    serviceType: service.category,
    description: service.summary,
    url: `${baseUrl}/services/${service.id}`,
    provider: {
      '@type': 'HomeAndConstructionBusiness',
      name: BRAND.legalName,
      telephone: BRAND.primaryPhone,
      address: BRAND.address,
    },
    areaServed: {
      '@type': 'City',
      name: 'Karachi',
    },
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  const baseUrl = getBaseUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${baseUrl}${item.path}`,
    })),
  };
}
