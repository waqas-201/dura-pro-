'use client';

import React, { useState, useRef, useEffect } from 'react';
import { ArrowRight, Check, Phone, ArrowUpRight, ChevronDown, X } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '@/lib/brand';
import { validatePakistaniPhone } from '@/lib/estimator';

const KARACHI_AREAS = [
  'DHA Phases 1–8',
  'Clifton',
  'Bahadurabad',
  'PECHS',
  'SMCHS',
  'KDA Scheme 1',
  'Gulshan-e-Iqbal',
  'Gulistan-e-Johar',
  'Scheme 33',
  'Safoora',
  'North Nazimabad',
  'Nazimabad',
  'Federal B Area (FB Area)',
  'Malir Cantt',
  'Malir',
  'Askari 1–5',
  'Shahrah-e-Faisal',
  'Karsaz',
  'Muhammad Ali Society (MACHS)',
  'Sharfabad',
  'Tipu Sultan',
  'Tariq Road',
  'Bath Island',
  'Defence View',
  'Garden East & West',
  'Soldier Bazaar',
  'Scheme 7',
  'Saddar',
  'Bahria Town Karachi',
  'Gulshan-e-Maymar',
  'North Karachi',
  'Buffer Zone',
  'Shah Faisal Colony',
  'Model Colony',
  'Korangi',
  'Landhi',
  'SITE Area',
  'Liaquatabad',
] as const;

