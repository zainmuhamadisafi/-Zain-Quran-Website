import { useState } from 'react';

interface BrandLogoProps {
  src: string;
  alt: string;
  sizeClassName?: string;
}

export function BrandLogo({
  src,
  alt,
  sizeClassName = 'h-10 w-10',
}: BrandLogoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className={`${sizeClassName} inline-flex shrink-0 items-center justify-center rounded-full border border-[#d4af37]/60 bg-[#062119] text-[#d4af37]`}
        aria-label={alt}
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9L12 2Z" />
          <circle cx="12" cy="12" r="2.2" />
        </svg>
      </span>
    );
  }

  return (
    <span
      className={`${sizeClassName} inline-flex shrink-0 overflow-hidden rounded-full bg-[#062119] ring-1 ring-[#d4af37]/65`}
    >
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full scale-[1.04] object-cover object-center"
      />
    </span>
  );
}

interface GoldDividerProps {
  align?: 'center' | 'left';
  className?: string;
}

export function GoldDivider({
  align = 'center',
  className = '',
}: GoldDividerProps) {
  return (
    <div
      className={`flex items-center gap-3 ${align === 'center' ? 'justify-center' : 'justify-start'} ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#d4af37]/70 sm:w-20" />
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 shrink-0 text-[#d4af37]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
      >
        <rect x="6" y="6" width="12" height="12" />
        <rect x="6" y="6" width="12" height="12" transform="rotate(45 12 12)" />
        <circle cx="12" cy="12" r="1.4" fill="currentColor" />
      </svg>
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#d4af37]/70 sm:w-20" />
    </div>
  );
}
