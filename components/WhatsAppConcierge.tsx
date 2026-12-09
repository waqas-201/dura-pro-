'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '@/lib/brand';
import { useConcierge } from './ConciergeProvider';

export function WhatsAppConcierge() {
  const { whatsappMessage, contextLabel } = useConcierge();

  return (
    <a
      href={buildWhatsAppUrl(whatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with Dura-Pro on WhatsApp (${contextLabel})`}
      data-testid="whatsapp-concierge-pill"
      className="fixed bottom-4 right-4 z-30 inline-flex h-11 items-center gap-2.5 rounded-full border border-champagne/40 bg-umber px-4 text-xs font-medium tracking-[0.03em] text-offwhite shadow-sm transition-transform duration-200 hover:-translate-y-0.5 sm:bottom-6 sm:right-6 sm:px-5"
    >
      <MessageCircle className="h-4 w-4 text-champagne shrink-0" />
      <span className="whitespace-nowrap">{contextLabel}</span>
    </a>
  );
}
