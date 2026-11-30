import {ArrowRight, FileDown, Users} from 'lucide-react';
import {GuillocheBackdrop, WaveDivider} from '../components/ArchitecturalWaves';
import {ContactCTA} from '../components/ContactCTA';
import {LeadershipCard} from '../components/LeadershipCard';
import {Reveal} from '../components/Reveal';
import {SectionHeading} from '../components/SectionHeading';
import {WhyChooseJKA} from '../components/WhyChooseJKA';
import {FIRM_ASSETS, FIRM_INFO, FIRM_STORY, PARTNERS} from '../data/firmData';
import type {RoutePath} from '../lib/router';

interface AboutPageProps {
  onNavigate: (path: RoutePath) => void;
}

export function AboutPage({onNavigate}: AboutPageProps) {
  return (
    <div>
      {/* Page Banner */}
      <section className="relative bg-navy-textured text-white py-14 sm:py-20 overflow-hidden">
        <GuillocheBackdrop variant="navy" />
        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <SectionHeading
            theme="dark"
            kicker="About Us"
            title="A Foundation of Trust. A Commitment to Excellence."
            description="Founded in 2018 in Chennai by CA. Jitender Kumar and strengthened in 2025 with the addition of CA. Khushi Jain."
          />
        </div>
      </section>

      <WaveDivider fromColor="#07172D" toColor="#F8F2E9" />

      {/* History & Philosophy */}
      <section className="relative bg-ivory-textured py-16 sm:py-20 overflow-hidden">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="text-xs font-semibold tracking-[0.14em] uppercase text-[#B97843]">
                Firm Heritage
              </div>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#07172D]">
                Practice Built on Precision and Continuity
              </h2>

              <figure className="mt-6 py-4 border-y border-[#D9A15B]/40">
                <blockquote className="font-display italic text-xl text-[#07172D]">
                  &ldquo;{FIRM_STORY.aristotleQuote.text}&rdquo;
                </blockquote>
                <figcaption className="mt-1 text-xs font-medium tracking-[0.12em] uppercase text-[#B97843]">
                  — {FIRM_STORY.aristotleQuote.author}
                </figcaption>
              </figure>

              <p className="mt-6 text-base leading-[1.75] text-[#334155]">{FIRM_STORY.overview}</p>
              <p className="mt-4 text-base leading-[1.75] text-[#334155]">
                {FIRM_STORY.qualityStatement}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/services');
                  }}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#07172D] px-5 py-3 text-sm font-semibold text-white hover:bg-[#102744] transition-colors min-h-[44px]"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-4 h-4 text-[#D9A15B]" aria-hidden="true" />
                </a>
                <a
                  href={FIRM_ASSETS.profilePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#07172D]/25 bg-white px-5 py-3 text-sm font-semibold text-[#07172D] hover:border-[#D9A15B] transition-colors min-h-[44px]"
                >
                  <FileDown className="w-4 h-4 text-[#B97843]" aria-hidden="true" />
                  <span>Company Profile (PDF)</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="relative w-full min-h-[320px] rounded-sm overflow-hidden border border-[#07172D]/15 bg-[#102744]">
                <img
                  src={FIRM_ASSETS.aboutBoardroom}
                  alt="JKA advisory conference table and statutory volumes"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 border border-[#D9A15B]/35 rounded-[2px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-white py-16 sm:py-20 border-y border-[#07172D]/10">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <SectionHeading
            kicker="Mission & Vision"
            title="Guiding Principles That Drive Us"
            description="Our uncompromising commitment to the highest standards of quality and professionalism remains the single most important factor in our firm's continued success."
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            <Reveal>
              <div className="h-full bg-[#F8F2E9]/70 border border-[#D9A15B]/35 rounded-sm p-8">
                <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#B97843]">
                  01 · Purpose
                </span>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#07172D]">
                  Our Mission
                </h3>
                <p className="mt-3 text-base leading-[1.7] text-[#334155]">
                  {FIRM_STORY.mission}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="h-full bg-[#07172D] border border-[#D9A15B]/35 rounded-sm p-8 text-white">
                <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#D9A15B]">
                  02 · Direction
                </span>
                <h3 className="mt-2 font-display text-2xl font-semibold text-white">Our Vision</h3>
                <p className="mt-3 text-base leading-[1.7] text-[#E2E8F0]">
                  {FIRM_STORY.vision}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-[#F8F2E9] py-16 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white border border-[#07172D]/12 rounded-sm p-8 sm:p-10">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-3">
                <Users className="w-5 h-5 text-[#B97843]" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-[0.15em] uppercase text-[#B97843]">
                  Our Team
                </span>
              </div>
              <h2 className="font-display text-3xl font-semibold text-[#07172D]">
                A+ Team: Young, Passionate &amp; Committed
              </h2>
              <p className="mt-4 text-base leading-[1.7] text-[#334155]">
                {FIRM_STORY.teamDescription}
              </p>
            </div>
            <div className="lg:col-span-5 lg:border-l lg:border-[#07172D]/10 lg:pl-8">
              <blockquote className="font-display italic text-lg leading-relaxed text-[#07172D]">
                &ldquo;{FIRM_STORY.fordQuote.text}&rdquo;
              </blockquote>
              <div className="mt-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#B97843]">
                — {FIRM_STORY.fordQuote.author}
              </div>
              <div className="mt-5 pt-4 border-t border-[#07172D]/10 text-sm text-[#475569]">
                <strong className="text-[#07172D]">{FIRM_INFO.teamSize}</strong> working across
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
