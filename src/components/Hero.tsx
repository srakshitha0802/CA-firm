import {ArrowRight, Phone} from 'lucide-react';
import {FIRM_ASSETS, FIRM_INFO} from '../data/firmData';
import type {RoutePath} from '../lib/router';
import {GuillocheBackdrop} from './ArchitecturalWaves';

interface HeroProps {
  onNavigate: (path: RoutePath) => void;
}

export function Hero({onNavigate}: HeroProps) {
  return (
    <section className="relative bg-navy-textured text-white overflow-hidden">
      {/* Right-aligned Executive Office Visual seamlessly blended into Midnight Navy */}
      <div className="relative min-h-[560px] lg:min-h-[640px] flex items-center">
        <div className="absolute inset-0 lg:left-[30%]">
          <img
            src={FIRM_ASSETS.heroOffice}
            alt="Executive Chartered Accountancy office desk with laptop, audit folios, and city skyline"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-45 lg:opacity-95"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#07172D] via-[#07172D]/82 to-[#07172D]/15"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#07172D] via-transparent to-[#07172D]/55"
          />
        </div>

        {/* Multi-strand Architectural Gold Guilloché Wave Sweep */}
        <GuillocheBackdrop variant="hero" />

        {/* Subtle Inner Architectural Hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute inset-x-8 inset-y-6 border border-[#D9A15B]/15 rounded-sm"
        />

        {/* Foreground Content Container */}
        <div className="relative z-10 mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-24">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3.5 text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#D9A15B] mb-5">
              <span>{FIRM_INFO.motto}</span>
              <span aria-hidden="true" className="h-px w-14 bg-gradient-to-r from-[#D9A15B] to-transparent" />
            </div>

            <h1 className="font-display text-[2.45rem] sm:text-5xl lg:text-[3.85rem] font-semibold leading-[1.08] tracking-tight text-white drop-shadow-sm">
              Clarity in Numbers.
              <br />
              <span className="italic font-medium text-[#D9A15B]">Confidence</span> in Every
              Decision.
            </h1>

            <div aria-hidden="true" className="mt-6 flex items-center gap-2">
              <span className="h-[2px] w-14 bg-[#D9A15B]" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[#D9A15B]/80" />
            </div>

            <p className="mt-6 text-base sm:text-[1.1rem] leading-[1.72] text-[#E2E8F0] max-w-xl">
              {FIRM_INFO.tagline}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="/services"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/services');
                }}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#D9A15B] px-7 py-3.5 text-sm font-semibold text-[#07172D] hover:bg-[#e7b97a] transition-all duration-200 whitespace-nowrap shadow-[0_10px_28px_-8px_rgba(217,161,91,0.55)] ring-1 ring-inset ring-white/30 min-h-[44px]"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#D9A15B]/75 bg-[#07172D]/65 backdrop-blur-xs px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#102744] hover:border-[#D9A15B] transition-all duration-200 whitespace-nowrap min-h-[44px]"
              >
                <Phone className="w-4 h-4 text-[#D9A15B]" aria-hidden="true" />
                <span>Speak to an Advisor</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Slim Firm Information Strip */}
      <div className="relative z-10 border-t border-[#D9A15B]/35 bg-[#0A1D37]/95 backdrop-blur-xs">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 py-4">
          <div className="flex items-center justify-center gap-4 sm:gap-8">
            <span
              aria-hidden="true"
              className="hidden md:block flex-1 h-px bg-gradient-to-r from-transparent via-[#D9A15B]/45 to-[#D9A15B]/20"
            />
            <span aria-hidden="true" className="hidden md:block h-1.5 w-1.5 rotate-45 bg-[#D9A15B]/70" />
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs sm:text-sm font-medium tracking-[0.08em] text-[#E2E8F0]">
              <span>Established {FIRM_INFO.establishedYear}</span>
              <span aria-hidden="true" className="text-[#D9A15B]">
                |
              </span>
              <span>{FIRM_INFO.descriptor}</span>
              <span aria-hidden="true" className="text-[#D9A15B]">
                |
              </span>
              <span>{FIRM_INFO.city}</span>
            </div>
            <span aria-hidden="true" className="hidden md:block h-1.5 w-1.5 rotate-45 bg-[#D9A15B]/70" />
            <span
              aria-hidden="true"
              className="hidden md:block flex-1 h-px bg-gradient-to-l from-transparent via-[#D9A15B]/45 to-[#D9A15B]/20"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
