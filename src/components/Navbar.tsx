import {ArrowRight, ChevronDown, MapPin, Menu, Phone, Shield, X} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {FIRM_INFO} from '../data/firmData';
import type {RoutePath} from '../lib/router';

interface NavbarProps {
  currentPath: RoutePath;
  onNavigate: (path: RoutePath) => void;
}

const NAV_ITEMS: {label: string; path: RoutePath}[] = [
  {label: 'Services', path: '/services'},
  {label: 'Industries', path: '/industries'},
  {label: 'About Us', path: '/about'},
  {label: 'Leadership', path: '/leadership'},
  {label: 'Contact', path: '/contact'},
];

export function BrandEmblem({className = 'w-9 h-9'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Outer faceted hexagon */}
      <polygon
        points="22,3 38,12 38,32 22,41 6,32 6,12"
        stroke="#C49D52"
        strokeWidth="1.35"
        fill="none"
      />
      {/* Inner rotated diamond facets */}
      <polygon
        points="22,8 33,22 22,36 11,22"
        stroke="#C49D52"
        strokeWidth="1"
        strokeOpacity="0.7"
        fill="none"
      />
      {/* Architectural vertical & horizontal precision axes */}
      <line x1="22" y1="8" x2="22" y2="36" stroke="#C49D52" strokeWidth="0.9" strokeOpacity="0.65" />
      <line x1="11" y1="22" x2="33" y2="22" stroke="#C49D52" strokeWidth="0.9" strokeOpacity="0.45" />
      <circle cx="22" cy="22" r="2.2" fill="#C49D52" />
    </svg>
  );
}

export function Navbar({currentPath, onNavigate}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [officePopoverOpen, setOfficePopoverOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!officePopoverOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setOfficePopoverOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOfficePopoverOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [officePopoverOpen]);

  const handleLinkClick = (path: RoutePath) => {
    setMobileOpen(false);
    setOfficePopoverOpen(false);
    onNavigate(path);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 border-b ${
        scrolled
          ? 'bg-[#FAF8F3]/95 backdrop-blur-md border-[#E0D7C5] shadow-[0_6px_24px_-14px_rgba(19,31,51,0.16)]'
          : 'bg-[#FAF8F3]/92 backdrop-blur-sm border-[#E6DFD1]'
      }`}
    >
      <div className="mx-auto flex h-[68px] lg:h-[78px] max-w-[1380px] items-center justify-between gap-4 lg:gap-8 px-4 sm:px-6 lg:px-10">
        {/* Zone 1: Geometric Gold Emblem + Crisp Editorial Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 group"
          aria-label="Jitender Khushi and Associates Home"
        >
          <BrandEmblem className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 transition-transform duration-300 group-hover:scale-[1.03]" />

          <span className="flex flex-col leading-none">
            <span className="font-display text-[15px] sm:text-[17px] font-semibold tracking-[0.04em] uppercase text-[#131F33] group-hover:text-[#A88038] transition-colors whitespace-nowrap">
              Jitender Khushi &amp; Associates
            </span>
            <span className="mt-1 text-[9.5px] font-semibold tracking-[0.22em] uppercase text-[#A88038] whitespace-nowrap">
              Chartered Accountants · Est. {FIRM_INFO.establishedYear}
            </span>
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Editorial Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 xl:gap-8 text-[14px] font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPath === item.path;
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.path);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'text-[#131F33] font-semibold'
                    : 'text-[#4A5568] hover:text-[#131F33]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#C49D52] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Quick Chennai Office Popover + Ink-Navy CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <div ref={popoverRef} className="relative hidden md:block">
            <button
              type="button"
              onClick={() => setOfficePopoverOpen((prev) => !prev)}
              aria-expanded={officePopoverOpen}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#DED5C3] bg-white/80 hover:bg-white hover:border-[#C49D52] px-3 py-2 text-xs font-semibold text-[#131F33] transition-colors cursor-pointer whitespace-nowrap min-h-[38px]"
            >
              <Shield className="w-3.5 h-3.5 text-[#A88038]" aria-hidden="true" />
              <span>IN · CHENNAI</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#6E7787] transition-transform duration-200 ${
                  officePopoverOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {officePopoverOpen && (
              <div className="absolute right-0 mt-2.5 w-72 rounded-lg border border-[#DED5C3] bg-[#FDFCF9] p-4 shadow-[0_20px_44px_-16px_rgba(19,31,51,0.22)] z-50">
                <div className="text-[10.5px] font-semibold tracking-[0.18em] uppercase text-[#A88038]">
                  Chennai Practice Desk
                </div>
                <div className="mt-1.5 flex items-start gap-2 text-xs text-[#4A5568]">
                  <MapPin className="w-3.5 h-3.5 text-[#A88038] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{FIRM_INFO.address.full}</span>
                </div>
                <div className="mt-3 pt-3 border-t border-[#E6DFD1] space-y-1.5">
                  {FIRM_INFO.phones.map((phone) => (
                    <a
                      key={phone.raw}
                      href={`tel:+91${phone.raw}`}
                      className="flex items-center gap-2 text-xs font-semibold text-[#131F33] hover:text-[#A88038] transition-colors tabular-nums"
                    >
                      <Phone className="w-3 h-3 text-[#C49D52]" aria-hidden="true" />
                      <span>+91 {phone.display}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/contact');
            }}
            className="hidden sm:inline-flex items-center gap-2 rounded-md bg-[#131F33] px-5 py-2.5 text-[13px] font-semibold text-[#FAF8F3] hover:bg-[#1B2B44] transition-all duration-200 whitespace-nowrap shrink-0 shadow-[0_8px_20px_-8px_rgba(19,31,51,0.5)] min-h-[40px]"
          >
            <span>Schedule Consultation</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#DED5C3] bg-white text-[#131F33] hover:border-[#C49D52] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FAF8F3] border-t border-[#E6DFD1] px-4 py-5 shadow-lg">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {[
              {label: 'Home', path: '/' as RoutePath},
              ...NAV_ITEMS,
            ].map((item) => {
              const isActive = currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.path);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center justify-between px-3.5 py-3 text-base font-medium rounded-md transition-colors min-h-[44px] ${
                    isActive
                      ? 'bg-[#F3EFE6] text-[#131F33] font-semibold border-l-2 border-[#C49D52]'
                      : 'text-[#4A5568] hover:bg-[#F3EFE6]/60 hover:text-[#131F33]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rotate-45 bg-[#C49D52]" aria-hidden="true" />
                  )}
                </a>
              );
            })}
            <div className="pt-4 mt-3 border-t border-[#E6DFD1]">
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('/contact');
                }}
                className="flex w-full items-center justify-center gap-2 rounded-md bg-[#131F33] px-5 py-3 text-sm font-semibold text-[#FAF8F3] min-h-[44px]"
              >
                <span>Schedule Consultation</span>
                <ArrowRight className="w-4 h-4 text-[#C49D52]" aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
