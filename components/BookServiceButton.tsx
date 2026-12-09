'use client';

import React from 'react';
import { useConcierge } from './ConciergeProvider';

interface BookServiceButtonProps {
  scopeTitle: string;
  label?: string;
  variant?: 'dark' | 'light';
}

export function BookServiceButton({
  scopeTitle,
  label = 'Book Complimentary Site Audit',
  variant = 'dark',
}: BookServiceButtonProps) {
  const { openBookingDrawer } = useConcierge();

  return (
    <button
      type="button"
      onClick={() => openBookingDrawer(scopeTitle)}
      className={`inline-flex h-12 items-center justify-center rounded-full px-7 text-sm font-medium whitespace-nowrap transition-opacity hover:opacity-90 ${
        variant === 'dark'
          ? 'bg-umber text-offwhite'
          : 'bg-alabaster text-espresso'
      }`}
    >
      {label}
    </button>
  );
}
