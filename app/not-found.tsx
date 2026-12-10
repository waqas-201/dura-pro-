import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="flex min-h-[calc(100svh-4rem)] w-full flex-col justify-center bg-umber px-6 py-20 text-offwhite sm:min-h-[calc(100svh-5rem)] sm:px-10 lg:px-14">
      <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-champagne">
        404 · PAGE NOT FOUND
      </p>
      <h1 className="mt-4 max-w-4xl font-sans text-[clamp(3rem,6.5vw,5.6rem)] font-extrabold leading-[0.95] tracking-[-0.035em] text-offwhite text-balance">
        This Surface Could Not Be Found.
      </h1>
      <p className="mt-5 max-w-xl text-base font-medium leading-relaxed text-offwhite/85 sm:text-xl">
        Explore our state-of-the-art homeowner texture services or bulk builder supply and BOQ
        portal instead.
      </p>
      <div className="mt-9 flex flex-wrap gap-4">
        <Link
          href="/"
          className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-terracotta px-7 text-sm font-bold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#DC610D]"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Return Home</span>
        </Link>
        <Link
          href="/services"
          className="inline-flex h-13 items-center justify-center gap-2 rounded-full border-2 border-offwhite/80 px-7 text-sm font-bold text-offwhite whitespace-nowrap shrink-0 transition-colors hover:bg-offwhite hover:text-espresso"
        >
          <span>Browse Coating Systems</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
