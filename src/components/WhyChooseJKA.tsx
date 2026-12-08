import {Gem, Handshake, TrendingUp, Users} from 'lucide-react';
import {QUALITY_PROMISE, WHY_CHOOSE_VALUES} from '../data/firmData';
import {Reveal} from './Reveal';

const VALUE_ICONS = [Handshake, Gem, TrendingUp, Users] as const;

export function WhyChooseJKA() {
  return (
    <section className="relative bg-travertine-surface border-y border-[#E6DFD1] py-16 sm:py-22 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-fluted-alabaster opacity-60"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Horizontal Trust Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-center pb-12 border-b border-[#DED5C3]">
          <div className="lg:col-span-3 lg:pr-8">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#A88038] mb-2">
              <span className="h-px w-6 bg-[#C49D52]" aria-hidden="true" />
              <span>Our Values</span>
            </div>
            <h2 className="font-display text-3xl font-medium text-[#131F33] leading-tight">
              Why Choose JKA?
            </h2>
            <p className="mt-2 text-sm font-medium text-[#4A5568]">
              Your Growth, Our Priority
            </p>
          </div>

          <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#DED5C3]">
            {WHY_CHOOSE_VALUES.map((item, idx) => {
              const Icon = VALUE_ICONS[idx];
              return (
                <Reveal key={item.title} delay={idx * 0.04}>
                  <div className="flex flex-col items-start lg:items-center lg:text-center lg:px-6 group">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-[#FDFCF9] border border-[#E6DFD1] text-[#A88038] group-hover:bg-[#131F33] group-hover:text-[#D6B572] group-hover:border-[#131F33] transition-colors mb-4 shadow-2xs">
                      <Icon className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-[17px] font-semibold text-[#131F33] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#4A5568]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Commitment to Quality 3-Pillar Row */}
        <div className="pt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {QUALITY_PROMISE.map((pillar, idx) => (
            <div
              key={pillar.title}
              className="relative bg-[#FDFCF9] border border-[#E6DFD1] rounded-lg px-6 py-5 shadow-[0_10px_26px_-18px_rgba(19,31,51,0.14)] overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#C49D52]/20 via-[#C49D52]/80 to-[#C49D52]/20"
              />
              <div className="flex items-center justify-between mb-1.5">
                <h4 className="font-display text-lg font-semibold text-[#131F33]">
                  {pillar.title}
                </h4>
                <span className="text-[11px] font-semibold tracking-[0.16em] text-[#A88038] tabular-nums">
                  0{idx + 1}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[#4A5568]">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
