import {ArrowRight} from 'lucide-react';
import {GuillocheBackdrop, WaveDivider} from '../components/ArchitecturalWaves';
import {ContactCTA} from '../components/ContactCTA';
import {Hero} from '../components/Hero';
import {LeadershipCard} from '../components/LeadershipCard';
import {Reveal} from '../components/Reveal';
import {SectionHeading} from '../components/SectionHeading';
import {ServiceCard} from '../components/ServiceCard';
import {WhyChooseJKA} from '../components/WhyChooseJKA';
import {
  FIRM_ASSETS,
  FIRM_STORY,
  INDUSTRIES,
  PARTNERS,
  SERVICES,
} from '../data/firmData';
import type {RoutePath} from '../lib/router';

interface HomePageProps {
  onNavigate: (path: RoutePath, serviceId?: string) => void;
}

export function HomePage({onNavigate}: HomePageProps) {
  const coreServices = SERVICES.filter((s) => s.category === 'core');

  return (
    <div>
      <Hero onNavigate={onNavigate} />

      {/* Organic Gold-Traced S-Curve Transition from Navy Hero into Warm Ivory Services */}
      <WaveDivider fromColor="#0A1D37" toColor="#F8F2E9" />

      {/* Services Section: 4-Column Centered Editorial Grid */}
      <section className="relative bg-ivory-textured py-14 sm:py-18 lg:py-22 overflow-hidden">
        <GuillocheBackdrop variant="ivory" />

        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col items-center text-center mb-12">
            <div className="flex items-center gap-3.5 mb-3">
              <span aria-hidden="true" className="h-px w-10 bg-[#D9A15B]" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[#D9A15B]" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#B97843]">
                Our Services
              </span>
              <span className="h-1.5 w-1.5 rotate-45 bg-[#D9A15B]" aria-hidden="true" />
              <span aria-hidden="true" className="h-px w-10 bg-[#D9A15B]" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.7rem] font-semibold leading-[1.14] tracking-tight text-[#07172D]">
              Comprehensive Services Tailored for Your Business
            </h2>
            <p className="mt-3.5 text-base leading-[1.65] text-[#475569] max-w-2xl">
              Professional financial, taxation, compliance and advisory services designed to support
              your business at every stage.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreServices.map((service, idx) => (
              <Reveal key={service.id} delay={idx * 0.05} className="h-full">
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
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D9A15B]/60 bg-white px-7 py-3 text-sm font-semibold text-[#07172D] hover:border-[#D9A15B] hover:bg-[#FCF9F4] transition-all shadow-xs whitespace-nowrap min-h-[44px]"
            >
              <span>View All 8 Practice Areas</span>
              <ArrowRight className="w-4 h-4 text-[#B97843]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* About the Firm Section on Porcelain Paper Texture */}
      <section className="relative bg-porcelain-textured py-16 sm:py-20 lg:py-24 border-t border-[#D9A15B]/25 overflow-hidden">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 520"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-40"
        >
          <path
            d="M-60 440 C260 320 580 510 920 390 C1140 310 1310 350 1500 280"
            stroke="#D9A15B"
            strokeWidth="1"
            strokeOpacity="0.35"
          />
          <path
            d="M-60 460 C270 340 590 530 930 410 C1150 330 1320 370 1500 300"
            stroke="#D9A15B"
            strokeWidth="0.7"
            strokeOpacity="0.2"
          />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Left Column: Editorial Narrative */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.18em] uppercase text-[#B97843] mb-3">
                <span>About Us</span>
                <span aria-hidden="true" className="h-px w-8 bg-[#D9A15B]/70" />
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.15] tracking-tight text-[#07172D]">
                A Foundation of Trust.
                <br />A Commitment to Excellence.
              </h2>
              <div aria-hidden="true" className="mt-5 flex items-center gap-2">
                <span className="h-[2px] w-12 bg-[#D9A15B]" />
                <span className="h-1.5 w-1.5 rotate-45 bg-[#D9A15B]" />
              </div>

              <figure className="mt-6 py-4 border-y border-[#D9A15B]/35">
                <blockquote className="font-display italic text-lg text-[#07172D]">
                  &ldquo;{FIRM_STORY.aristotleQuote.text}&rdquo;
                </blockquote>
                <figcaption className="mt-1 text-[11.5px] font-semibold tracking-[0.12em] uppercase text-[#B97843]">
                  — {FIRM_STORY.aristotleQuote.author}
                </figcaption>
              </figure>

              <p className="mt-5 text-[15.5px] leading-[1.75] text-[#334155]">
                {FIRM_STORY.overview}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold tracking-[0.06em] text-[#07172D]">
                {[
                  'Audit & Assurance',
                  'Risk Management',
                  'Taxation',
                  'Litigation',
                  'Corporate Compliance',
                  'ERP Implementation',
                  'Consultancy',
                ].map((area, idx, arr) => (
                  <span key={area} className="inline-flex items-center gap-3">
                    <span>{area}</span>
                    {idx < arr.length - 1 && (
                      <span aria-hidden="true" className="text-[#D9A15B]">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>

              <div className="mt-8">
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/about');
                  }}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#07172D] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#102744] transition-all shadow-md ring-1 ring-inset ring-[#D9A15B]/30 whitespace-nowrap min-h-[44px]"
                >
                  <span>Know More About Us</span>
                  <ArrowRight className="w-4 h-4 text-[#D9A15B]" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Column: Framed Boardroom Photography + Mission & Vision */}
            <div className="lg:col-span-6 lg:border-l lg:border-[#D9A15B]/25 lg:pl-12 flex flex-col justify-between gap-6">
              <div className="relative flex-1 min-h-[290px] sm:min-h-[340px] rounded-xl overflow-hidden border border-[#D9A15B]/40 bg-[#102744] shadow-[0_18px_40px_-20px_rgba(7,23,45,0.3)]">
                <img
                  src={FIRM_ASSETS.aboutBoardroom}
                  alt="Jitender Khushi and Associates advisory boardroom and statutory library"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 border border-[#D9A15B]/40 rounded-lg"
                />
              </div>

              <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-6 bg-ivory-textured border border-[#D9A15B]/35 rounded-xl p-6 shadow-xs overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute top-0 inset-x-8 h-[2px] bg-gradient-to-r from-transparent via-[#D9A15B]/75 to-transparent"
                />
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#07172D]">Our Mission</h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#334155]">
                    {FIRM_STORY.mission}
                  </p>
                </div>
                <div className="sm:border-l sm:border-[#D9A15B]/30 sm:pl-6">
                  <h3 className="font-display text-lg font-semibold text-[#07172D]">Our Vision</h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#334155]">
                    {FIRM_STORY.vision}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Organic S-Curve Wave Transition from Porcelain About into Midnight Navy Leadership */}
      <WaveDivider fromColor="#FDFBF7" toColor="#07172D" />

      {/* Leadership Section on Midnight Navy Silk Texture with Wavy Contours */}
      <section className="relative bg-navy-textured text-white py-14 sm:py-20 lg:py-24 overflow-hidden">
        <GuillocheBackdrop variant="navy" />

        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <SectionHeading
              theme="dark"
              kicker="Leadership"
              title="Meet the People Behind Your Financial Confidence"
              description="Partner-led Chartered Accountancy guidance combining banking financial control, statutory assurance, and tax litigation."
            />
            <a
              href="/leadership"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/leadership');
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#D9A15B] hover:text-white transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <span>Leadership &amp; Team</span>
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

          <div className="mt-10 pt-6 border-t border-[#D9A15B]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-[#CBD5E1]">
            <p>
              Supported by a dedicated team of{' '}
              <strong className="text-white">8–10 accomplished professionals</strong> committed to
              precision and responsive client service.
            </p>
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/about');
              }}
              className="text-xs font-semibold tracking-[0.12em] uppercase text-[#D9A15B] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              About Our Team →
            </a>
          </div>
        </div>
      </section>

      {/* Organic Flipped Wave Transition back into Warm Ivory Trust Section */}
      <WaveDivider fromColor="#07172D" toColor="#F8F2E9" flip />

      {/* Why Choose JKA Horizontal Strip */}
      <WhyChooseJKA />

      {/* Industry Coverage Grid on Porcelain Texture */}
      <section className="relative bg-porcelain-textured py-16 sm:py-20 border-b border-[#D9A15B]/25 overflow-hidden">
        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <SectionHeading
              kicker="Industry Coverage"
              title="Serving Diverse Industries Across India"
              description="Cross-sector regulatory, audit, and tax experience tailored to each industry's operating realities."
            />
            <a
              href="/industries"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/industries');
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#07172D] hover:text-[#B97843] transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <span>Explore All 11 Sectors</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#D9A15B]/30 border border-[#D9A15B]/35 rounded-xl overflow-hidden shadow-[0_14px_34px_-18px_rgba(7,23,45,0.14)]">
            {INDUSTRIES.map((industry) => (
              <button
                key={industry.id}
                type="button"
                onClick={() => onNavigate('/industries')}
                className="bg-[#FCF9F4] hover:bg-white p-5 sm:p-6 text-left transition-colors cursor-pointer group flex items-center justify-between gap-3"
              >
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.14em] text-[#B97843] tabular-nums">
                    {industry.index}
                  </span>
                  <div className="mt-1 font-display text-lg font-semibold text-[#07172D] group-hover:text-[#B97843] transition-colors">
                    {industry.name}
                  </div>
                </div>
                <ArrowRight
                  className="w-4 h-4 text-[#8C96A5] group-hover:text-[#B97843] group-hover:translate-x-0.5 transition-all shrink-0"
                  aria-hidden="true"
                />
              </button>
            ))}
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="bg-navy-textured hover:bg-[#102744] p-5 sm:p-6 text-left transition-colors cursor-pointer flex items-center justify-between gap-3 text-white"
            >
              <div>
                <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#D9A15B]">
                  Sector Enquiry
                </span>
                <div className="mt-1 font-display text-lg font-semibold">
                  Discuss Your Industry
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#D9A15B] shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Contained Midnight Navy Conversion Banner */}
      <ContactCTA onNavigate={onNavigate} />
    </div>
  );
}
