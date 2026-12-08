import {ArrowRight, Building2} from 'lucide-react';
import {useState} from 'react';
import {GuillocheBackdrop} from '../components/ArchitecturalWaves';
import {ContactCTA} from '../components/ContactCTA';
import {Hero} from '../components/Hero';
import {LeadershipCard} from '../components/LeadershipCard';
import {Reveal} from '../components/Reveal';
import {SectionHeading} from '../components/SectionHeading';
import {ServiceCard} from '../components/ServiceCard';
import {WhyChooseJKA} from '../components/WhyChooseJKA';
import {
  FIRM_ASSETS,
  FIRM_MILESTONES,
  FIRM_STORY,
  INDUSTRIES,
  PARTNERS,
  SERVICES,
} from '../data/firmData';
import type {RoutePath} from '../lib/router';

interface HomePageProps {
  onNavigate: (path: RoutePath, targetId?: string) => void;
  onBookEnquiry?: (subject: string) => void;
}

export function HomePage({onNavigate, onBookEnquiry}: HomePageProps) {
  const [serviceTab, setServiceTab] = useState<'core' | 'advisory' | 'all'>('core');
  const [activeMilestoneIdx, setActiveMilestoneIdx] = useState<number>(2);
  const [activeIndustryId, setActiveIndustryId] = useState<string>(INDUSTRIES[0].id);

  const displayedServices =
    serviceTab === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === serviceTab);

  const activeMilestone = FIRM_MILESTONES[activeMilestoneIdx] ?? FIRM_MILESTONES[0];
  const activeIndustry =
    INDUSTRIES.find((item) => item.id === activeIndustryId) ?? INDUSTRIES[0];

  return (
    <div>
      <Hero onNavigate={onNavigate} />

      {/* Practice Areas Showcase with Interactive Category Switcher */}
      <section className="relative bg-alabaster-surface py-16 sm:py-20 lg:py-24 overflow-hidden">
        <GuillocheBackdrop variant="ivory" />

        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col items-center text-center mb-10">
            <div className="flex items-center gap-3.5 mb-3">
              <span aria-hidden="true" className="h-px w-10 bg-[#C49D52]" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[#C49D52]" aria-hidden="true" />
              <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#A88038]">
                Practice Areas
              </span>
              <span className="h-1.5 w-1.5 rotate-45 bg-[#C49D52]" aria-hidden="true" />
              <span aria-hidden="true" className="h-px w-10 bg-[#C49D52]" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-medium leading-[1.14] tracking-tight text-[#131F33]">
              Comprehensive Services Tailored for Your Business
            </h2>
            <p className="mt-3.5 text-base leading-[1.68] text-[#4A5568] max-w-2xl">
              Partner-led financial, taxation, compliance, and strategic advisory services
              engineered to safeguard and scale enterprises at every stage.
            </p>

            {/* Interactive Category Switcher */}
            <div
              role="tablist"
              aria-label="Filter practice areas"
              className="mt-7 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-lg border border-[#E6DFD1] bg-[#FDFCF9] p-1.5 shadow-2xs"
            >
              {[
                {id: 'core' as const, label: 'Core Assurance & Tax (01–04)'},
                {id: 'advisory' as const, label: 'Advisory & Corporate (05–08)'},
                {id: 'all' as const, label: 'All 8 Practices'},
              ].map((tab) => {
                const isActive = serviceTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setServiceTab(tab.id)}
                    className={`rounded-md px-4 py-2 text-xs sm:text-[13px] font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap min-h-[38px] ${
                      isActive
                        ? 'bg-[#131F33] text-[#FAF8F3] shadow-xs'
                        : 'text-[#4A5568] hover:text-[#131F33] hover:bg-[#FAF8F3]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayedServices.map((service, idx) => (
              <Reveal key={service.id} delay={idx * 0.04} className="h-full">
                <ServiceCard
                  service={service}
                  onSelect={(id) => onNavigate('/services', id)}
                />
              </Reveal>
            ))}
          </div>

          <div className="mt-11 flex justify-center">
            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/services');
              }}
              className="inline-flex items-center justify-center gap-2.5 rounded-md border border-[#DED5C3] bg-[#FDFCF9] px-7 py-3.5 text-sm font-semibold text-[#131F33] hover:border-[#C49D52] hover:bg-white transition-all shadow-xs whitespace-nowrap min-h-[46px]"
            >
              <span>Explore Full Service Dossier (8 Practices)</span>
              <ArrowRight className="w-4 h-4 text-[#A88038]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* About the Firm & Interactive Heritage Timeline on Travertine Surface */}
      <section className="relative bg-travertine-surface py-16 sm:py-20 lg:py-24 border-y border-[#E6DFD1] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-fluted-alabaster opacity-55"
        />

        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Left Column: Narrative + Interactive Heritage Timeline */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#A88038] mb-3">
                <span aria-hidden="true" className="h-px w-8 bg-[#C49D52]" />
                <span>About Us</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-medium leading-[1.15] tracking-tight text-[#131F33]">
                A Foundation of Trust.
                <br />A Commitment to Excellence.
              </h2>

              <figure className="mt-6 py-4 border-y border-[#DED5C3]">
                <blockquote className="font-display italic text-lg text-[#131F33]">
                  &ldquo;{FIRM_STORY.aristotleQuote.text}&rdquo;
                </blockquote>
                <figcaption className="mt-1 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#A88038]">
                  — {FIRM_STORY.aristotleQuote.author}
                </figcaption>
              </figure>

              <p className="mt-5 text-[15.5px] leading-[1.75] text-[#4A5568]">
                {FIRM_STORY.overview}
              </p>

              {/* Interactive Heritage Milestone Selector */}
              <div className="mt-7 rounded-lg border border-[#E6DFD1] bg-[#FDFCF9] p-5 shadow-[0_10px_28px_-18px_rgba(19,31,51,0.12)]">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[10.5px] font-semibold tracking-[0.18em] uppercase text-[#A88038]">
                    Firm Milestones
                  </span>
                  <span className="text-[11px] text-[#6E7787]">Select a year to inspect</span>
                </div>

                <div className="grid grid-cols-4 gap-2">
                  {FIRM_MILESTONES.map((milestone, idx) => {
                    const active = idx === activeMilestoneIdx;
                    return (
                      <button
                        key={milestone.year}
                        type="button"
                        onClick={() => setActiveMilestoneIdx(idx)}
                        className={`rounded-md py-2 px-2 text-xs sm:text-[13px] font-semibold tabular-nums transition-all cursor-pointer border ${
                          active
                            ? 'bg-[#131F33] text-[#FAF8F3] border-[#131F33] shadow-2xs'
                            : 'bg-[#FAF8F3] text-[#4A5568] border-[#E6DFD1] hover:border-[#C49D52] hover:text-[#131F33]'
                        }`}
                      >
                        {milestone.year}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4 pt-3.5 border-t border-[#EAE3D5]">
                  <div className="font-display text-lg font-semibold text-[#131F33]">
                    {activeMilestone.title}
                  </div>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-[#4A5568]">
                    {activeMilestone.description}
                  </p>
                </div>
              </div>

              <div className="mt-7">
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/about');
                  }}
                  className="inline-flex items-center gap-2.5 rounded-md bg-[#131F33] px-6 py-3.5 text-sm font-semibold text-[#FAF8F3] hover:bg-[#1B2B44] transition-all shadow-sm whitespace-nowrap min-h-[46px]"
                >
                  <span>Know More About Us</span>
                  <ArrowRight className="w-4 h-4 text-[#D6B572]" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Column: Framed Boardroom Photography + Mission & Vision */}
            <div className="lg:col-span-6 lg:border-l lg:border-[#DED5C3] lg:pl-12 flex flex-col justify-between gap-6">
              <div className="relative flex-1 min-h-[290px] sm:min-h-[340px] rounded-lg overflow-hidden border border-[#DED5C3] bg-[#131F33] shadow-[0_20px_42px_-22px_rgba(19,31,51,0.28)]">
                <img
                  src={FIRM_ASSETS.aboutBoardroom}
                  alt="Jitender Khushi and Associates advisory boardroom and statutory library"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 border border-[#C49D52]/45 rounded-md"
                />
              </div>

              <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-6 bg-[#FDFCF9] border border-[#E6DFD1] rounded-lg p-6 shadow-2xs overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#C49D52]/20 via-[#C49D52]/80 to-[#C49D52]/20"
                />
                <div>
                  <div className="text-[10.5px] font-semibold tracking-[0.16em] uppercase text-[#A88038] mb-1">
                    01 · Purpose
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#131F33]">Our Mission</h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.62] text-[#4A5568]">
                    {FIRM_STORY.mission}
                  </p>
                </div>
                <div className="sm:border-l sm:border-[#EAE3D5] sm:pl-6">
                  <div className="text-[10.5px] font-semibold tracking-[0.16em] uppercase text-[#A88038] mb-1">
                    02 · Direction
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#131F33]">Our Vision</h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.62] text-[#4A5568]">
                    {FIRM_STORY.vision}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section: Bespoke Ink-Navy Executive Showcase */}
      <section className="relative bg-ink-executive text-[#FAF8F3] py-16 sm:py-20 lg:py-24 overflow-hidden">
        <GuillocheBackdrop variant="navy" />

        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <SectionHeading
              theme="dark"
              kicker="Leadership"
              title="Meet the People Behind Your Financial Confidence"
              description="Partner-led Chartered Accountancy guidance combining institutional banking financial control, statutory assurance, and tax litigation."
            />
            <a
              href="/leadership"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/leadership');
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#D6B572] hover:text-[#FAF8F3] transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <span>Leadership &amp; Multidisciplinary Team</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {PARTNERS.map((partner, idx) => (
              <Reveal key={partner.id} delay={idx * 0.08} className="h-full">
                <LeadershipCard partner={partner} variant="dark" />
              </Reveal>
            ))}
          </div>

          <div className="mt-10 pt-6 border-t border-[#C49D52]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-[#CBD5E1]">
            <p>
              Supported by a dedicated team of{' '}
              <strong className="text-[#FAF8F3]">8–10 accomplished professionals</strong> committed
              to precision and responsive client service.
            </p>
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/about');
              }}
              className="text-xs font-semibold tracking-[0.14em] uppercase text-[#D6B572] hover:text-[#FAF8F3] transition-colors whitespace-nowrap shrink-0"
            >
              About Our Practice →
            </a>
          </div>
        </div>
      </section>

      {/* Why Choose JKA Horizontal Strip */}
      <WhyChooseJKA />

      {/* Interactive Industry Sector Coverage Matrix on Warm Alabaster */}
      <section className="relative bg-alabaster-surface py-16 sm:py-22 border-b border-[#E6DFD1] overflow-hidden">
        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <SectionHeading
              kicker="Industry Coverage"
              title="Serving Diverse Industries Across India"
              description="Select any industry below to inspect our cross-sector statutory, tax, and regulatory advisory focus."
            />
            <a
              href="/industries"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/industries');
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#131F33] hover:text-[#A88038] transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <span>Explore All 11 Sectors</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          {/* Interactive Sector Focus Brief */}
          <div className="mb-6 rounded-lg border border-[#C49D52]/45 bg-[#FDFCF9] p-6 sm:p-7 shadow-[0_14px_34px_-18px_rgba(19,31,51,0.12)] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#A88038]">
                <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="tabular-nums">Sector {activeIndustry.index} · Advisory Brief</span>
              </div>
              <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#131F33]">
                {activeIndustry.name}
              </h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#4A5568]">
                {activeIndustry.advisoryFocus}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => {
                  if (onBookEnquiry) {
                    onBookEnquiry('Consultancy & Advisory');
                  } else {
                    onNavigate('/contact');
                  }
                }}
                className="inline-flex items-center gap-2 rounded-md bg-[#131F33] px-5 py-3 text-xs sm:text-sm font-semibold text-[#FAF8F3] hover:bg-[#1B2B44] transition-colors cursor-pointer whitespace-nowrap min-h-[42px]"
              >
                <span>Discuss {activeIndustry.name}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#D6B572]" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* 11-Sector Architectural Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#E6DFD1] border border-[#E6DFD1] rounded-lg overflow-hidden shadow-[0_12px_30px_-18px_rgba(19,31,51,0.12)]">
            {INDUSTRIES.map((industry) => {
              const isSelected = industry.id === activeIndustry.id;
              return (
                <button
                  key={industry.id}
                  type="button"
                  onClick={() => setActiveIndustryId(industry.id)}
                  className={`p-5 sm:p-6 text-left transition-colors cursor-pointer group flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-[#131F33] text-[#FAF8F3]'
                      : 'bg-[#FDFCF9] hover:bg-white text-[#131F33]'
                  }`}
                >
                  <div>
                    <span
                      className={`text-[11px] font-semibold tracking-[0.16em] tabular-nums ${
                        isSelected ? 'text-[#D6B572]' : 'text-[#A88038]'
                      }`}
                    >
                      {industry.index}
                    </span>
                    <div
                      className={`mt-1 font-display text-lg font-semibold transition-colors ${
                        isSelected
                          ? 'text-[#FAF8F3]'
                          : 'text-[#131F33] group-hover:text-[#A88038]'
                      }`}
                    >
                      {industry.name}
                    </div>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 transition-all shrink-0 ${
                      isSelected
                        ? 'text-[#D6B572] translate-x-0.5'
                        : 'text-[#8C96A5] group-hover:text-[#A88038] group-hover:translate-x-0.5'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => onNavigate('/industries')}
              className="bg-[#F3EFE6] hover:bg-[#EAE3D5] p-5 sm:p-6 text-left transition-colors cursor-pointer flex items-center justify-between gap-3 text-[#131F33]"
            >
              <div>
                <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#A88038]">
                  Full Directory
                </span>
                <div className="mt-1 font-display text-lg font-semibold">
                  View All 11 Sectors
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#131F33] shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Contained Executive Conversion Banner */}
      <ContactCTA onNavigate={onNavigate} />
    </div>
  );
}
