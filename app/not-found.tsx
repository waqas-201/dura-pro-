import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="bg-alabaster py-24 sm:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-xl">
          <div className="flex items-center gap-4">
            <span className="h-[2px] w-8 bg-terracotta shrink-0" aria-hidden="true" />
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-slate-navy">
              404 · Page Not Found
            </p>
          </div>
          <h1 className="mt-5 font-serif text-4xl font-normal text-espresso sm:text-5xl">
            This surface could not be found.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-taupe">
            The page you requested may have moved. Explore our coating systems, 2027 curated
            shades, or landmark Karachi projects instead.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-umber px-6 text-sm font-medium text-offwhite transition-colors hover:bg-slate-navy"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Return Home</span>
            </Link>
            <Link
              href="/services"
              className="inline-flex h-11 items-center justify-center border border-stone bg-alabaster px-6 text-sm font-medium text-espresso transition-colors hover:bg-travertine"
            >
              Browse Coating Systems
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
