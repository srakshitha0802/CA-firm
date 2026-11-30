import {FileDown, Mail, MapPin, Phone} from 'lucide-react';
import {FIRM_ASSETS, FIRM_INFO} from '../data/firmData';
import type {RoutePath} from '../lib/router';
import {GuillocheBackdrop} from './ArchitecturalWaves';

interface FooterProps {
  onNavigate: (path: RoutePath, serviceId?: string) => void;
}

export function Footer({onNavigate}: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-navy-textured text-[#CBD5E1] border-t border-[#D9A15B]/40 overflow-hidden">
      <GuillocheBackdrop variant="footer" />

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 py-12 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-10 border-b border-[#D9A15B]/20">
          {/* Left: Brand Lockup & CA India Emblem */}
          <div className="lg:col-span-5 flex flex-wrap items-center gap-5">
            <div className="flex items-center gap-3.5">
              <svg
                width="52"
                height="34"
                viewBox="0 0 72 44"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="shrink-0"
              >
                <text
                  x="2"
                  y="33"
                  fill="#FFFFFF"
                  fontFamily="Playfair Display, Georgia, serif"
                  fontSize="30"
                  fontWeight="600"
                  letterSpacing="-2"
                >
                  JK
                </text>
                <text
                  x="39"
                  y="33"
                  fill="#D9A15B"
                  fontFamily="Playfair Display, Georgia, serif"
                  fontSize="30"
                  fontWeight="600"
                >
                  A
                </text>
                <path
                  d="M6 36.5C22 33 44 26 66 15"
                  stroke="#D9A15B"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </svg>

              <span aria-hidden="true" className="h-8 w-px bg-[#D9A15B]/35" />

              <div>
                <div className="font-display text-lg font-medium text-white leading-tight">
                  {FIRM_INFO.fullName}
                </div>
                <div className="mt-1 text-[10px] font-medium tracking-[0.26em] uppercase text-[#CBD5E1]">
                  {FIRM_INFO.descriptor}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-sm p-1.5 w-14 h-12 flex items-center justify-center shrink-0 ring-1 ring-[#D9A15B]/45">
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
                className="text-[#E2E8F0] hover:text-[#D9A15B] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Direct Contact Block */}
          <div className="lg:col-span-3 space-y-2 text-xs sm:text-[13px] text-[#CBD5E1]">
            <div className="flex items-start gap-2.5">
              <Phone className="w-3.5 h-3.5 text-[#D9A15B] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="flex flex-wrap gap-x-1.5 gap-y-0.5 tabular-nums">
                {FIRM_INFO.phones.map((phone, idx) => (
                  <span key={phone.raw} className="inline-flex items-center gap-1.5">
                    <a
                      href={`tel:+91${phone.raw}`}
                      className="hover:text-[#D9A15B] transition-colors"
                    >
                      {phone.raw}
                    </a>
                    {idx < FIRM_INFO.phones.length - 1 && (
                      <span aria-hidden="true" className="text-[#D9A15B]/60">
                        /
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Mail className="w-3.5 h-3.5 text-[#D9A15B] shrink-0 mt-0.5" aria-hidden="true" />
              <a
                href={`mailto:${FIRM_INFO.email}`}
                className="hover:text-[#D9A15B] transition-colors break-all"
              >
                {FIRM_INFO.email}
              </a>
            </div>

            <div className="flex items-start gap-2.5">
              <MapPin className="w-3.5 h-3.5 text-[#D9A15B] shrink-0 mt-0.5" aria-hidden="true" />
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
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/terms');
              }}
              className="hover:text-white transition-colors"
            >
              Terms &amp; Conditions
            </a>
            <a
              href={FIRM_ASSETS.profilePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#D9A15B] hover:text-white transition-colors"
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
