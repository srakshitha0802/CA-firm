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
    <article className="group relative flex flex-col justify-between text-center bg-porcelain-textured border border-[#D9A15B]/35 rounded-xl p-6 sm:p-7 shadow-[0_14px_34px_-18px_rgba(7,23,45,0.16)] transition-all duration-200 hover:border-[#D9A15B] hover:shadow-[0_22px_44px_-20px_rgba(7,23,45,0.22)] hover:-translate-y-1 h-full overflow-hidden">
      {/* Subtle Engraved Corner Filigree Ticks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 left-2.5 h-3 w-3 border-t border-l border-[#D9A15B]/45 group-hover:border-[#D9A15B] transition-colors"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 right-2.5 h-3 w-3 border-b border-r border-[#D9A15B]/45 group-hover:border-[#D9A15B] transition-colors"
      />

      {/* Index Numeral */}
      <span className="absolute top-3.5 right-4 text-[11px] font-semibold tracking-[0.16em] text-[#B97843]/80 tabular-nums">
        {service.index}
      </span>

      <div className="flex flex-col items-center pt-2">
        {/* Double-ringed Icon Medallion */}
        <div className="inline-flex h-14 w-14 items-center justify-center rounded-lg bg-white border border-[#D9A15B]/45 ring-1 ring-[#D9A15B]/20 ring-offset-4 ring-offset-[#FDFBF7] text-[#07172D] group-hover:bg-[#07172D] group-hover:text-[#D9A15B] group-hover:border-[#07172D] transition-all duration-200 mb-6 shadow-xs">
          <Icon className="w-6 h-6 stroke-[1.6]" aria-hidden="true" />
        </div>

        <h3 className="font-display text-xl sm:text-[1.35rem] font-semibold text-[#07172D] tracking-tight">
          {service.title}
        </h3>

        <div
          aria-hidden="true"
          className="mt-2.5 h-px w-8 bg-[#D9A15B]/60 group-hover:w-12 transition-all duration-200"
        />

        <p className="mt-3.5 text-[14px] leading-[1.65] text-[#475569]">
          {service.shortDescription}
        </p>

        {/* Scannable Key Capabilities */}
        <ul className="mt-4 pt-3.5 border-t border-[#D9A15B]/20 w-full space-y-1.5 text-left">
          {service.deliverables.slice(0, 2).map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-[12.5px] leading-snug text-[#334155]"
            >
              <span
                aria-hidden="true"
                className="mt-1.5 h-1 w-1 rotate-45 bg-[#B97843] shrink-0"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 pt-4 border-t border-[#D9A15B]/25 flex justify-center">
        <button
          type="button"
          onClick={() => onSelect(service.id)}
          className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#07172D] group-hover:text-[#B97843] transition-colors cursor-pointer min-h-[40px]"
        >
          <span>Learn More</span>
          <ArrowRight
            className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>
      </div>
    </article>
  );
}
