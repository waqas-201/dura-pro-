'use client';

import React, { useState } from 'react';
import { Check, ArrowUpRight, ArrowRight } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '@/lib/brand';
import { validateEmail, validatePakistaniPhone } from '@/lib/estimator';

const CLIENT_MODES = [
  'Homeowner — Texture / Paint With Labor',
  'Builder — Material Supply Only (No Labor)',
  'Builder — Turnkey Supply + Labor',
] as const;

type ClientMode = (typeof CLIENT_MODES)[number];

const SERVICES_LIST = [
  'Rockwall, Limewash & Microcement Textures',
  'Interior Architectural Painting',
  'Exterior & Coastal Facade Protection',
  'High-Rise & Developer Turnkey',
  'Roof Waterproofing & Heat Proofing',
  'Industrial & Architectural Epoxy Flooring',
  'Fine Wood Polish & PU Lacquer',
];

export function ContactSchedulerForm() {
  const [clientMode, setClientMode] = useState<ClientMode>(CLIENT_MODES[0]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [neighborhood, setNeighborhood] = useState('DHA Phase 6–8');
  const [service, setService] = useState(SERVICES_LIST[0]);
  const [date, setDate] = useState('');
  const [details, setDetails] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);

  const isBuilderMode = clientMode.startsWith('Builder');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!validatePakistaniPhone(phone)) {
      setError('Please enter a valid mobile or WhatsApp number.');
      return;
    }
    if (email.trim() && !validateEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError(null);
    setReference(`DP-INSP-${String(Date.now()).slice(-6)}`);
  };

  if (reference) {
    const waUrl = buildWhatsAppUrl(
      `Assalam-o-Alaikum Dura-Pro Team (${reference}),\nTrack: ${clientMode}\nName: ${name}\nPhone: ${phone}\nArea: ${neighborhood}\nSystem: ${service}\nPreferred Date: ${date || 'Earliest Available'}\nDetails: ${details || 'Complimentary site inspection / quote'}`,
      isBuilderMode
    );

    return (
      <div
        data-testid="contact-confirmation"
        className="space-y-6 border border-stone bg-alabaster p-6 sm:p-8"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-terracotta text-white">
            <Check className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-navy">
              Request Confirmed
            </p>
            <p className="font-mono text-sm font-bold text-espresso tabular-nums">{reference}</p>
          </div>
        </div>
        <p className="text-sm font-bold text-terracotta">{clientMode}</p>
        <p className="text-sm font-medium leading-relaxed text-taupe">
          Thank you, {name}. Our {isBuilderMode ? 'Corporate Builder Desk' : 'Technical Estimator'}{' '}
          at {BRAND.shortAddress} will reach out on{' '}
          <span className="font-mono font-bold text-espresso tabular-nums">{phone}</span> regarding{' '}
          {service} in {neighborhood}.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-terracotta px-6 text-xs font-bold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#DC610D]"
          >
            <span>Confirm Instant Dispatch on WhatsApp</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setReference(null)}
            className="inline-flex h-12 items-center rounded-full border-2 border-umber px-5 text-xs font-bold text-espresso whitespace-nowrap shrink-0 hover:bg-umber hover:text-offwhite"
          >
            Book Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 border border-stone bg-alabaster p-6 sm:p-8"
    >
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-navy">
          FAST KARACHI SCHEDULER
        </p>
        <h2 className="mt-2 font-sans text-2xl font-extrabold tracking-[-0.025em] text-espresso sm:text-3xl">
          Schedule Site Visit or Trade Quote
        </h2>
      </div>

      {error && (
        <div
          role="alert"
          className="border border-terracotta bg-travertine px-4 py-3 text-sm font-bold text-espresso"
        >
          {error}
        </div>
      )}

      {/* Client & Labor Track Selector */}
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-espresso">
          Choose Your Track *
        </p>
        <div
          role="radiogroup"
          aria-label="Client and labor mode"
          className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3"
        >
          {CLIENT_MODES.map((mode) => {
            const active = clientMode === mode;
            return (
              <button
                key={mode}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setClientMode(mode)}
                className={`border px-3 py-2.5 text-left text-xs font-bold leading-snug transition-colors ${
                  active
                    ? 'border-terracotta bg-umber text-offwhite'
                    : 'border-stone bg-travertine text-espresso hover:border-umber'
                }`}
              >
                {mode}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-bold uppercase tracking-[0.12em] text-espresso"
          >
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Kamran Sheikh"
            className="mt-2 h-11 w-full border border-stone bg-alabaster px-3.5 text-sm font-medium text-espresso"
          />
        </div>
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-xs font-bold uppercase tracking-[0.12em] text-espresso"
          >
            WhatsApp / Mobile *
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+92 333 2166297"
            className="mt-2 h-11 w-full border border-stone bg-alabaster px-3.5 text-sm font-medium text-espresso"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-bold uppercase tracking-[0.12em] text-espresso"
          >
            Email (Optional)
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@domain.com"
            className="mt-2 h-11 w-full border border-stone bg-alabaster px-3.5 text-sm font-medium text-espresso"
          />
        </div>
        <div>
          <label
            htmlFor="contact-area"
            className="block text-xs font-bold uppercase tracking-[0.12em] text-espresso"
          >
            Karachi Neighborhood
          </label>
          <select
            id="contact-area"
            value={neighborhood}
            onChange={(e) => setNeighborhood(e.target.value)}
            className="mt-2 h-11 w-full border border-stone bg-alabaster px-3 text-sm font-medium text-espresso"
          >
            <option value="DHA Phase 1–5">DHA Phase 1–5</option>
            <option value="DHA Phase 6–8">DHA Phase 6–8</option>
            <option value="Clifton">Clifton</option>
            <option value="Bahadurabad / KDA Scheme 1">Bahadurabad / KDA Scheme 1</option>
            <option value="PECHS / SMCHS">PECHS / SMCHS</option>
            <option value="Gulshan-e-Iqbal / Safoora">Gulshan-e-Iqbal / Safoora</option>
            <option value="Bahria Town Karachi">Bahria Town Karachi</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-service"
            className="block text-xs font-bold uppercase tracking-[0.12em] text-espresso"
          >
            Primary System Needed
          </label>
          <select
            id="contact-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="mt-2 h-11 w-full border border-stone bg-alabaster px-3 text-sm font-medium text-espresso"
          >
            {SERVICES_LIST.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label
            htmlFor="contact-date"
            className="block text-xs font-bold uppercase tracking-[0.12em] text-espresso"
          >
            Preferred Date
          </label>
          <input
            id="contact-date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="mt-2 h-11 w-full border border-stone bg-alabaster px-3 text-sm font-medium text-espresso"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-details"
          className="block text-xs font-bold uppercase tracking-[0.12em] text-espresso"
        >
          Property / Order Details
        </label>
        <textarea
          id="contact-details"
          rows={3}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Plot size, Rockwall texture area, or builder bulk drum / bag quantity..."
          className="mt-2 w-full border border-stone bg-alabaster p-3.5 text-sm font-medium text-espresso"
        />
      </div>

      <button
        type="submit"
        className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-terracotta px-7 text-sm font-bold text-white transition-colors hover:bg-[#DC610D]"
      >
        <span>
          {isBuilderMode ? 'Request Builder Quote' : 'Book Complimentary Site Inspection'}
        </span>
        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      </button>
    </form>
  );
}
