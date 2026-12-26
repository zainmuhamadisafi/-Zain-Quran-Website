import { ExternalLink } from 'lucide-react';
import type { BrandConfig, NavigationLink } from '../types/content';
import { BrandLogo } from './IslamicOrnament';

interface FooterProps {
  brand: BrandConfig;
  navigation: NavigationLink[];
  onNavigateSection?: (href: string) => void;
}

export function Footer({ brand, navigation, onNavigateSection }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#d4af37]/25 bg-[#051812] text-[#dfd8c8]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          {/* Brand Identity */}
          <div className="flex items-center gap-3.5">
            <BrandLogo
              src={brand.logoUrl}
              alt={brand.logoAlt}
              sizeClassName="h-12 w-12"
            />
            <div>
              <p className="font-display text-2xl font-semibold tracking-wide text-[#f5f0e6]">
                {brand.name}
              </p>
              <p className="mt-0.5 text-xs tracking-[0.12em] text-[#d4af37]/90">
                {brand.tagline}
              </p>
            </div>
          </div>

          {/* Navigation Mirror */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm"
          >
            {navigation.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(event) => {
                  if (onNavigateSection) {
                    event.preventDefault();
                    onNavigateSection(link.href);
                  }
                }}
                className="text-[#c8c1b2] transition-colors hover:text-[#e7cb6d] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* YouTube Channel Link */}
          <a
            href={brand.youtubeChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-[#d4af37]/45 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#e7cb6d] transition-colors hover:border-[#d4af37] hover:bg-[#d4af37] hover:text-[#040c09] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]"
          >
            <span>YouTube Channel</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#d4af37]/15 pt-6 text-xs text-[#c8c1b2] sm:flex-row sm:items-center">
          <p>
            &copy; <span className="tabular-nums">{currentYear}</span>{' '}
            {brand.name}. All rights reserved.
          </p>
          <a
            href={brand.youtubeChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#e7cb6d]"
          >
            {brand.youtubeHandle}
          </a>
        </div>
      </div>
    </footer>
  );
}
