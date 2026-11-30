import {ArrowRight, Menu, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import type {RoutePath} from '../lib/router';

interface NavbarProps {
  currentPath: RoutePath;
  onNavigate: (path: RoutePath) => void;
}

const NAV_ITEMS: {label: string; path: RoutePath}[] = [
  {label: 'Home', path: '/'},
  {label: 'About', path: '/about'},
  {label: 'Services', path: '/services'},
  {label: 'Industries', path: '/industries'},
  {label: 'Leadership', path: '/leadership'},
  {label: 'Contact', path: '/contact'},
];

export function Navbar({currentPath, onNavigate}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (path: RoutePath) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 border-b border-[#D9A15B]/35 ${
        scrolled ? 'bg-[#07172D]/95 backdrop-blur-md shadow-lg shadow-[#07172D]/20' : 'bg-[#07172D]'
      }`}
    >
      <div className="mx-auto flex h-16 lg:h-[78px] max-w-[1380px] items-center justify-between gap-6 lg:gap-8 px-4 sm:px-6 lg:px-10">
        {/* Zone 1: Editorial JKA Monogram + Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="flex items-center gap-3.5 whitespace-nowrap shrink-0 group"
          aria-label="Jitender Khushi and Associates Home"
        >
          <svg
            width="52"
            height="34"
            viewBox="0 0 72 44"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
          >
            <text
              x="2"
              y="33"
              fill="#FFFFFF"
              fontFamily="Playfair Display, Georgia, serif"
              fontSize="30"
              fontWeight="600"
              letterSpacing="-2"
            >
              JK
            </text>
            <text
              x="39"
              y="33"
              fill="#D9A15B"
              fontFamily="Playfair Display, Georgia, serif"
              fontSize="30"
              fontWeight="600"
            >
              A
            </text>
            <path
              d="M6 36.5C22 33 44 26 66 15"
              stroke="#D9A15B"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>

          <span aria-hidden="true" className="hidden sm:block h-7 w-px bg-white/25" />

          <span className="hidden sm:flex flex-col leading-none">
            <span className="font-display text-[17px] font-medium tracking-tight text-white group-hover:text-[#D9A15B] transition-colors whitespace-nowrap">
              Jitender Khushi and Associates
            </span>
            <span className="mt-1 text-[9.5px] font-medium tracking-[0.26em] uppercase text-[#CBD5E1] whitespace-nowrap">
              Chartered Accountants
            </span>
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-[14px] font-medium"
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
                  isActive ? 'text-[#D9A15B]' : 'text-[#E2E8F0] hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#D9A15B] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Gold CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/contact');
            }}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#D9A15B] px-5 py-2.5 text-[13px] font-semibold text-[#07172D] hover:bg-[#e5b574] transition-colors duration-200 whitespace-nowrap shrink-0 shadow-sm"
          >
            <span>Schedule a Consultation</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#D9A15B]/45 text-white hover:bg-[#102744] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#07172D] border-t border-[#D9A15B]/25 px-4 py-5">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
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
                  className={`flex items-center justify-between px-3 py-3 text-base font-medium rounded-md transition-colors min-h-[44px] ${
                    isActive
                      ? 'bg-[#102744] text-[#D9A15B]'
                      : 'text-white hover:bg-[#102744]/60'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-4 bg-[#D9A15B]" aria-hidden="true" />
                  )}
                </a>
              );
            })}
            <div className="pt-4 mt-3 border-t border-white/10">
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('/contact');
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#D9A15B] px-5 py-3 text-sm font-semibold text-[#07172D] min-h-[44px]"
              >
                <span>Schedule a Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
