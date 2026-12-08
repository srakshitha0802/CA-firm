import {ArrowRight, Search} from 'lucide-react';
import {useMemo, useState} from 'react';
import {ContactCTA} from '../components/ContactCTA';
import {Reveal} from '../components/Reveal';
import {SectionHeading} from '../components/SectionHeading';
import {INDUSTRIES} from '../data/firmData';
import type {RoutePath} from '../lib/router';

interface IndustriesPageProps {
  onNavigate: (path: RoutePath) => void;
  onBookSector?: (serviceTitle: string) => void;
}

export function IndustriesPage({onNavigate, onBookSector}: IndustriesPageProps) {
  const [query, setQuery] = useState('');

  const filteredIndustries = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return INDUSTRIES;
    return INDUSTRIES.filter(
      (sector) =>
        sector.name.toLowerCase().includes(q) ||
        sector.advisoryFocus.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <div>
      {/* Alabaster Architectural Header */}
      <section className="relative bg-alabaster-surface bg-fluted-alabaster border-b border-[#E6DFD1] py-14 sm:py-20 overflow-hidden">
        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeading
              kicker="Industry Coverage"
              title="Serving Diverse Industries Across India"
              description="Our cross-sector expertise enables us to deliver tailored solutions that address the unique regulatory and financial challenges of each industry."
            />

            <div className="relative w-full lg:w-80">
              <Search
                className="w-4 h-4 text-[#6E7787] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter industries or focus..."
                aria-label="Filter industries"
                className="w-full rounded-md border border-[#DED5C3] bg-[#FDFCF9] pl-10 pr-4 py-2.5 text-sm text-[#131F33] placeholder:text-[#6E7787] focus:border-[#C49D52] focus:outline-none min-h-[44px]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="relative bg-travertine-surface py-16 sm:py-20 overflow-hidden">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          {filteredIndustries.length === 0 ? (
            <div className="rounded-lg border border-[#E6DFD1] bg-[#FDFCF9] p-10 text-center">
              <p className="font-display text-xl text-[#131F33]">
                No industry matched &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-4 inline-flex items-center rounded-md bg-[#131F33] px-5 py-2.5 text-xs font-semibold text-[#FAF8F3] cursor-pointer"
              >
                Show All 11 Sectors
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredIndustries.map((sector, idx) => (
                <Reveal key={sector.id} delay={idx * 0.03}>
                  <article className="h-full flex flex-col justify-between bg-[#FDFCF9] border border-[#E6DFD1] rounded-lg p-6 sm:p-7 hover:border-[#C49D52] transition-all shadow-[0_10px_28px_-18px_rgba(19,31,51,0.12)]">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-semibold tracking-[0.16em] text-[#A88038] tabular-nums">
                          {sector.index}
                        </span>
                        <span aria-hidden="true" className="h-px w-8 bg-[#C49D52]/55" />
                      </div>
                      <h2 className="font-display text-2xl font-semibold text-[#131F33]">
                        {sector.name}
                      </h2>
                      <p className="mt-3 text-[14.5px] leading-[1.68] text-[#4A5568]">
                        {sector.advisoryFocus}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-[#EAE3D5]">
                      <button
                        type="button"
                        onClick={() => {
                          if (onBookSector) {
                            onBookSector('Consultancy & Advisory');
                          } else {
                            onNavigate('/contact');
                          }
                        }}
                        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#131F33] hover:text-[#A88038] transition-colors cursor-pointer"
                      >
                        <span>Discuss Sector Requirements</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <ContactCTA onNavigate={onNavigate} />
    </div>
  );
}
