import { ExternalLink } from 'lucide-react';
import type { SubscribeSectionConfig } from '../types/content';
import { GoldDivider } from './IslamicOrnament';
import { ScrollReveal, useParallaxOffset } from './ScrollReveal';

interface SubscribeSectionProps {
  subscribe: SubscribeSectionConfig;
  youtubeChannelUrl: string;
}

export function SubscribeSection({
  subscribe,
  youtubeChannelUrl,
}: SubscribeSectionProps) {
  const { ref, offset } = useParallaxOffset(0.16, 48);

  return (
    <section
      ref={ref}
      aria-labelledby="subscribe-heading"
      className="relative overflow-hidden border-y border-[#d4af37]/25 bg-gradient-to-br from-[#062119] via-[#0a3427] to-[#051812] py-20 sm:py-24"
    >
      <div
        className="islamic-lattice pointer-events-none absolute -inset-y-12 inset-x-0 opacity-75 will-change-transform"
        style={{ transform: `translate3d(0, ${offset}px, 0)` }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.12)_0%,transparent_62%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-3xl px-5 text-center sm:px-8">
        <ScrollReveal variant="up">
          <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#e7cb6d]">
            Join Our Community
          </p>

          <h2
            id="subscribe-heading"
            className="mt-4 font-display text-[clamp(2.1rem,4vw,3.35rem)] font-semibold leading-[1.12] text-[#f5f0e6]"
          >
            {subscribe.heading}
          </h2>
        </ScrollReveal>

        <ScrollReveal variant="scale" delay={120}>
          <GoldDivider align="center" className="my-6" />
        </ScrollReveal>

        <ScrollReveal variant="fade" delay={200}>
          <p className="mx-auto max-w-xl text-base leading-relaxed text-[#e6dfd1] sm:text-lg">
            {subscribe.description}
          </p>
        </ScrollReveal>

        <ScrollReveal
          variant="scale"
          delay={280}
          className="mt-9 flex flex-col items-center gap-4"
        >
          <a
            href={youtubeChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-sm bg-[#d4af37] px-9 py-3.5 text-sm font-semibold tracking-[0.14em] uppercase text-[#040c09] transition-colors duration-200 hover:bg-[#e7cb6d] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e7cb6d] focus-visible:ring-offset-2 focus-visible:ring-offset-[#062119]"
          >
            <span>{subscribe.buttonLabel}</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>

          <p className="text-xs tracking-wide text-[#c8c1b2]">
            {subscribe.note}
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
