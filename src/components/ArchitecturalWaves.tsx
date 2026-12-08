interface ArchitecturalDividerProps {
  backgroundColor?: string;
  className?: string;
}

/**
 * Refined architectural hairline divider with centered champagne-brass diamond motif.
 */
export function ArchitecturalDivider({
  backgroundColor = 'transparent',
  className = '',
}: ArchitecturalDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`w-full py-1 select-none ${className}`}
      style={{backgroundColor}}
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 flex items-center gap-4">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C49D52]/35 to-[#C49D52]/55" />
        <span className="h-1.5 w-1.5 rotate-45 border border-[#C49D52]/80 bg-[#FAF8F3]" />
        <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#C49D52]/35 to-[#C49D52]/55" />
      </div>
    </div>
  );
}

interface WaveDividerProps {
  fromColor: string;
  toColor: string;
  flip?: boolean;
  className?: string;
}

/**
 * Subtle chamfered architectural band transition with champagne-gold hairline accent.
 */
export function WaveDivider({
  fromColor,
  toColor,
  flip = false,
  className = '',
}: WaveDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden leading-none select-none ${className}`}
      style={{backgroundColor: fromColor}}
    >
      <svg
        viewBox="0 0 1440 44"
        fill="none"
        preserveAspectRatio="none"
        className={`block w-full h-6 sm:h-8 lg:h-10 ${flip ? '-scale-x-100' : ''}`}
      >
        <path
          d="M0,26 C380,4 1060,42 1440,14 L1440,44 L0,44 Z"
          fill={toColor}
        />
        <path
          d="M0,26 C380,4 1060,42 1440,14"
          stroke="#C49D52"
          strokeWidth="1"
          strokeOpacity="0.45"
        />
      </svg>
    </div>
  );
}

interface GuillocheBackdropProps {
  variant?: 'hero' | 'ivory' | 'navy' | 'footer';
  className?: string;
}

/**
 * Delicate champagne-gold architectural contour lines for depth without visual noise.
 */
export function GuillocheBackdrop({
  variant = 'ivory',
  className = '',
}: GuillocheBackdropProps) {
  if (variant === 'navy' || variant === 'footer') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 420"
        fill="none"
        preserveAspectRatio="none"
        className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
      >
        {[0, 18, 36].map((offset, idx) => (
          <path
            key={offset}
            d={`M-80 ${380 + offset} C360 ${290 + offset * 0.6} 760 ${170 + offset * 0.4} 1520 ${40 + offset}`}
            stroke="#C49D52"
            strokeWidth={idx === 0 ? '1' : '0.7'}
            strokeOpacity={0.24 - idx * 0.06}
          />
        ))}
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 600"
      fill="none"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
    >
      {[0, 16, 32].map((offset, idx) => (
        <path
          key={`l-${offset}`}
          d={`M-100 ${160 + offset} C220 ${60 + offset} 440 ${240 + offset} 760 ${90 + offset}`}
          stroke="#C49D52"
          strokeWidth={idx === 0 ? '1' : '0.7'}
          strokeOpacity={0.22 - idx * 0.06}
        />
      ))}
      {[0, 18, 36].map((offset, idx) => (
        <path
          key={`r-${offset}`}
          d={`M740 ${560 + offset} C980 ${440 + offset} 1220 ${510 + offset} 1520 ${330 + offset}`}
          stroke="#A88038"
          strokeWidth={idx === 0 ? '0.95' : '0.65'}
          strokeOpacity={0.18 - idx * 0.05}
        />
      ))}
    </svg>
  );
}
