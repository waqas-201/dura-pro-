'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import { X, Check, ArrowUpRight } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '@/lib/brand';
import { validatePakistaniPhone } from '@/lib/estimator';

interface ConciergeContextValue {
  whatsappMessage: string;
  contextLabel: string;
  setConciergeContext: (message: string, label?: string) => void;
  openBookingDrawer: (prefillScope?: string) => void;
  closeBookingDrawer: () => void;
}

const DEFAULT_MESSAGE =
  'Assalam-o-Alaikum Dura-Pro Painting Co., I would like to book a complimentary architectural site inspection in Karachi.';

const ConciergeContext = createContext<ConciergeContextValue | null>(null);

export function useConcierge() {
  const ctx = useContext(ConciergeContext);
  if (!ctx) {
    throw new Error('useConcierge must be used inside ConciergeProvider');
  }
  return ctx;
}

const KARACHI_AREA_OPTIONS = [
  'DHA Phase 1–5',
  'DHA Phase 6–8',
  'Clifton',
  'Bahadurabad / KDA Scheme 1',
  'PECHS / SMCHS',
  'Gulshan-e-Iqbal / Safoora',
  'Bahria Town Karachi',
  'Other Karachi Location',
];

const SCOPE_OPTIONS = [
  'Interior Architectural Painting',
  'Exterior & Coastal Facade Protection',
  'Rockwall, Limewash & Microcement',
  'High-Rise / Developer Turnkey BOQ',
  'Roof Waterproofing & Heat Proofing',
  'Epoxy Flooring',
  'Wood Polish & PU Lacquer',
  'Physical Sample Board Consultation',
];

interface BookingReceipt {
  reference: string;
  name: string;
  phone: string;
  area: string;
  scope: string;
  preferredDate: string;
  notes: string;
}

