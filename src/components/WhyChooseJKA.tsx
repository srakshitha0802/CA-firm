import {Gem, Handshake, TrendingUp, Users} from 'lucide-react';
import {QUALITY_PROMISE, WHY_CHOOSE_VALUES} from '../data/firmData';
import {GuillocheBackdrop} from './ArchitecturalWaves';
import {Reveal} from './Reveal';

const VALUE_ICONS = [Handshake, Gem, TrendingUp, Users] as const;

export function WhyChooseJKA() {
  return (
    <section className="relative bg-ivory-textured border-y border-[#D9A15B]/30 py-16 sm:py-20 overflow-hidden">
      <GuillocheBackdrop variant="ivory" className="opacity-65" />

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Horizontal Trust Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-center pb-12 border-b border-[#07172D]/12">
          <div className="lg:col-span-3 lg:pr-8">
            <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#B97843] mb-2">
              Our Values
            </div>
            <h2 className="font-display text-3xl font-semibold text-[#07172D] leading-tight">
              Why Choose JKA?
            </h2>
            <p className="mt-2 text-sm font-medium text-[#334155]">
              Your Growth, Our Priority
            </p>
          </div>

          <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#D9A15B]/30">
            {WHY_CHOOSE_VALUES.map((item, idx) => {
              const Icon = VALUE_ICONS[idx];
              return (
                <Reveal key={item.title} delay={idx * 0.04}>
                  <div className="flex flex-col items-center text-center lg:px-6 group">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-white border border-[#D9A15B]/45 ring-1 ring-[#D9A15B]/20 ring-offset-4 ring-offset-[#F8F2E9] text-[#B97843] group-hover:bg-[#07172D] group-hover:text-[#D9A15B] transition-colors mb-4 shadow-xs">
                      <Icon className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-base sm:text-[17px] font-semibold text-[#07172D] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#475569] hidden sm:block">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Commitment to Quality 3-Pillar Row from Company Profile */}
        <div className="pt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {QUALITY_PROMISE.map((pillar, idx) => (
            <div
              key={pillar.title}
              className="relative bg-porcelain-textured border border-[#D9A15B]/30 rounded-xl px-6 py-5 shadow-[0_8px_24px_-14px_rgba(7,23,45,0.12)] overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="absolute top-0 inset-x-6 h-[2px] bg-gradient-to-r from-transparent via-[#D9A15B]/75 to-transparent"
              />
              <div className="flex items-center justify-between mb-1.5">
                <h4 className="font-display text-lg font-semibold text-[#07172D]">
                  {pillar.title}
                </h4>
                <span className="text-[11px] font-semibold tracking-[0.14em] text-[#B97843] tabular-nums">
                  0{idx + 1}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[#475569]">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
