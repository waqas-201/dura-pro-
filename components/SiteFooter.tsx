import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ASSETS, BRAND } from '@/lib/brand';
import { SERVICES } from '@/lib/catalog';

export function SiteFooter() {
  return (
    <footer className="w-full snap-start border-t border-stone bg-alabaster text-espresso">
      <div className="w-full px-4 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          {/* Brand & Heritage */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              aria-label={`${BRAND.legalName} — Home`}
              className="inline-flex items-center transition-opacity hover:opacity-85"
            >
              <Image
                src={ASSETS.logo}
                alt={BRAND.legalName}
                width={1148}
                height={589}
                referrerPolicy="no-referrer"
                className="h-12 w-auto object-contain sm:h-14"
              />
            </Link>
            <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-taupe">
              {BRAND.legalName} · {BRAND.heritage}
            </p>
            <div className="mt-4 h-[2px] w-10 bg-terracotta" aria-hidden="true" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-taupe">
              {BRAND.tagline}. Architectural painting, hand-troweled natural Rockwall, coastal
              weatherproofing, and developer turnkey coating systems engineered for Karachi’s
              climate.
            </p>
          </div>

          {/* Core Systems */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
              Coating Systems
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.id}`}
                    className="text-espresso/85 transition-colors hover:text-espresso hover:underline underline-offset-4"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
              House
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/collections" className="text-espresso/85 hover:text-espresso hover:underline underline-offset-4">
                  Shade & Rockwall Library
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-espresso/85 hover:text-espresso hover:underline underline-offset-4">
                  Landmark Portfolio
                </Link>
              </li>
              <li>
                <Link href="/builders-architects" className="text-espresso/85 hover:text-espresso hover:underline underline-offset-4">
                  Builders & Architects
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-espresso/85 hover:text-espresso hover:underline underline-offset-4">
                  About Dura-Pro
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-espresso/85 hover:text-espresso hover:underline underline-offset-4">
                  Book Inspection
                </Link>
              </li>
            </ul>
          </div>

          {/* Karachi Office & Direct Desk */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">
              Karachi Studio & Desk
            </h3>
            <address className="mt-4 not-italic space-y-2.5 text-sm text-espresso/90">
              <p>{BRAND.address}</p>
              <p className="font-mono text-xs tabular-nums">
                WhatsApp & Residential:{' '}
                <a href={`tel:${BRAND.primaryPhone.replace(/\s+/g, '')}`} className="underline underline-offset-4">
                  {BRAND.primaryPhone}
                </a>
              </p>
              <p className="font-mono text-xs tabular-nums">
                Corporate & Tenders:{' '}
                <a href={`tel:${BRAND.corporatePhone.replace(/\s+/g, '')}`} className="underline underline-offset-4">
                  {BRAND.corporatePhone}
                </a>
              </p>
              <p>
                <a href={`mailto:${BRAND.email}`} className="underline underline-offset-4">
                  {BRAND.email}
                </a>
              </p>
              <p className="text-taupe">
                Instagram:{' '}
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-espresso underline underline-offset-4 transition-colors hover:text-slate-navy"
                >
                  {BRAND.instagram}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-stone pt-6 text-xs text-taupe sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {BRAND.legalName} All rights reserved.
          </p>
          <p>Serving {BRAND.serviceAreas.join(' · ')}</p>
        </div>
      </div>
    </footer>
  );
}
