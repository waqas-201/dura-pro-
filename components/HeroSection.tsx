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
    <section className="relative flex min-h-[calc(100svh-4rem)] w-full flex-col justify-between overflow-hidden border-b border-stone bg-umber sm:min-h-[calc(100svh-5rem)]">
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
      <div className="relative z-10 flex flex-1 items-center w-full px-6 py-12 sm:px-10 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-4xl"
        >
          <p className="text-xs font-bold tracking-[0.14em] text-champagne sm:text-sm">
            Karachi · Est. 2013 · DHA, Clifton &amp; High-Rise Specialists
          </p>

          <h1 className="mt-5 font-sans text-[clamp(2.85rem,6.8vw,6rem)] font-extrabold leading-[0.97] tracking-[-0.035em] text-offwhite text-balance">
            Luxury Painting &amp; Coastal Finishes. Done Right.
          </h1>

          <p className="mt-6 max-w-2xl text-lg font-medium leading-snug text-offwhite/90 sm:text-2xl">
            Zero-mess villa interiors, coastal facades &amp; Rockwall textures. Written PKR quote in
            24 hours.
          </p>

          {/* Primary & Secondary Action-Driven CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => openBookingDrawer()}
              className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-terracotta px-8 text-base font-bold text-white whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#DC610D]"
            >
              <span>Book Free Site Visit</span>
              <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
            </button>

            <a
              href="#estimator"
              className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full border-2 border-offwhite/50 bg-umber/55 px-7 text-base font-semibold text-offwhite backdrop-blur-sm whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-offwhite hover:text-umber"
            >
              <Calculator className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Get 30-Sec Quote</span>
            </a>
          </div>

          {/* Direct Immediate Call / WhatsApp Line */}
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold text-offwhite/90 sm:text-base">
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
      <div className="relative z-10 w-full border-t border-offwhite/15 bg-[#0A183B]/86 backdrop-blur-sm">
        <div className="grid w-full grid-cols-2 gap-x-6 gap-y-4 px-6 pt-5 pb-16 sm:grid-cols-4 sm:py-5 sm:pl-10 sm:pr-56 lg:pl-14 lg:pr-64">
          <div>
            <p className="font-mono text-2xl font-semibold text-offwhite tabular-nums sm:text-3xl">
              13+ Years
            </p>
            <p className="mt-0.5 text-xs font-medium text-offwhite/75 sm:text-sm">
              Serving Karachi
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold text-offwhite tabular-nums sm:text-3xl">
              16+ Towers
            </p>
            <p className="mt-0.5 text-xs font-medium text-offwhite/75 sm:text-sm">
              Completed Landmarks
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold text-champagne tabular-nums sm:text-3xl">
              PKR 0
            </p>
            <p className="mt-0.5 text-xs font-medium text-offwhite/75 sm:text-sm">
              Moisture Test &amp; Visit
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold text-offwhite tabular-nums sm:text-3xl">
              5.0 / 5.0
            </p>
            <p className="mt-0.5 text-xs font-medium text-offwhite/75 sm:text-sm">
              Verified Villa Rating
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
