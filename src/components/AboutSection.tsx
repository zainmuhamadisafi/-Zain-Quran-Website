import { useState } from 'react';
import type { AboutSectionConfig } from '../types/content';
import { GoldDivider } from './IslamicOrnament';
import { ScrollReveal, useParallaxOffset } from './ScrollReveal';

interface AboutSectionProps {
  about: AboutSectionConfig;
}

export function AboutSection({ about }: AboutSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const { ref: imgParallaxRef, offset: imgOffset } = useParallaxOffset(0.09, 28);

  return (
    <section
      id="about"
      ref={imgParallaxRef}
      aria-labelledby="about-heading"
      className="relative scroll-mt-16 overflow-x-clip bg-[#05100c] py-20 sm:scroll-mt-[72px] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Sanctuary Photography entering from the left with subtle parallax */}
          <ScrollReveal
            variant="left"
            className="relative overflow-hidden rounded-sm border border-[#d4af37]/25 bg-[#062119] lg:col-span-5"
          >
            {imageFailed ? (
              <div className="islamic-lattice flex aspect-[4/3] h-full min-h-[320px] w-full items-center justify-center bg-gradient-to-br from-[#0a3427] via-[#062119] to-[#040c09] p-8 text-center">
                <p className="font-display text-2xl text-[#e7cb6d]">
                  {about.heading}
                </p>
              </div>
            ) : (
              <img
                src={about.imageUrl}
                alt={about.imageAlt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                style={{ transform: `translate3d(0, ${imgOffset}px, 0) scale(1.08)` }}
                className="aspect-[4/3] h-full w-full object-cover will-change-transform lg:aspect-auto"
              />
            )}
          </ScrollReveal>

          {/* Narrative entering from the right & staggered pillars */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <ScrollReveal variant="right">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#d4af37]">
                Our Purpose
              </p>

              <h2
                id="about-heading"
                className="mt-3 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-semibold leading-tight text-[#f5f0e6]"
              >
                {about.heading}
              </h2>

              <GoldDivider align="left" className="my-5" />

              <p className="max-w-2xl text-base leading-8 text-[#ece6d9] sm:text-lg">
                {about.description}
              </p>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-[#c8c1b2] sm:text-base">
                {about.secondaryParagraph}
              </p>
            </ScrollReveal>

            {/* Open editorial pillar list separated by hairline borders */}
            <div className="mt-10 divide-y divide-[#d4af37]/15 border-t border-[#d4af37]/15">
              {about.pillars.map((pillar, index) => (
                <ScrollReveal key={pillar.id} variant="up" delay={120 + index * 110}>
                  <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6">
                    <div className="flex items-baseline gap-3 sm:col-span-5">
                      <span className="font-display text-lg font-medium text-[#d4af37] tabular-nums">
                        {pillar.number}
                      </span>
                      <h3 className="font-display text-2xl font-semibold text-[#f5f0e6]">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-[#c8c1b2] sm:col-span-7">
                      {pillar.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