export function ConversionBanner() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [area, setArea] = useState('');
  const [areaOpen, setAreaOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [bookingRef, setBookingRef] = useState<string | null>(null);
  const areaBoxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (areaBoxRef.current && !areaBoxRef.current.contains(event.target as Node)) {
        setAreaOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const trimmedArea = area.trim();
  const displayArea = trimmedArea || 'Karachi';
  const filteredAreas = trimmedArea
    ? KARACHI_AREAS.filter((item) => item.toLowerCase().includes(trimmedArea.toLowerCase()))
    : KARACHI_AREAS;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!validatePakistaniPhone(phone)) {
      setError('Enter a valid Pakistani mobile number (e.g. +92 333 2166297).');
      return;
    }
    setError(null);
    setAreaOpen(false);
    setBookingRef(`DP-FAST-${String(Date.now()).slice(-6)}`);
  };

  const whatsappConfirmUrl = buildWhatsAppUrl(
    bookingRef
      ? `Assalam-o-Alaikum Dura-Pro (${bookingRef}), I booked a free site visit for ${name.trim()} in ${displayArea}. Mobile: ${phone.trim()}.`
      : 'Assalam-o-Alaikum Dura-Pro, I would like to book a free site visit in Karachi.'
  );

  return (
    <section
      id="book-visit"
      aria-labelledby="final-cta-heading"
      className="flex min-h-[calc(100svh-4rem)] w-full flex-col justify-between border-b border-stone bg-umber px-6 py-14 text-offwhite sm:min-h-[calc(100svh-5rem)] sm:px-10 sm:py-16 lg:px-14"
    >
      {/* Top Kicker */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-offwhite/15 pb-5">
        <p className="text-xs font-bold tracking-[0.14em] text-champagne sm:text-sm">
          Zero-Obligation Site Inspection · Karachi
        </p>
        <p className="font-mono text-xs font-medium text-offwhite/75 sm:text-sm">
          Mon–Sat · 9:00 AM – 7:00 PM PKT
        </p>
      </div>

      {/* Center Bold Conversion Statement + Instant Form */}
      <div className="my-auto grid w-full grid-cols-1 items-center gap-10 py-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2
            id="final-cta-heading"
            className="font-sans text-[clamp(2.75rem,5.8vw,5.4rem)] font-extrabold leading-[0.96] tracking-[-0.035em] text-offwhite text-balance"
          >
            Get Your Written Quote in 24 Hours.
          </h2>
          <p className="mt-5 max-w-xl text-base font-medium text-offwhite/85 sm:text-xl">
            Free laser measurement · Digital moisture scan · Daylight sample boards.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6 text-base font-bold text-offwhite">
            <a
              href={`tel:+${BRAND.primaryPhoneDigits}`}
              className="inline-flex items-center gap-2.5 font-mono text-lg font-semibold text-offwhite tabular-nums hover:text-champagne transition-colors whitespace-nowrap"
            >
              <Phone className="h-5 w-5 text-champagne shrink-0" aria-hidden="true" />
              <span>{BRAND.primaryPhone}</span>
            </a>
            <span className="text-offwhite/35" aria-hidden="true">
              /
            </span>
            <a
              href={whatsappConfirmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 underline underline-offset-4 hover:text-champagne transition-colors whitespace-nowrap"
            >
              <span>WhatsApp Now</span>
              <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right Instant 3-Field Lead Capture */}
        <div className="lg:col-span-6">
          {bookingRef ? (
            <div
              role="status"
              data-testid="final-cta-confirmation"
              className="border border-champagne/40 bg-[#0E2049] p-8"
            >
              <div className="flex items-center gap-2.5 text-champagne font-mono text-sm font-semibold">
                <Check className="h-5 w-5 shrink-0" />
                <span>CONFIRMED · {bookingRef}</span>
              </div>
              <p className="mt-3 font-sans text-2xl font-extrabold tracking-[-0.02em] text-offwhite sm:text-3xl">
                Site visit reserved for {name} ({displayArea})
              </p>
              <p className="mt-2 text-sm text-offwhite/80">
                Our Bahadurabad technical supervisor will call {phone} to confirm your slot.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={whatsappConfirmUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-terracotta px-7 text-sm font-bold text-white whitespace-nowrap hover:bg-[#DC610D]"
                >
                  <span>Confirm on WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setBookingRef(null);
                    setName('');
                    setPhone('');
                    setArea('');
                  }}
                  className="inline-flex h-12 items-center rounded-full border border-offwhite/35 px-5 text-sm font-semibold text-offwhite hover:bg-offwhite/10"
                >
                  Book Another Property
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-offwhite/20 bg-[#0E2049] p-6 sm:p-8"
            >
              <p className="font-sans text-xl font-extrabold tracking-[-0.02em] text-offwhite sm:text-2xl">
                Book Your Free Site Visit
              </p>
              <p className="mt-1 text-sm text-offwhite/75">
                Supervisor responds within 30 minutes.
              </p>

              {error && (
                <p role="alert" className="mt-4 text-sm font-semibold text-champagne">
                  {error}
                </p>
              )}

              <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label htmlFor="cta-name" className="sr-only">
                    Your Name
                  </label>
                  <input
                    id="cta-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name *"
                    className="h-12 w-full border border-offwhite/30 bg-umber px-4 text-base text-offwhite placeholder:text-offwhite/55"
                  />
                </div>
                <div>
                  <label htmlFor="cta-phone" className="sr-only">
                    WhatsApp or Mobile Number
                  </label>
                  <input
                    id="cta-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+92 300 0000000 *"
                    className="h-12 w-full border border-offwhite/30 bg-umber px-4 text-base text-offwhite placeholder:text-offwhite/55"
                  />
                </div>
              </div>

              <div ref={areaBoxRef} className="relative mt-3.5">
                <label htmlFor="cta-area" className="sr-only">
                  Area in Karachi (optional)
                </label>
                <div className="relative">
                  <input
                    id="cta-area"
                    type="text"
                    role="combobox"
                    aria-expanded={areaOpen}
                    aria-controls="cta-area-listbox"
                    aria-autocomplete="list"
                    autoComplete="off"
                    value={area}
                    onFocus={() => setAreaOpen(true)}
                    onBlur={() => setAreaOpen(false)}
                    onChange={(e) => {
                      setArea(e.target.value);
                      setAreaOpen(true);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Escape' || e.key === 'Enter') setAreaOpen(false);
                    }}
                    placeholder="Any Karachi area (optional — search or type)"
                    className="h-12 w-full border border-offwhite/30 bg-umber pl-4 pr-16 text-base font-medium text-offwhite placeholder:text-offwhite/55"
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center gap-0.5 pr-2">
                    {area && (
                      <button
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => {
                          setArea('');
                          setAreaOpen(true);
                        }}
                        aria-label="Clear Karachi area"
                        className="flex h-8 w-8 items-center justify-center text-offwhite/70 hover:text-offwhite"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                    <button
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => setAreaOpen((prev) => !prev)}
                      aria-label={areaOpen ? 'Hide Karachi areas' : 'Show Karachi areas'}
                      className="flex h-8 w-8 items-center justify-center text-offwhite/75 hover:text-offwhite"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${areaOpen ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>

                {areaOpen && filteredAreas.length > 0 && (
                  <ul
                    id="cta-area-listbox"
                    role="listbox"
                    aria-label="Karachi areas"
                    className="absolute bottom-full left-0 right-0 z-30 mb-1.5 max-h-56 overflow-y-auto border border-offwhite/30 bg-[#091532] py-1 shadow-xl"
                  >
                    {filteredAreas.map((areaOption) => (
                      <li key={areaOption} role="option" aria-selected={area === areaOption}>
                        <button
                          type="button"
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => {
                            setArea(areaOption);
                            setAreaOpen(false);
                          }}
                          className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                            area === areaOption
                              ? 'bg-slate-navy text-offwhite font-bold'
                              : 'text-offwhite/90 hover:bg-umber hover:text-champagne'
                          }`}
                        >
                          <span>{areaOption}</span>
                          {area === areaOption && (
                            <Check className="h-4 w-4 text-champagne shrink-0" aria-hidden="true" />
                          )}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <button
                type="submit"
                className="mt-5 inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-terracotta px-8 text-base font-bold text-white whitespace-nowrap transition-colors duration-200 hover:bg-[#DC610D]"
              >
                <span>Book Free Site Visit</span>
                <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Bottom 3-Promise Strip */}
      <div className="grid w-full grid-cols-1 gap-4 border-t border-offwhite/15 pt-6 sm:grid-cols-3">
        <div>
          <p className="font-sans text-base font-extrabold text-offwhite">01. Zero-Fee Audit</p>
          <p className="mt-0.5 text-xs text-offwhite/70">Digital moisture readings &amp; laser sq. ft.</p>
        </div>
        <div>
          <p className="font-sans text-base font-extrabold text-offwhite">02. Fixed Written PKR</p>
          <p className="mt-0.5 text-xs text-offwhite/70">Itemized material &amp; labor with zero surprises.</p>
        </div>
        <div>
          <p className="font-sans text-base font-extrabold text-offwhite">03. Clean Handover</p>
          <p className="mt-0.5 text-xs text-offwhite/70">Masked furniture, daily updates &amp; 5-year warranty.</p>
        </div>
      </div>
    </section>
  );
}
