import {ArrowRight} from 'lucide-react';
import {GuillocheBackdrop, WaveDivider} from '../components/ArchitecturalWaves';
import {ContactCTA} from '../components/ContactCTA';
import {Reveal} from '../components/Reveal';
import {SectionHeading} from '../components/SectionHeading';
import {INDUSTRIES} from '../data/firmData';
import type {RoutePath} from '../lib/router';

interface IndustriesPageProps {
  onNavigate: (path: RoutePath) => void;
}

export function IndustriesPage({onNavigate}: IndustriesPageProps) {
  return (
    <div>
      <section className="relative bg-navy-textured text-white py-14 sm:py-20 overflow-hidden">
        <GuillocheBackdrop variant="navy" />
        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <SectionHeading
            theme="dark"
            kicker="Industry Coverage"
            title="Serving Diverse Industries Across India"
            description="Our cross-sector expertise enables us to deliver tailored solutions that address the unique regulatory and financial challenges of each industry."
          />
        </div>
      </section>

      <WaveDivider fromColor="#07172D" toColor="#F8F2E9" />

      <section className="relative bg-ivory-textured py-16 sm:py-20 overflow-hidden">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES.map((sector, idx) => (
              <Reveal key={sector.id} delay={idx * 0.03}>
                <article className="h-full flex flex-col justify-between bg-white border border-[#07172D]/12 rounded-sm p-6 sm:p-7 hover:border-[#D9A15B] transition-colors">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-semibold tracking-[0.15em] text-[#B97843] tabular-nums">
                        {sector.index}
                      </span>
                      <span aria-hidden="true" className="h-px w-8 bg-[#D9A15B]/50" />
                    </div>
                    <h2 className="font-display text-2xl font-semibold text-[#07172D]">
                      {sector.name}
                    </h2>
                    <p className="mt-3 text-[14.5px] leading-[1.65] text-[#334155]">
                      {sector.advisoryFocus}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#07172D]/10">
                    <button
                      type="button"
                      onClick={() => onNavigate('/contact')}
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#07172D] hover:text-[#B97843] transition-colors cursor-pointer"
                    >
                      <span>Discuss Sector Requirements</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA onNavigate={onNavigate} />
    </div>
  );
}
