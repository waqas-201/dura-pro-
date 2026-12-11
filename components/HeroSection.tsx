'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowRight, Phone, Calculator } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '@/lib/brand';
import { useConcierge } from './ConciergeProvider';
import heroVillaImg from '@/public/images/hero_karachi_coastal_villa_1796728243923.jpg';

export function HeroSection() {
  const { openBookingDrawer } = useConcierge();

  return (
    <section className="relative flex min-h-[calc(100svh-4rem)] w-full snap-start flex-col justify-between overflow-hidden border-b border-stone bg-umber sm:min-h-[calc(100svh-5rem)]">
      {/* Full-bleed Architectural Hero Photograph */}
      <div className="absolute inset-0">
        <Image
          src={heroVillaImg}
          alt="Modern Karachi coastal villa facade finished in architectural plaster by Dura-Pro"
          fill
          priority
          placeholder="blur"
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0A183B]/95 via-[#13295E]/78 to-[#162F6A]/22"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0A183B]/85 via-transparent to-[#0A183B]/25"
          aria-hidden="true"
        />
      </div>

      {/* Main Full-Width Centered Conversion Core */}
      <div className="relative z-10 flex w-full flex-1 items-center px-5 py-7 sm:px-10 sm:py-12 lg:px-14">
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-4xl"
        >
          <h1 className="font-sans text-[clamp(2.2rem,6.6vw,5.75rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-offwhite text-balance">
            Luxury Painting &amp; Coastal Finishes. Done Right.
          </h1>

          <p className="mt-4 max-w-2xl text-base font-medium leading-snug text-offwhite/90 sm:mt-6 sm:text-2xl">
            Zero-mess villa interiors, coastal facades &amp; Rockwall textures. Written PKR quote in
            24 hours.
          </p>

          {/* Primary & Secondary Action-Driven CTAs */}
          <div className="mt-6 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <button
              type="button"
              onClick={() => openBookingDrawer()}
              className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-terracotta px-7 text-sm font-bold text-white whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#DC610D] sm:h-14 sm:w-auto sm:px-8 sm:text-base"
            >
              <span>Book Free Site Visit</span>
              <ArrowRight className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
            </button>

            <a
              href="#estimator"
              className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full border-2 border-offwhite/50 bg-umber/55 px-6 text-sm font-semibold text-offwhite backdrop-blur-sm whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-offwhite hover:text-umber sm:h-14 sm:w-auto sm:px-7 sm:text-base"
            >
              <Calculator className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
              <span>Get 30-Sec Quote</span>
            </a>
          </div>

          {/* Direct Immediate Call / WhatsApp Line */}
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-offwhite/90 sm:mt-6 sm:text-base">
            <a
              href={`tel:+${BRAND.primaryPhoneDigits}`}
              className="inline-flex items-center gap-2 font-mono font-semibold text-offwhite tabular-nums hover:text-champagne transition-colors whitespace-nowrap"
            >
              <Phone className="h-4 w-4 text-champagne shrink-0" aria-hidden="true" />
              <span>{BRAND.primaryPhone}</span>
            </a>
            <span className="text-offwhite/35" aria-hidden="true">
              /
            </span>
            <a
              href={buildWhatsAppUrl(
                'Assalam-o-Alaikum Dura-Pro, I would like to book a free site visit and quote in Karachi.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-champagne transition-colors whitespace-nowrap"
            >
              WhatsApp Direct
            </a>
          </div>
        </motion.div>
      </div>

      {/* Full-Width Quantified Proof Bar anchored at bottom of viewport */}
      <div className="relative z-10 w-full border-t border-offwhite/15 bg-[#0A183B]/86 px-5 py-4 backdrop-blur-sm sm:px-10 sm:py-6 lg:px-14">
        <div className="grid w-full max-w-2xl grid-cols-3 divide-x divide-offwhite/15 xl:max-w-3xl">
          <div className="pr-2.5 sm:pr-8">
            <p className="font-sans text-[16px] font-extrabold tracking-[-0.02em] text-offwhite tabular-nums whitespace-nowrap sm:text-3xl">
              13+ Years
            </p>
            <p className="mt-0.5 text-[11px] font-medium text-offwhite/75 sm:mt-1 sm:text-sm">
              Serving Karachi
            </p>
          </div>
          <div className="px-2.5 sm:px-8">
            <p className="font-sans text-[16px] font-extrabold tracking-[-0.02em] text-offwhite tabular-nums whitespace-nowrap sm:text-3xl">
              50+ Towers
            </p>
            <p className="mt-0.5 text-[11px] font-medium text-offwhite/75 sm:mt-1 sm:text-sm">
              Completed Landmarks
            </p>
          </div>
          <div className="pl-2.5 sm:pl-8">
            <p className="font-sans text-[16px] font-extrabold tracking-[-0.02em] text-champagne whitespace-nowrap sm:text-3xl">
              Free Visit
            </p>
            <p className="mt-0.5 text-[11px] font-medium text-offwhite/75 sm:mt-1 sm:text-sm">
              Moisture Test &amp; Quote
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
