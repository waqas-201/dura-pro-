import React from 'react';
import { buildFaqJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { HeroSection } from '@/components/HeroSection';
import { AudiencePathsSection } from '@/components/AudiencePathsSection';
import { ServicesSection } from '@/components/ServicesSection';
import { SmartEstimator } from '@/components/SmartEstimator';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { ConversionBanner } from '@/components/ConversionBanner';
import { PartnerLogoTicker } from '@/components/PartnerLogoTicker';

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildFaqJsonLd()} />
      <HeroSection />
      <AudiencePathsSection />
      <ServicesSection />
      <SmartEstimator />
      <TestimonialsSection />
      <ConversionBanner />
      <PartnerLogoTicker />
    </>
  );
}
