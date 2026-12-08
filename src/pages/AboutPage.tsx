import {ArrowRight, FileDown, Users} from 'lucide-react';
import {ContactCTA} from '../components/ContactCTA';
import {LeadershipCard} from '../components/LeadershipCard';
import {Reveal} from '../components/Reveal';
import {SectionHeading} from '../components/SectionHeading';
import {WhyChooseJKA} from '../components/WhyChooseJKA';
import {FIRM_ASSETS, FIRM_INFO, FIRM_MILESTONES, FIRM_STORY, PARTNERS} from '../data/firmData';
import type {RoutePath} from '../lib/router';

interface AboutPageProps {
  onNavigate: (path: RoutePath) => void;
}

export function AboutPage({onNavigate}: AboutPageProps) {
  return (
    <div>
      {/* Alabaster Architectural Header */}
      <section className="relative bg-alabaster-surface bg-fluted-alabaster border-b border-[#E6DFD1] py-14 sm:py-20 overflow-hidden">
        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <SectionHeading
            kicker="About Us"
            title="A Foundation of Trust. A Commitment to Excellence."
            description="Founded in 2018 in Chennai by CA. Jitender Kumar and strengthened in 2025 with the addition of CA. Khushi Jain."
          />
        </div>
      </section>

      {/* History & Philosophy */}
      <section className="relative bg-[#FDFCF9] py-16 sm:py-20 overflow-hidden border-b border-[#E6DFD1]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#A88038]">
                Firm Heritage
              </div>
              <h2 className="mt-2 font-display text-3xl font-medium text-[#131F33]">
                Practice Built on Precision and Continuity
              </h2>

              <figure className="mt-6 py-4 border-y border-[#E6DFD1]">
                <blockquote className="font-display italic text-xl text-[#131F33]">
                  &ldquo;{FIRM_STORY.aristotleQuote.text}&rdquo;
                </blockquote>
                <figcaption className="mt-1 text-xs font-semibold tracking-[0.14em] uppercase text-[#A88038]">
                  — {FIRM_STORY.aristotleQuote.author}
                </figcaption>
              </figure>

              <p className="mt-6 text-base leading-[1.75] text-[#4A5568]">{FIRM_STORY.overview}</p>
              <p className="mt-4 text-base leading-[1.75] text-[#4A5568]">
                {FIRM_STORY.qualityStatement}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/services');
                  }}
                  className="inline-flex items-center gap-2 rounded-md bg-[#131F33] px-6 py-3 text-sm font-semibold text-[#FAF8F3] hover:bg-[#1B2B44] transition-colors min-h-[44px]"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-4 h-4 text-[#D6B572]" aria-hidden="true" />
                </a>
                <a
                  href={FIRM_ASSETS.profilePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-[#DED5C3] bg-white px-6 py-3 text-sm font-semibold text-[#131F33] hover:border-[#C49D52] transition-colors min-h-[44px]"
                >
                  <FileDown className="w-4 h-4 text-[#A88038]" aria-hidden="true" />
                  <span>Company Profile (PDF)</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="relative w-full min-h-[320px] rounded-lg overflow-hidden border border-[#DED5C3] bg-[#131F33] shadow-[0_20px_44px_-22px_rgba(19,31,51,0.28)]">
                <img
                  src={FIRM_ASSETS.aboutBoardroom}
                  alt="JKA advisory conference table and statutory volumes"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 border border-[#C49D52]/40 rounded-md"
                />
              </div>
            </div>
          </div>

          {/* 4-Column Practice Evolution Milestones */}
          <div className="mt-16 pt-12 border-t border-[#E6DFD1] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FIRM_MILESTONES.map((item) => (
              <div
                key={item.year}
                className="rounded-lg border border-[#E6DFD1] bg-[#FAF8F3] p-6"
              >
                <div className="font-display text-2xl font-semibold text-[#A88038] tabular-nums">
                  {item.year}
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#131F33]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5568]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-alabaster-surface py-16 sm:py-20 border-b border-[#E6DFD1]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <SectionHeading
            kicker="Mission & Vision"
            title="Guiding Principles That Drive Us"
            description="Our uncompromising commitment to the highest standards of quality and professionalism remains the single most important factor in our firm's continued success."
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            <Reveal>
              <div className="h-full bg-[#FDFCF9] border border-[#E6DFD1] rounded-lg p-8 shadow-2xs">
                <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#A88038]">
                  01 · Purpose
                </span>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#131F33]">
                  Our Mission
                </h3>
                <p className="mt-3 text-base leading-[1.7] text-[#4A5568]">
                  {FIRM_STORY.mission}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="h-full bg-ink-executive border border-[#C49D52]/35 rounded-lg p-8 text-[#FAF8F3] shadow-sm">
                <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#D6B572]">
                  02 · Direction
                </span>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#FAF8F3]">
                  Our Vision
                </h3>
                <p className="mt-3 text-base leading-[1.7] text-[#E2E8F0]">
                  {FIRM_STORY.vision}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-[#FDFCF9] py-16 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#FAF8F3] border border-[#E6DFD1] rounded-lg p-8 sm:p-10">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-3">
                <Users className="w-5 h-5 text-[#A88038]" aria-hidden="true" />
                <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#A88038]">
                  Our Team
                </span>
              </div>
              <h2 className="font-display text-3xl font-medium text-[#131F33]">
                A+ Team: Young, Passionate &amp; Committed
              </h2>
              <p className="mt-4 text-base leading-[1.7] text-[#4A5568]">
                {FIRM_STORY.teamDescription}
              </p>
            </div>
            <div className="lg:col-span-5 lg:border-l lg:border-[#DED5C3] lg:pl-8">
              <blockquote className="font-display italic text-lg leading-relaxed text-[#131F33]">
                &ldquo;{FIRM_STORY.fordQuote.text}&rdquo;
              </blockquote>
              <div className="mt-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#A88038]">
                — {FIRM_STORY.fordQuote.author}
              </div>
              <div className="mt-5 pt-4 border-t border-[#DED5C3] text-sm text-[#4A5568]">
                <strong className="text-[#131F33]">{FIRM_INFO.teamSize}</strong> working across
                audit, tax compliance, company secretarial, and advisory engagements.
              </div>
            </div>
          </div>

          <div className="mt-14">
            <SectionHeading
              kicker="Partners"
              title="Firm Leadership"
              description="Qualified Chartered Accountants guiding every client mandate."
            />
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
              {PARTNERS.map((partner) => (
                <LeadershipCard key={partner.id} partner={partner} variant="light" />
              ))}
            </div>
          </div>
        </div>
      </section>

      <WhyChooseJKA />
      <ContactCTA onNavigate={onNavigate} />
    </div>
  );
}
