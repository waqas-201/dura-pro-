'use client';

import React, { useState } from 'react';
import { Check, ArrowUpRight } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '@/lib/brand';
import { validateEmail, validatePakistaniPhone } from '@/lib/estimator';

const SERVICES_LIST = [
  'Interior Architectural Painting',
  'Exterior & Coastal Facade Protection',
  'Rockwall, Limewash & Microcement',
  'High-Rise & Developer Turnkey',
  'Roof Waterproofing & Heat Proofing',
  'Industrial & Architectural Epoxy Flooring',
  'Fine Wood Polish & PU Lacquer',
];

export function ContactSchedulerForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [neighborhood, setNeighborhood] = useState('DHA Phase 6–8');
  const [service, setService] = useState(SERVICES_LIST[0]);
  const [date, setDate] = useState('');
  const [details, setDetails] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);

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
      `Assalam-o-Alaikum Dura-Pro Team (${reference}),\nName: ${name}\nPhone: ${phone}\nArea: ${neighborhood}\nService: ${service}\nPreferred Date: ${date || 'Earliest Available'}\nDetails: ${details || 'Complimentary site inspection'}`
    );

    return (
      <div
        data-testid="contact-confirmation"
        className="border border-stone bg-alabaster p-6 sm:p-8 space-y-6"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-umber text-offwhite">
            <Check className="h-4 w-4" />
          </span>
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-taupe">
              Site Inspection Scheduled
            </p>
            <p className="font-mono text-sm font-medium text-espresso tabular-nums">{reference}</p>
          </div>
        </div>
        <p className="text-sm leading-relaxed text-taupe">
          Thank you, {name}. Our technical estimator from {BRAND.shortAddress} will contact you on{' '}
          <span className="font-mono text-espresso">{phone}</span> to confirm your zero-fee moisture
          and measurement inspection in {neighborhood}.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-umber px-6 text-xs font-medium text-offwhite hover:opacity-90"
          >
            <span>Send Confirmation on WhatsApp</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => setReference(null)}
            className="inline-flex h-11 items-center border border-stone px-5 text-xs font-medium text-espresso hover:bg-travertine"
          >
            Book Another Inspection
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
        <p className="text-[11px] uppercase tracking-[0.18em] text-taupe">
          Zero-Fee Karachi Technical Audit
        </p>
        <h2 className="mt-2 font-serif text-3xl font-normal text-espresso">
          Schedule Your Complimentary Site Inspection
        </h2>
      </div>

      {error && (
        <div role="alert" className="border border-terracotta/50 bg-travertine px-4 py-3 text-sm text-espresso">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-[11px] uppercase tracking-[0.16em] text-taupe">
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Kamran Sheikh"
            className="mt-2 h-11 w-full border border-stone bg-alabaster px-3.5 text-sm text-espresso"
          />
        </div>
        <div>
          <label htmlFor="contact-phone" className="block text-[11px] uppercase tracking-[0.16em] text-taupe">
            WhatsApp / Mobile *
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+92 333 2166297"
            className="mt-2 h-11 w-full border border-stone bg-alabaster px-3.5 text-sm text-espresso"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-email" className="block text-[11px] uppercase tracking-[0.16em] text-taupe">
            Email (Optional)
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@domain.com"
            className="mt-2 h-11 w-full border border-stone bg-alabaster px-3.5 text-sm text-espresso"
          />
        </div>
        <div>
          <label htmlFor="contact-area" className="block text-[11px] uppercase tracking-[0.16em] text-taupe">
            Karachi Neighborhood
          </label>
          <select
            id="contact-area"
            value={neighborhood}
            onChange={(e) => setNeighborhood(e.target.value)}
            className="mt-2 h-11 w-full border border-stone bg-alabaster px-3 text-sm text-espresso"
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
          <label htmlFor="contact-service" className="block text-[11px] uppercase tracking-[0.16em] text-taupe">
            Primary System Needed
          </label>
          <select
            id="contact-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="mt-2 h-11 w-full border border-stone bg-alabaster px-3 text-sm text-espresso"
          >
            {SERVICES_LIST.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="contact-date" className="block text-[11px] uppercase tracking-[0.16em] text-taupe">
            Preferred Inspection Date
          </label>
          <input
            id="contact-date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="mt-2 h-11 w-full border border-stone bg-alabaster px-3 text-sm text-espresso"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-details" className="block text-[11px] uppercase tracking-[0.16em] text-taupe">
          Property Details &amp; Notes
        </label>
        <textarea
          id="contact-details"
          rows={3}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Approximate plot size, seepage concerns, exterior Rockwall interest, or timeline..."
          className="mt-2 w-full border border-stone bg-alabaster p-3.5 text-sm text-espresso"
        />
      </div>

      <button
        type="submit"
        className="inline-flex h-12 w-full items-center justify-center rounded-full bg-umber px-7 text-sm font-medium text-offwhite transition-opacity hover:opacity-90"
      >
        Book Complimentary Site Inspection
      </button>
    </form>
  );
}
