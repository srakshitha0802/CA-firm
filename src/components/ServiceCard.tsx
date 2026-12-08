import {
  ArrowRight,
  BookOpenCheck,
  Building2,
  Compass,
  FileSpreadsheet,
  Gavel,
  Landmark,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import type {ServiceItem} from '../data/firmData';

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

interface ServiceCardProps {
  service: ServiceItem;
  onSelect: (serviceId: string) => void;
}

export function ServiceCard({service, onSelect}: ServiceCardProps) {
  const Icon = ICON_MAP[service.iconName];

  return (
    <article className="group relative flex flex-col justify-between bg-[#FDFCF9] border border-[#E6DFD1] rounded-lg p-6 sm:p-7 shadow-[0_10px_30px_-18px_rgba(19,31,51,0.12)] transition-all duration-200 hover:border-[#C49D52] hover:shadow-[0_20px_42px_-20px_rgba(19,31,51,0.2)] hover:-translate-y-1 h-full overflow-hidden">
      {/* Subtle Top Brass Hairline */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#C49D52]/0 to-transparent group-hover:via-[#C49D52] transition-all duration-300"
      />

      <div>
        <div className="flex items-start justify-between gap-4 mb-5">
          {/* Architectural Icon Box */}
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-[#FAF8F3] border border-[#E6DFD1] text-[#131F33] group-hover:bg-[#131F33] group-hover:text-[#D6B572] group-hover:border-[#131F33] transition-all duration-200">
            <Icon className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
          </div>
          <span className="text-[11px] font-semibold tracking-[0.18em] text-[#A88038] tabular-nums pt-1">
            {service.index}
          </span>
        </div>

        <h3 className="font-display text-xl sm:text-[1.32rem] font-semibold text-[#131F33] tracking-tight leading-snug">
          {service.title}
        </h3>

        <div
          aria-hidden="true"
          className="mt-2.5 h-px w-8 bg-[#C49D52]/65 group-hover:w-14 transition-all duration-200"
        />

        <p className="mt-3.5 text-[14px] leading-[1.65] text-[#4A5568]">
          {service.shortDescription}
        </p>

        {/* Key Deliverables */}
        <ul className="mt-4 pt-4 border-t border-[#EAE3D5] space-y-2">
          {service.deliverables.slice(0, 2).map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-[12.5px] leading-snug text-[#3A4556]"
            >
              <span
                aria-hidden="true"
                className="mt-1.5 h-1.5 w-1.5 rotate-45 bg-[#C49D52] shrink-0"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 pt-4 border-t border-[#EAE3D5]">
        <button
          type="button"
          onClick={() => onSelect(service.id)}
          className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#131F33] group-hover:text-[#A88038] transition-colors cursor-pointer min-h-[36px]"
        >
          <span>View Scope &amp; Deliverables</span>
          <ArrowRight
            className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>
      </div>
    </article>
  );
}
