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

  const jumpToService = (id: string) => {
    setFilter('all');
    window.setTimeout(() => {
      const el = document.getElementById(`service-${id}`);
      if (el) {
        el.scrollIntoView({behavior: 'smooth', block: 'center'});
      }
    }, 40);
  };

  return (
    <div>
      {/* Alabaster Architectural Header */}
      <section className="relative bg-alabaster-surface bg-fluted-alabaster border-b border-[#E6DFD1] py-14 sm:py-20 overflow-hidden">
        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <SectionHeading
            kicker="Practice Areas"
            title="Comprehensive Services Tailored for Your Business"
            description="From statutory audits and direct & indirect tax litigation to corporate compliance, ERP bookkeeping, and RWA governance."
          />

          {/* Interactive Filter Controls */}
          <div className="mt-8 inline-flex flex-wrap items-center gap-1.5 bg-[#FDFCF9] p-1.5 rounded-lg border border-[#E6DFD1] shadow-2xs">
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
                  className={`px-5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap min-h-[40px] ${
                    active
                      ? 'bg-[#131F33] text-[#FAF8F3]'
                      : 'text-[#4A5568] hover:text-[#131F33] hover:bg-[#FAF8F3]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Quick Practice Index Pills */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {SERVICES.map((svc) => (
              <button
                key={svc.id}
                type="button"
                onClick={() => jumpToService(svc.id)}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#E6DFD1] bg-white/80 hover:border-[#C49D52] px-3 py-1.5 text-xs font-medium text-[#131F33] transition-colors cursor-pointer"
              >
                <span className="text-[#A88038] font-semibold tabular-nums">{svc.index}</span>
                <span>{svc.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Service Catalog */}
      <section className="relative bg-travertine-surface py-14 sm:py-18 overflow-hidden">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 space-y-7">
          {visibleServices.map((service) => {
            const Icon = ICON_MAP[service.iconName];
            const isHighlighted = selectedServiceId === service.id;
            return (
              <article
                key={service.id}
                id={`service-${service.id}`}
                className={`relative bg-[#FDFCF9] rounded-lg border p-6 sm:p-10 transition-all shadow-[0_12px_32px_-18px_rgba(19,31,51,0.12)] overflow-hidden ${
                  isHighlighted
                    ? 'border-[#C49D52] ring-1 ring-[#C49D52]/50'
                    : 'border-[#E6DFD1] hover:border-[#C49D52]/75'
                }`}
              >
                <div
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#C49D52]/20 via-[#C49D52]/75 to-[#C49D52]/20"
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-[#FAF8F3] border border-[#E6DFD1] text-[#131F33]">
                        <Icon className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#A88038] tabular-nums">
                          {service.index} ·{' '}
                          {service.category === 'core'
                            ? 'Core Practice'
                            : 'Advisory & Specialized'}
                        </div>
                        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#131F33]">
                          {service.title}
                        </h2>
                      </div>
                    </div>

                    <p className="mt-4 text-base leading-[1.75] text-[#4A5568]">
                      {service.fullDescription}
                    </p>

                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={() => onBookService(service.title)}
                        className="inline-flex items-center gap-2 rounded-md bg-[#131F33] px-5 py-3 text-sm font-semibold text-[#FAF8F3] hover:bg-[#1B2B44] transition-colors cursor-pointer min-h-[44px]"
                      >
                        <span>Enquire About {service.title}</span>
                        <ArrowRight className="w-4 h-4 text-[#D6B572]" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-5 lg:border-l lg:border-[#EAE3D5] lg:pl-8">
                    <h3 className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#A88038] mb-4">
                      Scope of Engagement
                    </h3>
                    <ul className="space-y-3">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-[14.5px] leading-relaxed text-[#3A4556]"
                        >
                          <Check
                            className="w-4 h-4 text-[#A88038] shrink-0 mt-1"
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
