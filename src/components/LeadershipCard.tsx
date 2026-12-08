import type {PartnerProfile} from '../data/firmData';

interface LeadershipCardProps {
  partner: PartnerProfile;
  variant?: 'dark' | 'light';
}

export function LeadershipCard({partner, variant = 'light'}: LeadershipCardProps) {
  const isDark = variant === 'dark';

  return (
    <article
      className={`group flex flex-col rounded-lg overflow-hidden border transition-all duration-200 h-full ${
        isDark
          ? 'bg-gradient-to-b from-[#17263D] to-[#111C2E] border-[#C49D52]/35 hover:border-[#C49D52]/80 text-[#FAF8F3] shadow-[0_22px_48px_-22px_rgba(0,0,0,0.6)]'
          : 'bg-[#FDFCF9] border-[#E6DFD1] hover:border-[#C49D52] text-[#131F33] shadow-[0_14px_34px_-18px_rgba(19,31,51,0.12)]'
      }`}
    >
      {/* Top Studio Portrait Header with Warm Travertine Backdrop */}
      <div className="relative bg-gradient-to-b from-[#F5F0E6] via-[#EFE8DA] to-[#E6DCC8] px-6 pt-9 pb-7 flex flex-col items-center justify-center border-b border-[#C49D52]/30 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-fluted-alabaster opacity-70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 border border-[#C49D52]/30 rounded-md"
        />

        <div className="relative z-10 h-40 w-40 sm:h-44 sm:w-44 rounded-full overflow-hidden bg-white ring-2 ring-[#C49D52]/80 ring-offset-4 ring-offset-[#EFE8DA] p-1 shadow-[0_14px_30px_-12px_rgba(19,31,51,0.28)]">
          <div className="h-full w-full rounded-full overflow-hidden bg-[#FAF8F3]">
            <img
              src={partner.photo}
              alt={partner.photoAlt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </div>
        </div>
      </div>

      {/* Engraved Nameplate Band */}
      <div className="bg-[#FAF8F3] text-[#131F33] px-6 py-4 text-center border-b border-[#E6DFD1]">
        <h3 className="font-display text-2xl font-semibold tracking-tight">{partner.name}</h3>
        <div className="mt-1.5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#A88038]">
          <span>{partner.role}</span>
          <span aria-hidden="true" className="h-1 w-1 rotate-45 bg-[#C49D52]" />
          <span className="tabular-nums">
            {partner.credentials} · Qualified {partner.qualifiedYear}
          </span>
        </div>
      </div>

      {/* Biography & Practice Focus */}
      <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
        <p
          className={`text-[14.5px] leading-[1.72] ${
            isDark ? 'text-[#E2E8F0]' : 'text-[#4A5568]'
          }`}
        >
          {partner.biography}
        </p>

        <div
          className={`mt-6 pt-5 border-t ${
            isDark ? 'border-[#C49D52]/20' : 'border-[#EAE3D5]'
          }`}
        >
          <div
            className={`text-[11px] font-semibold tracking-[0.16em] uppercase mb-3 ${
              isDark ? 'text-[#D6B572]' : 'text-[#A88038]'
            }`}
          >
            Core Practice Focus
          </div>
          <div className="flex flex-wrap gap-2">
            {partner.focusAreas.map((area) => (
              <span
                key={area}
                className={`inline-flex items-center rounded-md px-2.5 py-1 text-[12px] font-medium border ${
                  isDark
                    ? 'bg-[#131F33]/80 border-[#C49D52]/30 text-[#E2E8F0]'
                    : 'bg-[#FAF8F3] border-[#E6DFD1] text-[#131F33]'
                }`}
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
