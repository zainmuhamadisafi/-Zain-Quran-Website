import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import type { HeroConfig } from '../types/content';
import { GoldDivider } from './IslamicOrnament';
import { useParallaxOffset } from './ScrollReveal';

interface HeroSliderProps {
  hero: HeroConfig;
  tagline: string;
  youtubeChannelUrl: string;
  onExploreVideos?: () => void;
}

export function HeroSlider({
  hero,
  tagline,
  youtubeChannelUrl,
  onExploreVideos,
}: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedSlides, setFailedSlides] = useState<Record<string, boolean>>({});
  const slideCount = hero.slides.length;
  const { ref: parallaxRef, offset: parallaxY } = useParallaxOffset(0.14, 56);

  const goToSlide = useCallback(
    (nextIndex: number) => {
      setActiveIndex((nextIndex + slideCount) % slideCount);
    },
    [slideCount],
  );

  // Automatic transition controlled by hero.autoSlideIntervalMs (3,000 ms).
  // Resetting the timer when the user manually changes slides prevents abrupt jumps.
  useEffect(() => {
    if (slideCount <= 1) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slideCount);
    }, hero.autoSlideIntervalMs);

    return () => window.clearInterval(timer);
  }, [activeIndex, hero.autoSlideIntervalMs, slideCount]);

  return (
    <section
      ref={parallaxRef}
      id="home"
      aria-label="Featured showcase"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[#040c09] pt-16 sm:pt-[72px]"
    >
      {/* Background Slide Layers with Smooth Fade Transitions & Subtle Parallax */}
      <div
        className="absolute -inset-y-14 inset-x-0 will-change-transform"
        style={{ transform: `translate3d(0, ${parallaxY}px, 0)` }}
      >
        {hero.slides.map((slide, index) => {
          const isActive = index === activeIndex;
          const isFailed = Boolean(failedSlides[slide.id]);

          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`hero-slide-layer absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive ? 'z-10 opacity-100' : 'z-0 opacity-0 pointer-events-none'
              }`}
            >
              {isFailed ? (
                <div className="islamic-lattice h-full w-full bg-gradient-to-br from-[#062119] via-[#040c09] to-[#0a3427]" />
              ) : (
                <img
                  src={slide.imageUrl}
                  alt={slide.alt}
                  referrerPolicy="no-referrer"
                  loading={index === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  style={{ objectPosition: slide.imagePosition ?? 'center center' }}
                  onError={() =>
                    setFailedSlides((prev) => ({ ...prev, [slide.id]: true }))
                  }
                  className={`h-full w-full object-cover ${isActive ? 'hero-ken-burns' : ''}`}
                />
              )}
            </div>
          );
        })}

        {/* Measured multi-stop scrim guaranteeing crisp text contrast over every slide */}
        <div
          className="absolute inset-0 z-20 bg-gradient-to-b from-[#040c09]/70 via-[#040c09]/52 to-[#040c09]/92"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 z-20 bg-gradient-to-r from-[#040c09]/75 via-[#062119]/25 to-[#040c09]/65"
          aria-hidden="true"
        />
        <div
          className="islamic-lattice-subtle pointer-events-none absolute inset-0 z-20 opacity-70"
          aria-hidden="true"
        />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-30 mx-auto flex w-full max-w-5xl flex-col items-center px-5 py-20 text-center sm:px-8 sm:py-24 lg:py-28">
        <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#e7cb6d] sm:text-[13px]">
          {tagline}
        </p>

        <GoldDivider align="center" className="my-5 sm:my-6" />

        <div
          key={hero.slides[activeIndex]?.id}
          className="hero-copy-fade flex flex-col items-center"
        >
          <h1 className="max-w-4xl font-display text-[clamp(2.5rem,5.4vw,4.75rem)] font-semibold leading-[1.08] tracking-[0.01em] text-[#e7cb6d] drop-shadow-[0_2px_20px_rgba(0,0,0,0.65)]">
            {hero.slides[activeIndex]?.heading ?? hero.heading}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#ece6d9] sm:text-lg sm:leading-8">
            {hero.slides[activeIndex]?.description ?? hero.description}
          </p>
        </div>

        <div className="mt-10 flex w-full max-w-md flex-col items-stretch justify-center gap-3.5 sm:max-w-none sm:flex-row sm:items-center sm:gap-5">
          <a
            href={hero.primaryCtaHref}
            onClick={(event) => {
              if (onExploreVideos) {
                event.preventDefault();
                onExploreVideos();
              }
            }}
            className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-sm bg-[#d4af37] px-8 py-3.5 text-sm font-semibold tracking-[0.08em] uppercase text-[#040c09] transition-colors duration-200 hover:bg-[#e7cb6d] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e7cb6d] focus-visible:ring-offset-2 focus-visible:ring-offset-[#040c09]"
          >
            <Play className="h-4 w-4 fill-current" aria-hidden="true" />
            <span>{hero.primaryCtaLabel}</span>
          </a>

          <a
            href={youtubeChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center rounded-sm border border-[#d4af37]/70 bg-[#040c09]/50 px-8 py-3.5 text-sm font-semibold tracking-[0.08em] uppercase text-[#f5f0e6] backdrop-blur-xs transition-colors duration-200 hover:border-[#e7cb6d] hover:bg-[#0a3427]/75 hover:text-[#e7cb6d] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#040c09]"
          >
            {hero.slides[activeIndex]?.secondaryCtaLabel ?? hero.secondaryCtaLabel}
          </a>
        </div>
      </div>

      {/* Previous / Next Desktop Slide Controls */}
      <button
        type="button"
        onClick={() => goToSlide(activeIndex - 1)}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 z-30 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#d4af37]/30 bg-[#040c09]/45 text-[#f5f0e6] backdrop-blur-xs transition-colors hover:border-[#d4af37] hover:text-[#e7cb6d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] lg:inline-flex"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={() => goToSlide(activeIndex + 1)}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 z-30 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#d4af37]/30 bg-[#040c09]/45 text-[#f5f0e6] backdrop-blur-xs transition-colors hover:border-[#d4af37] hover:text-[#e7cb6d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] lg:inline-flex"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Bottom Slide Indicator Dots & Scene Name */}
      <div className="absolute inset-x-0 bottom-7 z-30 flex flex-col items-center gap-3 px-4 sm:bottom-9">
        <div
          className="flex items-center gap-3"
          role="tablist"
          aria-label="Hero banner slides"
        >
          {hero.slides.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show slide ${index + 1}: ${slide.locationLabel}`}
                onClick={() => goToSlide(index)}
                className="group flex h-8 items-center justify-center px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-9 bg-[#d4af37]'
                      : 'w-2 bg-[#f5f0e6]/45 group-hover:bg-[#e7cb6d]/80'
                  }`}
                />
              </button>
            );
          })}
        </div>
        <p className="text-xs tracking-[0.14em] text-[#dfd8c8]/80">
          <span>{hero.slides[activeIndex]?.locationLabel}</span>
          <span className="mx-2 text-[#d4af37]/60" aria-hidden="true">
            ·
          </span>
          <span className="tabular-nums">
            {String(activeIndex + 1).padStart(2, '0')} /{' '}
            {String(slideCount).padStart(2, '0')}
          </span>
        </p>
      </div>
    </section>
  );
}
