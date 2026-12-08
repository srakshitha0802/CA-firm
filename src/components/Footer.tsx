import {FileDown, Mail, MapPin, Phone} from 'lucide-react';
import {FIRM_ASSETS, FIRM_INFO} from '../data/firmData';
import type {RoutePath} from '../lib/router';
import {GuillocheBackdrop} from './ArchitecturalWaves';
import {BrandEmblem} from './Navbar';

interface FooterProps {
  onNavigate: (path: RoutePath, serviceId?: string) => void;
}

export function Footer({onNavigate}: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-ink-executive text-[#CBD5E1] border-t border-[#C49D52]/35 overflow-hidden">
      <GuillocheBackdrop variant="footer" />

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 py-12 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-10 border-b border-[#C49D52]/20">
          {/* Left: Brand Lockup & CA India Emblem */}
          <div className="lg:col-span-5 flex flex-wrap items-center gap-5">
            <div className="flex items-center gap-3.5">
              <BrandEmblem className="w-10 h-10 shrink-0" />

              <div>
                <div className="font-display text-lg font-semibold tracking-[0.02em] text-[#FAF8F3] leading-tight">
                  {FIRM_INFO.fullName}
                </div>
                <div className="mt-1 text-[10px] font-semibold tracking-[0.24em] uppercase text-[#D6B572]">
                  {FIRM_INFO.descriptor} · Est. {FIRM_INFO.establishedYear}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-md p-1.5 w-14 h-12 flex items-center justify-center shrink-0 ring-1 ring-[#C49D52]/50">
              <img
                src={FIRM_ASSETS.caIndiaEmblem}
                alt="CA India Chartered Accountants Emblem"
                referrerPolicy="no-referrer"
                className="max-h-full max-w-full object-contain"
              />
            </div>
          </div>

          {/* Center: Horizontal Firm Navigation */}
          <nav
            aria-label="Footer Navigation"
            className="lg:col-span-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium"
          >
            {[
              {label: 'About', path: '/about' as RoutePath},
              {label: 'Services', path: '/services' as RoutePath},
              {label: 'Industries', path: '/industries' as RoutePath},
              {label: 'Leadership', path: '/leadership' as RoutePath},
              {label: 'Contact', path: '/contact' as RoutePath},
            ].map((link) => (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.path);
                }}
                className="text-[#E2E8F0] hover:text-[#D6B572] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Direct Contact Block */}
          <div className="lg:col-span-3 space-y-2 text-xs sm:text-[13px] text-[#CBD5E1]">
            <div className="flex items-start gap-2.5">
              <Phone className="w-3.5 h-3.5 text-[#D6B572] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="flex flex-wrap gap-x-1.5 gap-y-0.5 tabular-nums">
                {FIRM_INFO.phones.map((phone, idx) => (
                  <span key={phone.raw} className="inline-flex items-center gap-1.5">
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

            <div className="flex items-start gap-2.5">
              <Mail className="w-3.5 h-3.5 text-[#D6B572] shrink-0 mt-0.5" aria-hidden="true" />
              <a
                href={`mailto:${FIRM_INFO.email}`}
                className="hover:text-[#D6B572] transition-colors break-all"
              >
                {FIRM_INFO.email}
              </a>
            </div>

            <div className="flex items-start gap-2.5">
              <MapPin className="w-3.5 h-3.5 text-[#D6B572] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{FIRM_INFO.address.full}</span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Motto Row */}
        <div className="pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>
              &copy; {currentYear} {FIRM_INFO.fullName}. All Rights Reserved.
            </span>
            <a
              href="/privacy-policy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/privacy-policy');
              }}
              className="hover:text-[#FAF8F3] transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/terms');
              }}
              className="hover:text-[#FAF8F3] transition-colors"
            >
              Terms &amp; Conditions
            </a>
            <a
              href={FIRM_ASSETS.profilePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#D6B572] hover:text-[#FAF8F3] transition-colors"
            >
              <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Firm Profile (PDF)</span>
            </a>
          </div>

          <div className="font-display italic text-sm text-[#E2E8F0] tracking-wide">
            {FIRM_INFO.motto}
          </div>
        </div>
      </div>
    </footer>
  );
}
