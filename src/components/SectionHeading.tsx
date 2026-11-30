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
          className={`h-px w-8 ${isDark ? 'bg-[#D9A15B]' : 'bg-[#B97843]'}`}
        />
        <span
          className={`text-xs font-semibold tracking-[0.16em] uppercase ${
            isDark ? 'text-[#D9A15B]' : 'text-[#B97843]'
          }`}
        >
          {kicker}
        </span>
      </div>
      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.15] tracking-tight ${
          isDark ? 'text-white' : 'text-[#07172D]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base sm:text-[1.0625rem] leading-[1.65] max-w-2xl ${
            isDark ? 'text-[#CBD5E1]' : 'text-[#334155]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
