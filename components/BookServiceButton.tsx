'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useConcierge } from './ConciergeProvider';

interface BookServiceButtonProps {
  scopeTitle: string;
  label?: string;
  variant?: 'orange' | 'dark' | 'light';
}

export function BookServiceButton({
  scopeTitle,
  label = 'Book Free Site Visit',
  variant = 'orange',
}: BookServiceButtonProps) {
  const { openBookingDrawer } = useConcierge();

  const variantClasses =
    variant === 'orange'
      ? 'bg-terracotta text-white hover:bg-[#DC610D]'
      : variant === 'dark'
        ? 'bg-umber text-offwhite hover:bg-slate-navy'
        : 'bg-alabaster text-espresso hover:bg-white';

  return (
    <button
      type="button"
      onClick={() => openBookingDrawer(scopeTitle)}
      className={`inline-flex h-13 items-center justify-center gap-2 rounded-full px-7 text-sm font-bold whitespace-nowrap shrink-0 transition-colors duration-200 ${variantClasses}`}
    >
      <span>{label}</span>
      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
    </button>
  );
}
