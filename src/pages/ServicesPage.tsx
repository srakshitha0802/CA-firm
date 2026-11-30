import {
  ArrowRight,
  BookOpenCheck,
  Building2,
  Check,
  Compass,
  FileSpreadsheet,
  Gavel,
  Landmark,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import {useEffect, useState} from 'react';
import {GuillocheBackdrop, WaveDivider} from '../components/ArchitecturalWaves';
import {ContactCTA} from '../components/ContactCTA';
import {SectionHeading} from '../components/SectionHeading';
import {SERVICES} from '../data/firmData';
import type {RoutePath} from '../lib/router';

const ICON_MAP = {
  ShieldCheck,
  Scale,
  FileSpreadsheet,
  Gavel,
  Compass,
  Building2,
  BookOpenCheck,
  Landmark,
} as const;

interface ServicesPageProps {
  selectedServiceId?: string;
  onNavigate: (path: RoutePath) => void;
  onBookService: (serviceTitle: string) => void;
}

export function ServicesPage({
  selectedServiceId,
  onNavigate,
  onBookService,
}: ServicesPageProps) {
  const [filter, setFilter] = useState<'all' | 'core' | 'advisory'>('all');

  useEffect(() => {
    if (!selectedServiceId) return;
    setFilter('all');
    const timer = window.setTimeout(() => {
      const el = document.getElementById(`service-${selectedServiceId}`);
      if (el) {
        el.scrollIntoView({behavior: 'smooth', block: 'center'});
      }
    }, 80);
    return () => window.clearTimeout(timer);
  }, [selectedServiceId]);

  const visibleServices = SERVICES.filter((svc) =>
    filter === 'all' ? true : svc.category === filter,
  );

  return (
    <div>
      {/* Header */}
      <section className="relative bg-navy-textured text-white py-14 sm:py-20 overflow-hidden">
        <GuillocheBackdrop variant="navy" />
        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <SectionHeading
            theme="dark"
            kicker="Practice Areas"
            title="Comprehensive Services Tailored for Your Business"
            description="From statutory audits and direct & indirect tax litigation to corporate compliance, ERP bookkeeping, and RWA governance."
          />

          {/* Interactive Filter Controls */}
          <div className="mt-8 inline-flex flex-wrap items-center gap-1.5 bg-[#102744]/90 p-1.5 rounded-full border border-[#D9A15B]/30">
            {[
              {id: 'all', label: 'All Practice Areas (8)'},
              {id: 'core', label: 'Core Assurance, Tax & Risk (4)'},
              {id: 'advisory', label: 'Advisory, Corporate & Specialized (4)'},
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id as 'all' | 'core' | 'advisory')}
                  className={`px-5 py-2 text-xs sm:text-sm font-medium rounded-full transition-colors cursor-pointer whitespace-nowrap min-h-[40px] ${
                    active
                      ? 'bg-[#D9A15B] text-[#07172D] font-semibold'
                      : 'text-[#CBD5E1] hover:text-white hover:bg-[#07172D]/50'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <WaveDivider fromColor="#07172D" toColor="#F8F2E9" />

      {/* Detailed Service Catalog */}
      <section className="relative bg-ivory-textured py-14 sm:py-18 overflow-hidden">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 space-y-8">
          {visibleServices.map((service) => {
            const Icon = ICON_MAP[service.iconName];
            const isHighlighted = selectedServiceId === service.id;
            return (
              <article
                key={service.id}
                id={`service-${service.id}`}
                className={`bg-white rounded-sm border p-6 sm:p-10 transition-colors ${
                  isHighlighted
                    ? 'border-[#D9A15B] ring-1 ring-[#D9A15B]/50'
                    : 'border-[#07172D]/12'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[#F8F2E9] border border-[#D9A15B]/40 text-[#07172D]">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold tracking-[0.14em] uppercase text-[#B97843] tabular-nums">
                          {service.index} ·{' '}
                          {service.category === 'core'
                            ? 'Core Practice'
                            : 'Advisory & Specialized'}
                        </div>
                        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#07172D]">
                          {service.title}
                        </h2>
                      </div>
                    </div>

                    <p className="mt-4 text-base leading-[1.75] text-[#334155]">
                      {service.fullDescription}
                    </p>

                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={() => onBookService(service.title)}
                        className="inline-flex items-center gap-2 rounded-sm bg-[#07172D] px-5 py-3 text-sm font-semibold text-white hover:bg-[#102744] transition-colors cursor-pointer min-h-[44px]"
                      >
                        <span>Enquire About {service.title}</span>
                        <ArrowRight className="w-4 h-4 text-[#D9A15B]" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-5 lg:border-l lg:border-[#07172D]/10 lg:pl-8">
                    <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#B97843] mb-4">
                      Scope of Engagement
                    </h3>
                    <ul className="space-y-3">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-[14.5px] leading-relaxed text-[#334155]"
                        >
                          <Check
                            className="w-4 h-4 text-[#B97843] shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <ContactCTA onNavigate={onNavigate} />
    </div>
  );
}
