'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { ASSETS, BRAND } from '@/lib/brand';
import { useConcierge } from './ConciergeProvider';

const NAV_LINKS = [
  { href: '/services', label: 'Services' },
  { href: '/collections', label: 'Collections' },
  { href: '/projects', label: 'Projects' },
  { href: '/builders-architects', label: 'Builders' },
  { href: '/about', label: 'About' },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const { openBookingDrawer } = useConcierge();
  const [scrolled, setScrolled] = useState(false);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const mobileMenuOpen = openPath === pathname;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
        scrolled
          ? 'bg-alabaster/95 border-b border-stone backdrop-blur-sm'
          : 'bg-alabaster/92 border-b border-stone/70'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-6 px-5 sm:h-20 sm:px-8 lg:px-12">
        {/* Zone 1: Official Dura-Pro transparent logo fitted cleanly into nav */}
        <Link
          href="/"
          aria-label={`${BRAND.legalName} — Home`}
          className="flex items-center shrink-0 py-1 transition-opacity hover:opacity-85"
        >
          <Image
            src={ASSETS.logo}
            alt={BRAND.legalName}
            width={1148}
            height={589}
            priority
            referrerPolicy="no-referrer"
            className="h-10 w-auto object-contain sm:h-12"
          />
        </Link>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 lg:gap-9"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-1 text-sm whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'font-semibold text-slate-navy after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-terracotta'
                    : 'text-taupe hover:text-slate-navy'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single primary CTA action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => openBookingDrawer()}
            className="hidden sm:inline-flex h-10 items-center justify-center rounded-full bg-umber px-5 text-xs font-medium tracking-[0.04em] text-offwhite whitespace-nowrap shrink-0 transition-colors hover:bg-slate-navy"
          >
            Book Free Site Visit
          </button>

          <button
            type="button"
            onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-11 w-11 items-center justify-center border border-stone text-espresso md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileMenuOpen && (
        <div className="border-t border-stone bg-alabaster px-5 py-6 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-4">
            {NAV_LINKS.map((link) => {
              const isActive =
                pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`border-b border-stone/60 pb-3 text-base ${
                    isActive ? 'font-medium text-espresso' : 'text-taupe'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              className="border-b border-stone/60 pb-3 text-base text-taupe"
            >
              Contact
            </Link>
            <button
              type="button"
              onClick={() => {
                setOpenPath(null);
                openBookingDrawer();
              }}
              className="mt-2 inline-flex h-12 w-full items-center justify-center rounded-full bg-umber px-6 text-sm font-medium text-offwhite"
            >
              Book Free Site Visit
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
