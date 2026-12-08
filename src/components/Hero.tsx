import {Award, BriefcaseBusiness, ShieldCheck} from 'lucide-react';
import {FIRM_ASSETS, HERO_TRUST_METRICS} from '../data/firmData';
import type {RoutePath} from '../lib/router';

interface HeroProps {
  onNavigate: (path: RoutePath) => void;
}

const TRUST_ICONS = {
  Award,
  BriefcaseBusiness,
  ShieldCheck,
} as const;

export function Hero({onNavigate}: HeroProps) {
  return (
    <section className="relative bg-[#FAF8F3] text-[#131F33] overflow-hidden border-b border-[#E6DFD1]">
      <div className="relative min-h-[560px] lg:min-h-[650px] flex items-center">
        {/* Right-aligned sunlit fluted-stone executive boardroom photo seamlessly feathered into warm alabaster */}
        <div className="absolute inset-0 lg:left-[26%] overflow-hidden">
          <img
            src={FIRM_ASSETS.heroBoardroom}
            alt="Jitender Khushi and Associates Chartered Accountants in executive advisory consultation"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[center_32%] scale-[1.04] opacity-35 sm:opacity-45 lg:opacity-100"
          />
          {/* Seamless horizontal alabaster feathering matching the reference mockup */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #FAF8F3 0%, rgba(250,248,243,0.96) 18%, rgba(250,248,243,0.72) 34%, rgba(250,248,243,0.12) 56%, transparent 74%)',
            }}
          />
          {/* Mobile & tablet soft alabaster wash for crisp readability */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute inset-0 bg-gradient-to-r from-[#FAF8F3] via-[#FAF8F3]/90 to-[#FAF8F3]/65"
          />
          {/* Subtle top & bottom horizon blend */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#FAF8F3]/75 via-[#FAF8F3]/20 to-transparent"
          />
        </div>

        {/* Foreground Left Editorial Block */}
        <div className="relative z-10 mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-10 py-14 sm:py-20 lg:py-24">
          <div className="max-w-[540px]">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.22em] uppercase text-[#A88038] mb-5">
              <span className="h-px w-7 bg-[#C49D52]" aria-hidden="true" />
              <span>Chartered Accountants · Est. 2018</span>
            </div>

            <h1 className="font-display text-[2.45rem] sm:text-[3.1rem] lg:text-[3.55rem] font-medium leading-[1.1] tracking-[-0.015em] text-[#131F33]">
              Trusted Financial Counsel.
              <br />
              Precision{' '}
              <span className="italic font-normal text-[#A88038]">Accounting.</span>
            </h1>

            <p className="mt-5 text-[15.5px] sm:text-[17px] leading-[1.68] text-[#4A5568] max-w-[490px]">
              Chartered Accountants &amp; Strategic Advisors partnering with businesses,
              high-net-worth individuals, and enterprises across India.
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                className="inline-flex items-center justify-center rounded-md bg-[#131F33] px-6 py-3.5 text-sm font-semibold text-[#FAF8F3] hover:bg-[#1B2B44] transition-all duration-200 whitespace-nowrap shadow-[0_12px_28px_-10px_rgba(19,31,51,0.45)] min-h-[46px]"
              >
                Book a Consultation
              </a>

              <a
                href="/services"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/services');
                }}
                className="inline-flex items-center justify-center rounded-md border border-[#D4CBB8] bg-white/85 backdrop-blur-xs px-6 py-3.5 text-sm font-semibold text-[#131F33] hover:border-[#C49D52] hover:bg-white transition-all duration-200 whitespace-nowrap shadow-xs min-h-[46px]"
              >
                Explore Services
              </a>
            </div>

            {/* 3-Column Bottom Hero Trust Strip with Champagne Gold Line Icons */}
            <div className="mt-12 pt-7 border-t border-[#DED5C3]/85 grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-4">
              {HERO_TRUST_METRICS.map((metric) => {
                const Icon = TRUST_ICONS[metric.iconName];
                return (
                  <div key={metric.value} className="flex items-center gap-3">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C49D52]/40 bg-white/80 text-[#A88038] shrink-0 shadow-2xs">
                      <Icon className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
                    </div>
                    <div className="leading-tight">
                      <div className="text-[14.5px] font-bold text-[#131F33] tabular-nums">
                        {metric.value}
                      </div>
                      <div className="mt-0.5 text-[11.5px] font-medium text-[#5B6474]">
                        {metric.label}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
