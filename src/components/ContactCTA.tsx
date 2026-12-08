import {ArrowRight, Mail, MapPin, Phone} from 'lucide-react';
import {FIRM_ASSETS, FIRM_INFO} from '../data/firmData';
import type {RoutePath} from '../lib/router';
import {GuillocheBackdrop} from './ArchitecturalWaves';

interface ContactCTAProps {
  onNavigate: (path: RoutePath) => void;
}

export function ContactCTA({onNavigate}: ContactCTAProps) {
  return (
    <section className="bg-[#FAF8F3] py-14 sm:py-20">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="relative rounded-xl overflow-hidden bg-ink-executive text-[#FAF8F3] border border-[#C49D52]/40 shadow-[0_26px_60px_-24px_rgba(19,31,51,0.45)]">
          {/* Left-fading Architectural Backdrop */}
          <img
            src={FIRM_ASSETS.contactChennai}
            alt="Chennai corporate district architecture at dusk"
            referrerPolicy="no-referrer"
            loading="lazy"
            className="absolute inset-y-0 left-0 w-full lg:w-1/2 h-full object-cover object-center opacity-35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#131F33]/75 via-[#131F33]/94 to-[#131F33]"
          />

          <GuillocheBackdrop variant="footer" className="opacity-70" />

          {/* Subtle Inner Hairline Frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 border border-[#C49D52]/25 rounded-lg"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center px-6 sm:px-10 lg:px-12 py-11 sm:py-14">
            {/* Left: Heading */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#D6B572]">
                <span>Get in Touch</span>
                <span aria-hidden="true" className="h-px w-8 bg-[#C49D52]/65" />
              </div>
              <h2 className="mt-3 font-display text-2xl sm:text-3xl font-medium leading-tight text-[#FAF8F3]">
                Let&apos;s Build a Stronger Financial Future Together.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                Connect with our partners to discuss your audit, taxation, compliance, or
                strategic business advisory requirements.
              </p>
            </div>

            {/* Middle: Verified Direct Contact Details */}
            <div className="lg:col-span-4 lg:border-l lg:border-[#C49D52]/30 lg:pl-8 space-y-3 text-sm text-[#E2E8F0]">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#D6B572] shrink-0 mt-1" aria-hidden="true" />
                <div className="flex flex-wrap gap-x-2 gap-y-1 tabular-nums">
                  {FIRM_INFO.phones.map((phone, idx) => (
                    <span key={phone.raw} className="inline-flex items-center gap-2">
                      <a
                        href={`tel:+91${phone.raw}`}
                        className="hover:text-[#D6B572] transition-colors"
                      >
                        {phone.display}
                      </a>
                      {idx < FIRM_INFO.phones.length - 1 && (
                        <span aria-hidden="true" className="text-[#C49D52]/60">
                          /
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#D6B572] shrink-0 mt-1" aria-hidden="true" />
                <a
                  href={`mailto:${FIRM_INFO.email}`}
                  className="hover:text-[#D6B572] transition-colors break-all"
                >
                  {FIRM_INFO.email}
                </a>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D6B572] shrink-0 mt-1" aria-hidden="true" />
                <span>{FIRM_INFO.address.full}</span>
              </div>
            </div>

            {/* Right: CTA Button */}
            <div className="lg:col-span-3 flex lg:justify-end">
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#FAF8F3] px-6 py-3.5 text-sm font-semibold text-[#131F33] hover:bg-[#C49D52] hover:text-[#131F33] transition-all duration-200 whitespace-nowrap shadow-md min-h-[46px]"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
