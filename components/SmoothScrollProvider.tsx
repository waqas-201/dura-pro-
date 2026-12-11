'use client';

import React, { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';

function getHeaderOffset(): number {
  const header = document.querySelector('header');
  if (header) {
    return Math.round(header.getBoundingClientRect().height);
  }
  return window.innerWidth >= 640 ? 80 : 64;
}

const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.35,
    });

    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const rawHref = anchor.getAttribute('href');
      if (!rawHref || rawHref === '#') return;

      let hash = '';
      if (rawHref.startsWith('#')) {
        hash = rawHref;
      } else {
        try {
          const url = new URL(anchor.href, window.location.origin);
          if (
            url.origin === window.location.origin &&
            url.pathname === window.location.pathname &&
            url.hash
          ) {
            hash = url.hash;
          }
        } catch {
          return;
        }
      }

      if (!hash) return;
      const targetEl = document.querySelector<HTMLElement>(hash);
      if (!targetEl) return;

      event.preventDefault();
      window.history.pushState(null, '', hash);
      const targetY = Math.max(
        0,
        Math.round(targetEl.getBoundingClientRect().top + window.scrollY - getHeaderOffset())
      );
      lenis.scrollTo(targetY, {
        duration: 1.15,
        easing: easeOutQuart,
      });
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    const hash = window.location.hash;
    if (hash) {
      const targetEl = document.querySelector<HTMLElement>(hash);
      if (targetEl) {
        const targetY = Math.max(
          0,
          Math.round(targetEl.getBoundingClientRect().top + window.scrollY - getHeaderOffset())
        );
        lenis.scrollTo(targetY, {
          duration: 1.0,
          easing: easeOutQuart,
        });
        return;
      }
    }

    lenis.scrollTo(0, { immediate: true });
  }, [pathname]);

  return <>{children}</>;
}
