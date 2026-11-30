import type {PartnerProfile} from '../data/firmData';

interface LeadershipCardProps {
  partner: PartnerProfile;
  variant?: 'dark' | 'light';
}

export function LeadershipCard({partner, variant = 'dark'}: LeadershipCardProps) {
  const isDark = variant === 'dark';

  return (
    <article
      className={`group flex flex-col rounded-xl overflow-hidden border transition-all duration-200 h-full ${
        isDark
          ? 'bg-gradient-to-b from-[#112A4A] to-[#0B1E38] border-[#D9A15B]/35 hover:border-[#D9A15B]/80 text-white shadow-[0_20px_48px_-22px_rgba(0,0,0,0.65)]'
          : 'bg-porcelain-textured border-[#D9A15B]/35 hover:border-[#D9A15B] text-[#07172D] shadow-[0_14px_36px_-18px_rgba(7,23,45,0.16)]'
      }`}
    >
      {/* Top Studio Portrait Header with Flowing Contour Curves */}
      <div className="relative bg-gradient-to-b from-[#F1E8DA] via-[#EAE0D0] to-[#DFD0B9] px-6 pt-9 pb-7 flex flex-col items-center justify-center border-b border-[#D9A15B]/35 overflow-hidden">
        <svg
          aria-hidden="true"
          viewBox="0 0 420 180"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
        >
          <path
            d="M-20 130 C110 70 290 165 440 85"
            stroke="#D9A15B"
            strokeWidth="1"
            strokeOpacity="0.45"
          />
          <path
            d="M-20 150 C120 90 300 185 440 105"
            stroke="#B97843"
            strokeWidth="0.75"
            strokeOpacity="0.3"
          />
        </svg>

        {/* Subtle Inner Architectural Frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 border border-[#D9A15B]/30 rounded-lg"
        />

        <div className="relative z-10 h-40 w-40 sm:h-44 sm:w-44 rounded-full overflow-hidden bg-white ring-2 ring-[#D9A15B]/80 ring-offset-4 ring-offset-[#EAE0D0] p-1 shadow-[0_12px_28px_-10px_rgba(7,23,45,0.28)]">
          <div className="h-full w-full rounded-full overflow-hidden bg-[#F8F2E9]">
            <img
              src={partner.photo}
              alt={partner.photoAlt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </div>
        </div>
      </div>

      {/* Crisp Ivory Engraved Nameplate Band */}
      <div className="bg-ivory-textured text-[#07172D] px-6 py-4 text-center border-b border-[#D9A15B]/30">
        <h3 className="font-display text-2xl font-semibold tracking-tight">{partner.name}</h3>
        <div className="mt-1.5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#B97843]">
          <span>{partner.role}</span>
          <span aria-hidden="true" className="h-1 w-1 rotate-45 bg-[#D9A15B]" />
          <span className="tabular-nums">
            {partner.credentials} · Qualified {partner.qualifiedYear}
          </span>
        </div>
      </div>

      {/* Biography & Practice Focus */}
      <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
        <p
          className={`text-[14.5px] leading-[1.72] ${
            isDark ? 'text-[#E2E8F0]' : 'text-[#334155]'
          }`}
        >
          {partner.biography}
        </p>

        <div
          className={`mt-6 pt-4 border-t ${
            isDark ? 'border-[#D9A15B]/20' : 'border-[#07172D]/10'
          }`}
        >
          <div
            className={`text-[11px] font-semibold tracking-[0.15em] uppercase mb-2.5 ${
              isDark ? 'text-[#D9A15B]' : 'text-[#B97843]'
            }`}
          >
            Core Practice Focus
          </div>
          <div
            className={`flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[13px] ${
              isDark ? 'text-[#CBD5E1]' : 'text-[#475569]'
            }`}
          >
            {partner.focusAreas.map((area, idx) => (
              <span key={area} className="inline-flex items-center gap-2.5">
                <span>{area}</span>
                {idx < partner.focusAreas.length - 1 && (
                  <span aria-hidden="true" className="text-[#D9A15B]">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
