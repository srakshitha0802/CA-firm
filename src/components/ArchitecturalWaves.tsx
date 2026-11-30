interface WaveDividerProps {
  fromColor: string;
  toColor: string;
  flip?: boolean;
  className?: string;
}

/**
 * Multi-layered organic S-curve wave transition accented with delicate champagne-gold
 * hairline threads, echoing luxury financial guilloché engraving.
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
        viewBox="0 0 1440 110"
        fill="none"
        preserveAspectRatio="none"
        className={`block w-full h-12 sm:h-16 lg:h-20 ${flip ? '-scale-x-100' : ''}`}
      >
        {/* Soft translucent intermediate ribbon */}
        <path
          d="M0,48 C280,104 540,8 880,58 C1140,96 1310,64 1440,34 L1440,110 L0,110 Z"
          fill={toColor}
          fillOpacity="0.38"
        />
        {/* Primary wave body */}
        <path
          d="M0,68 C320,14 620,104 960,52 C1180,18 1330,44 1440,64 L1440,110 L0,110 Z"
          fill={toColor}
        />
        {/* Crisp champagne-gold engraved contour threads */}
        <path
          d="M0,68 C320,14 620,104 960,52 C1180,18 1330,44 1440,64"
          stroke="#D9A15B"
          strokeWidth="1.25"
          strokeOpacity="0.55"
        />
        <path
          d="M0,48 C280,104 540,8 880,58 C1140,96 1310,64 1440,34"
          stroke="#D9A15B"
          strokeWidth="0.75"
          strokeOpacity="0.28"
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
 * Multi-strand flowing wavy Bezier ribbons for subtle luxury background depth.
 */
export function GuillocheBackdrop({
  variant = 'ivory',
  className = '',
}: GuillocheBackdropProps) {
  if (variant === 'hero') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 680"
        fill="none"
        preserveAspectRatio="none"
        className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
      >
        <defs>
          <linearGradient id="jka-gold-sweep" x1="0" y1="680" x2="1000" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D9A15B" stopOpacity="0.06" />
            <stop offset="45%" stopColor="#D9A15B" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#D9A15B" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="jka-navy-ribbon" x1="0" y1="500" x2="860" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#102744" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#D9A15B" stopOpacity="0.06" />
          </linearGradient>
        </defs>

        {/* Translucent sweeping architectural navy wave */}
        <path
          d="M-120 690 C180 570 460 400 720 -40 L-120 -40 Z"
          fill="url(#jka-navy-ribbon)"
          fillOpacity="0.45"
        />

        {/* Parallel flowing gold guilloché strands */}
        {[0, 14, 28, 42].map((offset, idx) => (
          <path
            key={offset}
            d={`M-100 ${620 + offset} C260 ${540 + offset * 0.7} 560 ${350 + offset * 0.4} ${790 + offset * 1.4} -40`}
            stroke="url(#jka-gold-sweep)"
            strokeWidth={idx === 0 ? '1.35' : '0.85'}
            strokeOpacity={0.75 - idx * 0.16}
          />
        ))}

        {/* Bottom-right flowing harmonic arcs */}
        {[0, 16, 32].map((offset, idx) => (
          <path
            key={`br-${offset}`}
            d={`M980 ${690 + offset} C1160 ${590 + offset * 0.6} 1310 ${490 + offset * 0.4} 1520 ${410 + offset}`}
            stroke="#D9A15B"
            strokeWidth="0.95"
            strokeOpacity={0.34 - idx * 0.08}
          />
        ))}
      </svg>
    );
  }

  if (variant === 'navy') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 720"
        fill="none"
        preserveAspectRatio="none"
        className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
      >
        <path
          d="M-80 120 C320 10 640 220 1020 110 C1240 46 1380 80 1520 140 L1520 0 L-80 0 Z"
          fill="#102744"
          fillOpacity="0.48"
        />
        {[0, 15, 30].map((offset, idx) => (
          <path
            key={`top-${offset}`}
            d={`M-80 ${120 + offset} C320 ${10 + offset} 640 ${220 + offset} 1020 ${110 + offset} C1240 ${46 + offset} 1380 ${80 + offset} 1520 ${140 + offset}`}
            stroke="#D9A15B"
            strokeWidth={idx === 0 ? '1.15' : '0.75'}
            strokeOpacity={0.38 - idx * 0.1}
          />
        ))}

        {[0, 18, 36].map((offset, idx) => (
          <path
            key={`bot-${offset}`}
            d={`M-80 ${620 + offset} C360 ${510 + offset} 760 ${690 + offset} 1180 ${580 + offset} C1330 ${540 + offset} 1440 ${560 + offset} 1520 ${590 + offset}`}
            stroke="#D9A15B"
            strokeWidth={idx === 0 ? '1.15' : '0.75'}
            strokeOpacity={0.32 - idx * 0.08}
          />
        ))}
      </svg>
    );
  }

  if (variant === 'footer') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 340"
        fill="none"
        preserveAspectRatio="none"
        className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
      >
        {[0, 16, 32].map((offset, idx) => (
          <path
            key={offset}
            d={`M-80 ${310 + offset} C340 ${240 + offset * 0.6} 680 ${130 + offset * 0.4} 1520 ${20 + offset}`}
            stroke="#D9A15B"
            strokeWidth="0.95"
            strokeOpacity={0.28 - idx * 0.07}
          />
        ))}
      </svg>
    );
  }

  // Default: warm ivory flowing contour ribbons
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 600"
      fill="none"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
    >
      {/* Left flowing ivory silk wave */}
      <path
        d="M-120 180 C160 40 340 280 560 120 C680 30 780 10 920 -40 L-120 -40 Z"
        fill="#EFE6D8"
        fillOpacity="0.55"
      />
      {[0, 14, 28].map((offset, idx) => (
        <path
          key={`l-${offset}`}
          d={`M-120 ${180 + offset} C160 ${40 + offset} 340 ${280 + offset} 560 ${120 + offset} C680 ${30 + offset} 780 ${10 + offset} 920 ${-40 + offset}`}
          stroke="#D9A15B"
          strokeWidth={idx === 0 ? '1.15' : '0.75'}
          strokeOpacity={0.42 - idx * 0.11}
        />
      ))}

      {/* Right flowing champagne contour wave */}
      {[0, 16, 32].map((offset, idx) => (
        <path
          key={`r-${offset}`}
          d={`M880 ${620 + offset} C1060 ${480 + offset} 1230 ${560 + offset} 1520 ${360 + offset}`}
          stroke="#B97843"
          strokeWidth={idx === 0 ? '1.1' : '0.75'}
          strokeOpacity={0.28 - idx * 0.07}
        />
      ))}
    </svg>
  );
}
