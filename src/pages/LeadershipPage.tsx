import {ArrowRight, Users} from 'lucide-react';
import {GuillocheBackdrop, WaveDivider} from '../components/ArchitecturalWaves';
import {ContactCTA} from '../components/ContactCTA';
import {LeadershipCard} from '../components/LeadershipCard';
import {SectionHeading} from '../components/SectionHeading';
import {FIRM_INFO, FIRM_STORY, PARTNERS} from '../data/firmData';
import type {RoutePath} from '../lib/router';

interface LeadershipPageProps {
  onNavigate: (path: RoutePath) => void;
}

export function LeadershipPage({onNavigate}: LeadershipPageProps) {
  return (
    <div>
      <section className="relative bg-navy-textured text-white py-14 sm:py-20 overflow-hidden">
        <GuillocheBackdrop variant="navy" />
        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <SectionHeading
            theme="dark"
            kicker="Leadership & Team"
            title="Meet the People Behind Your Financial Confidence"
            description="Partner-led Chartered Accountancy practice combining banking financial control expertise, statutory assurance, and dedicated tax litigation."
          />
        </div>
      </section>

      <WaveDivider fromColor="#07172D" toColor="#F8F2E9" />

      <section className="relative bg-ivory-textured py-16 sm:py-20 overflow-hidden">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {PARTNERS.map((partner) => (
              <LeadershipCard key={partner.id} partner={partner} variant="light" />
            ))}
          </div>

          <div className="mt-12 bg-[#07172D] text-white border border-[#D9A15B]/30 rounded-sm p-8 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#D9A15B]">
                  <Users className="w-4 h-4" aria-hidden="true" />
                  <span>Multidisciplinary Execution Team</span>
                </div>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold">
                  A+ Team: Young, Passionate &amp; Committed
                </h2>
                <p className="mt-3 text-base leading-[1.7] text-[#CBD5E1]">
                  {FIRM_STORY.teamDescription} Our practice operates with{' '}
                  <strong className="text-white">{FIRM_INFO.teamSize}</strong> alongside network
                  Company Secretaries and in-house legal representation for end-to-end corporate
                  and litigation support.
                </p>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#D9A15B] px-6 py-3.5 text-sm font-semibold text-[#07172D] hover:bg-[#e3b273] transition-colors cursor-pointer whitespace-nowrap min-h-[44px]"
                >
                  <span>Speak With Our Partners</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactCTA onNavigate={onNavigate} />
    </div>
  );
}