export function ConciergeProvider({ children }: { children: React.ReactNode }) {
  const [whatsappMessage, setWhatsappMessage] = useState(DEFAULT_MESSAGE);
  const [contextLabel, setContextLabel] = useState('WhatsApp Concierge');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [area, setArea] = useState('DHA Phase 6–8');
  const [scope, setScope] = useState(SCOPE_OPTIONS[0]);
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);

  const setConciergeContext = useCallback((message: string, label?: string) => {
    setWhatsappMessage(message);
    if (label) {
      setContextLabel(label);
    }
  }, []);

  const openBookingDrawer = useCallback((prefillScope?: string) => {
    if (prefillScope) {
      setScope(prefillScope);
    }
    setError(null);
    setReceipt(null);
    setDrawerOpen(true);
  }, []);

  const closeBookingDrawer = useCallback(() => {
    setDrawerOpen(false);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your full name so our technical estimator can address you.');
      return;
    }
    if (!validatePakistaniPhone(phone)) {
      setError('Please enter a valid mobile or WhatsApp number (e.g. +92 333 2166297).');
      return;
    }

    const reference = `DP-VISIT-${String(Date.now()).slice(-6)}`;
    const newReceipt: BookingReceipt = {
      reference,
      name: name.trim(),
      phone: phone.trim(),
      area,
      scope,
      preferredDate: preferredDate || 'Next Available Slot',
      notes: notes.trim(),
    };
    setError(null);
    setReceipt(newReceipt);

    const summaryMsg = [
      `Assalam-o-Alaikum Dura-Pro Team (${reference}),`,
      `Name: ${newReceipt.name}`,
      `Phone: ${newReceipt.phone}`,
      `Area: ${newReceipt.area}`,
      `Scope: ${newReceipt.scope}`,
      `Preferred Timing: ${newReceipt.preferredDate}`,
      newReceipt.notes ? `Notes: ${newReceipt.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    setConciergeContext(summaryMsg, `Booking ${reference}`);
  };

  return (
    <ConciergeContext.Provider
      value={{
        whatsappMessage,
        contextLabel,
        setConciergeContext,
        openBookingDrawer,
        closeBookingDrawer,
      }}
    >
      {children}

      {drawerOpen && (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-50 flex justify-end bg-umber/50 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-drawer-title"
        >
          <div className="relative flex h-full w-full max-w-lg flex-col overflow-y-auto bg-alabaster text-espresso border-l border-stone">
            <div className="flex items-center justify-between border-b border-stone px-6 py-5 sm:px-8">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-taupe">
                  Complimentary Technical Audit
                </p>
                <h2
                  id="booking-drawer-title"
                  className="mt-1 font-serif text-2xl font-normal text-espresso"
                >
                  Book Free Site Visit
                </h2>
              </div>
              <button
                type="button"
                onClick={closeBookingDrawer}
                aria-label="Close booking drawer"
                className="flex h-10 w-10 items-center justify-center border border-stone text-espresso transition-colors hover:bg-travertine"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 px-6 py-6 sm:px-8">
              {receipt ? (
                <div className="space-y-6">
                  <div className="border border-stone bg-travertine p-6">
                    <div className="flex items-center gap-3 text-espresso">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-umber text-offwhite">
                        <Check className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.18em] text-taupe">
                          Inspection Request Logged
                        </p>
                        <p className="font-mono text-sm font-medium text-espresso tabular-nums">
                          {receipt.reference}
                        </p>
                      </div>
                    </div>

                    <dl className="mt-6 space-y-3 border-t border-stone pt-5 text-sm">
                      <div className="flex justify-between gap-4">
                        <dt className="text-taupe">Client</dt>
                        <dd className="text-right font-medium text-espresso">{receipt.name}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-taupe">Contact</dt>
                        <dd className="text-right font-mono text-espresso tabular-nums">
                          {receipt.phone}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-taupe">Location</dt>
                        <dd className="text-right text-espresso">{receipt.area}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-taupe">System Scope</dt>
                        <dd className="text-right text-espresso">{receipt.scope}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-taupe">Preferred Slot</dt>
                        <dd className="text-right text-espresso">{receipt.preferredDate}</dd>
                      </div>
                    </dl>
                  </div>

                  <p className="text-sm leading-relaxed text-taupe">
                    Our technical supervisor from 60/3 Bahadurabad will confirm your moisture-audit
                    and measurement appointment. For immediate confirmation, forward this brief on
                    WhatsApp.
                  </p>

                  <div className="flex flex-col gap-3">
                    <a
                      href={buildWhatsAppUrl(whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-umber px-6 text-sm font-medium text-offwhite transition-opacity hover:opacity-90"
                    >
                      <span>Confirm Immediately on WhatsApp</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <button
                      type="button"
                      onClick={closeBookingDrawer}
                      className="inline-flex h-11 items-center justify-center border border-stone px-6 text-sm font-medium text-espresso transition-colors hover:bg-travertine"
                    >
                      Return to Page
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <p className="text-sm leading-relaxed text-taupe">
                    Receive a zero-fee on-site moisture reading, surface measurement, and written
                    PKR specification anywhere in Karachi.
                  </p>

                  {error && (
                    <div
                      role="alert"
                      className="border border-terracotta/50 bg-travertine px-4 py-3 text-sm text-espresso"
                    >
                      {error}
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="drawer-name"
                      className="block text-[11px] uppercase tracking-[0.18em] text-taupe"
                    >
                      Full Name *
                    </label>
                    <input
                      id="drawer-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Tariq Mahmood"
                      className="mt-2 h-11 w-full border border-stone bg-alabaster px-3.5 text-sm text-espresso placeholder:text-taupe/60"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="drawer-phone"
                      className="block text-[11px] uppercase tracking-[0.18em] text-taupe"
                    >
                      WhatsApp / Mobile Number *
                    </label>
                    <input
                      id="drawer-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+92 333 2166297"
                      className="mt-2 h-11 w-full border border-stone bg-alabaster px-3.5 text-sm text-espresso placeholder:text-taupe/60"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="drawer-area"
                        className="block text-[11px] uppercase tracking-[0.18em] text-taupe"
                      >
                        Karachi Area
                      </label>
                      <select
                        id="drawer-area"
                        value={area}
                        onChange={(e) => setArea(e.target.value)}
                        className="mt-2 h-11 w-full border border-stone bg-alabaster px-3 text-sm text-espresso"
                      >
                        {KARACHI_AREA_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="drawer-date"
                        className="block text-[11px] uppercase tracking-[0.18em] text-taupe"
                      >
                        Preferred Day
                      </label>
                      <input
                        id="drawer-date"
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="mt-2 h-11 w-full border border-stone bg-alabaster px-3 text-sm text-espresso"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="drawer-scope"
                      className="block text-[11px] uppercase tracking-[0.18em] text-taupe"
                    >
                      Coating / Service Scope
                    </label>
                    <select
                      id="drawer-scope"
                      value={scope}
                      onChange={(e) => setScope(e.target.value)}
                      className="mt-2 h-11 w-full border border-stone bg-alabaster px-3 text-sm text-espresso"
                    >
                      {SCOPE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="drawer-notes"
                      className="block text-[11px] uppercase tracking-[0.18em] text-taupe"
                    >
                      Project Notes (Optional)
                    </label>
                    <textarea
                      id="drawer-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Plot size, occupied vs. vacant status, dampness areas, or desired shade..."
                      className="mt-2 w-full border border-stone bg-alabaster p-3.5 text-sm text-espresso placeholder:text-taupe/60"
                    />
                  </div>

                  <button
                    type="submit"
                    className="h-12 w-full rounded-full bg-umber px-6 text-sm font-medium text-offwhite transition-opacity hover:opacity-90"
                  >
                    Schedule Complimentary Site Visit
                  </button>

                  <p className="text-center text-xs text-taupe">
                    Direct desk: {BRAND.primaryPhone} · {BRAND.shortAddress}
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </ConciergeContext.Provider>
  );
}
