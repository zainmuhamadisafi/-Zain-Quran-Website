import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { BrandConfig, NavigationLink } from '../types/content';
import { BrandLogo } from './IslamicOrnament';

interface HeaderProps {
  brand: BrandConfig;
  navigation: NavigationLink[];
  onNavigateSection?: (href: string) => void;
}

export function Header({ brand, navigation, onNavigateSection }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    setMenuOpen(false);
    if (onNavigateSection) {
      event.preventDefault();
      onNavigateSection(href);
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || menuOpen
          ? 'border-b border-[#d4af37]/20 bg-[#040c09]/95 backdrop-blur-md'
          : 'border-b border-[#d4af37]/10 bg-gradient-to-b from-[#040c09]/85 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:h-[72px] sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand mark and single-line channel name */}
        <a
          href="#home"
          onClick={(event) => handleLinkClick(event, '#home')}
          className="group flex min-w-0 shrink-0 items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#040c09]"
        >
          <BrandLogo
            src={brand.logoUrl}
            alt={brand.logoAlt}
            sizeClassName="h-9 w-9 sm:h-10 sm:w-10 transition-transform duration-300 group-hover:scale-105"
          />
          <span className="truncate font-display text-xl font-semibold tracking-wide text-[#f5f0e6] whitespace-nowrap sm:text-[23px]">
            {brand.name}
          </span>
        </a>

        {/* Zone 2: Desktop single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex lg:gap-9"
        >
          {navigation.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={(event) => handleLinkClick(event, link.href)}
              className="relative py-1 text-sm font-medium tracking-wide text-[#dfd8c8] transition-colors duration-200 hover:text-[#e7cb6d] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#d4af37] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Subscribe CTA + Mobile menu toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href={brand.youtubeChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center justify-center rounded-sm bg-[#d4af37] px-5 py-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#040c09] transition-colors duration-200 hover:bg-[#e7cb6d] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e7cb6d] focus-visible:ring-offset-2 focus-visible:ring-offset-[#040c09] sm:inline-flex"
          >
            Subscribe
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#d4af37]/30 text-[#f5f0e6] transition-colors hover:border-[#d4af37] hover:text-[#e7cb6d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#d4af37]/15 bg-[#05120e] px-4 pb-6 pt-4 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {navigation.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(event) => handleLinkClick(event, link.href)}
                className="flex min-h-11 items-center border-b border-[#d4af37]/10 py-3 text-base font-medium text-[#f5f0e6] transition-colors hover:text-[#e7cb6d]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={brand.youtubeChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-5 inline-flex min-h-11 items-center justify-center rounded-sm bg-[#d4af37] px-6 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-[#040c09] transition-colors hover:bg-[#e7cb6d]"
            >
              Subscribe on YouTube
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
