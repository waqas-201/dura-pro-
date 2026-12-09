import React from 'react';
import { buildFaqJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { HeroSection } from '@/components/HeroSection';
import { ServicesSection } from '@/components/ServicesSection';
import { ShadeRockwallStudio } from '@/components/ShadeRockwallStudio';
import { SmartEstimator } from '@/components/SmartEstimator';
import { LandmarkGallerySection } from '@/components/LandmarkGallerySection';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { ExecutionAndCoverageSection } from '@/components/ExecutionAndCoverageSection';

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildFaqJsonLd()} />
      <HeroSection />
      <ServicesSection />
      <ShadeRockwallStudio />
      <SmartEstimator />
      <LandmarkGallerySection />
      <TestimonialsSection />
      <ExecutionAndCoverageSection />
    </>
  );
}
