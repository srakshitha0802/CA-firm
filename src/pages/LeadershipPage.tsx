import {ArrowRight, Users} from 'lucide-react';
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
      {/* Alabaster Architectural Header */}
      <section className="relative bg-alabaster-surface bg-fluted-alabaster border-b border-[#E6DFD1] py-14 sm:py-20 overflow-hidden">
        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <SectionHeading
            kicker="Leadership & Team"
            title="Meet the People Behind Your Financial Confidence"
            description="Partner-led Chartered Accountancy practice combining banking financial control expertise, statutory assurance, and dedicated tax litigation."
          />
        </div>
      </section>

      <section className="relative bg-travertine-surface py-16 sm:py-20 overflow-hidden">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {PARTNERS.map((partner) => (
              <LeadershipCard key={partner.id} partner={partner} variant="light" />
            ))}
          </div>

          <div className="mt-12 bg-ink-executive text-[#FAF8F3] border border-[#C49D52]/35 rounded-lg p-8 sm:p-10 shadow-[0_22px_48px_-22px_rgba(19,31,51,0.45)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#D6B572]">
                  <Users className="w-4 h-4" aria-hidden="true" />
                  <span>Multidisciplinary Execution Team</span>
                </div>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-medium">
                  A+ Team: Young, Passionate &amp; Committed
                </h2>
                <p className="mt-3 text-base leading-[1.7] text-[#CBD5E1]">
                  {FIRM_STORY.teamDescription} Our practice operates with{' '}
                  <strong className="text-[#FAF8F3]">{FIRM_INFO.teamSize}</strong> alongside network
                  Company Secretaries and in-house legal representation for end-to-end corporate
                  and litigation support.
                </p>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex items-center gap-2 rounded-md bg-[#FAF8F3] px-6 py-3.5 text-sm font-semibold text-[#131F33] hover:bg-[#C49D52] transition-colors cursor-pointer whitespace-nowrap min-h-[44px]"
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
