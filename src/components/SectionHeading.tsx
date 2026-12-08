interface SectionHeadingProps {
  kicker: string;
  title: string;
  description?: string;
  theme?: 'light' | 'dark';
  align?: 'left' | 'center';
}

export function SectionHeading({
  kicker,
  title,
  description,
  theme = 'light',
  align = 'left',
}: SectionHeadingProps) {
  const isDark = theme === 'dark';
  const alignClasses =
    align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col max-w-3xl ${alignClasses}`}>
      <div className="flex items-center gap-3 mb-3">
        <span
          aria-hidden="true"
          className={`h-px w-8 ${isDark ? 'bg-[#C49D52]' : 'bg-[#C49D52]'}`}
        />
        <span
          className={`text-[11px] font-semibold tracking-[0.2em] uppercase ${
            isDark ? 'text-[#D6B572]' : 'text-[#A88038]'
          }`}
        >
          {kicker}
        </span>
        {align === 'center' && (
          <span aria-hidden="true" className="h-px w-8 bg-[#C49D52]" />
        )}
      </div>
      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-medium leading-[1.15] tracking-tight ${
          isDark ? 'text-[#FAF8F3]' : 'text-[#131F33]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base sm:text-[1.0625rem] leading-[1.68] max-w-2xl ${
            isDark ? 'text-[#CBD5E1]' : 'text-[#4A5568]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
