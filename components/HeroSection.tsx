'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { BRAND } from '@/lib/brand';
import { useConcierge } from './ConciergeProvider';
import heroVillaImg from '@/public/images/hero_karachi_coastal_villa_1796728243923.jpg';

export function HeroSection() {
  const { openBookingDrawer } = useConcierge();

  return (
    <section className="relative overflow-hidden border-b border-stone bg-umber">
      {/* Full-bleed Architectural Hero Photograph — immediately visible across all viewports */}
      <div className="absolute inset-0">
        <Image
          src={heroVillaImg}
          alt="Modern Karachi coastal villa facade finished in hand-troweled travertine and warm alabaster plaster"
          fill
          priority
          placeholder="blur"
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="object-cover object-center"
        />
        {/* Directional Royal Navy architectural scrim preserving sunlit villa visibility on the right */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0F214C]/92 via-[#162F6A]/74 to-[#162F6A]/22"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0D1C42]/75 via-transparent to-[#0D1C42]/20"
          aria-hidden="true"
        />
      </div>

      {/* Main Editorial Content */}
      <div className="relative z-10 mx-auto max-w-[1360px] px-5 pt-14 pb-12 sm:px-8 sm:pt-18 sm:pb-14 lg:px-12 lg:pt-24 lg:pb-18">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl lg:col-span-7"
          >
            <div className="flex items-center gap-4">
              <span className="h-[2px] w-9 bg-terracotta shrink-0" aria-hidden="true" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-champagne">
                {BRAND.heritage} · Architectural Paint House
              </p>
            </div>

            <h1 className="mt-5 font-serif text-[clamp(2.45rem,4.6vw,4.35rem)] font-normal leading-[1.05] tracking-[-0.01em] text-offwhite">
              Architectural Finishes Built to Endure Karachi’s Coast.
            </h1>

            <p className="mt-5 max-w-xl text-[15px] leading-[1.7] text-offwhite/90 sm:text-base">
              Quiet-luxury interior emulsions, hand-troweled natural Rockwall &amp; European
              limewash, zero-demolition roof waterproofing, and turnkey high-rise facade
              envelopes engineered for salt air and monsoon exposure.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
              <button
                type="button"
                onClick={() => openBookingDrawer()}
                className="inline-flex h-12 items-center justify-center rounded-full bg-offwhite px-7 text-sm font-semibold text-umber whitespace-nowrap shrink-0 transition-colors hover:bg-white"
              >
                Book Complimentary Site Visit
              </button>
              <a
                href="#estimator"
                className="inline-flex h-12 items-center justify-center gap-2 border border-offwhite/45 bg-umber/45 px-6 text-sm font-medium text-offwhite backdrop-blur-sm whitespace-nowrap shrink-0 transition-colors hover:bg-offwhite hover:text-umber"
              >
                <span>Calculate Project Estimate</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          {/* Right-side Architectural Proof Caption (keeps photograph open & unobstructed) */}
          <div className="lg:col-span-5 lg:flex lg:justify-end">
            <div className="max-w-sm border-l-2 border-terracotta bg-[#0E2049]/72 px-5 py-4 backdrop-blur-sm">
              <p className="font-mono text-xs font-medium tracking-[0.05em] text-offwhite tabular-nums">
                13+ Years · 16+ Landmark Towers · Zero-Fee Site Audit
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-offwhite/80">
                DHA Phases 1–8, Clifton, Bahadurabad, PECHS, SMCHS &amp; Bahria Town Karachi
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Verified Developer Trust Strip */}
      <div className="relative z-10 border-t border-offwhite/15 bg-[#0D1E46]/78 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-1.5 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-champagne shrink-0">
            Trusted by Karachi’s Landmark Developers
          </p>
          <p className="text-xs leading-relaxed text-offwhite/90 sm:text-sm">
            {BRAND.developerPartners.join('  ·  ')}
          </p>
        </div>
      </div>
    </section>
  );
}

