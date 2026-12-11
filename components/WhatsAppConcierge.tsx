'use client';

import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl } from '@/lib/brand';
import { useConcierge } from './ConciergeProvider';

export function WhatsAppConcierge() {
  const { whatsappMessage, contextLabel } = useConcierge();
  const [hidden, setHidden] = useState(false);

  if (hidden) return null;

  return (
    <div
      data-testid="whatsapp-concierge-pill"
      className="fixed bottom-2.5 right-2.5 z-30 inline-flex items-center rounded-full border border-champagne/40 bg-umber/95 text-offwhite shadow-md backdrop-blur-sm sm:bottom-6 sm:right-6"
    >
      <a
        href={buildWhatsAppUrl(whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with Dura-Pro on WhatsApp (${contextLabel})`}
        className="inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:text-champagne sm:h-11 sm:w-auto sm:gap-2.5 sm:pl-5 sm:pr-3"
      >
        <MessageCircle className="h-4 w-4 text-champagne shrink-0" aria-hidden="true" />
        <span className="hidden text-xs font-medium tracking-[0.03em] whitespace-nowrap sm:inline">
          {contextLabel}
        </span>
      </a>
      <button
        type="button"
        onClick={() => setHidden(true)}
        aria-label="Hide WhatsApp option"
        title="Hide WhatsApp"
        className="inline-flex h-9 w-7 items-center justify-center rounded-full border-l border-offwhite/15 text-offwhite/70 transition-colors hover:text-offwhite sm:h-11 sm:w-9"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
