import { useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import type { VideoItem, VideosSectionConfig } from '../types/content';
import { getYouTubeThumbnailCandidates } from '../utils/youtube';
import { GoldDivider } from './IslamicOrnament';
import { ScrollReveal } from './ScrollReveal';
import type { RevealVariant } from './ScrollReveal';

interface VideosSectionProps {
  videos: VideosSectionConfig;
  titlesById: Record<string, string>;
  headingOverride?: string | null;
  youtubeChannelUrl: string;
  onSelectVideo: (video: VideoItem) => void;
}

interface VideoCardProps {
  video: VideoItem;
  resolvedTitle: string;
  revealVariant: RevealVariant;
  delay: number;
  onSelect: (video: VideoItem) => void;
}

const CARD_DIRECTIONS: RevealVariant[] = ['left', 'up', 'up', 'right'];

function VideoCard({
  video,
  resolvedTitle,
  revealVariant,
  delay,
  onSelect,
}: VideoCardProps) {
  const candidates = getYouTubeThumbnailCandidates(video.youtubeId);
  const [candidateIndex, setCandidateIndex] = useState(0);
  const [allFailed, setAllFailed] = useState(false);

  const handleImageError = () => {
    if (candidateIndex + 1 < candidates.length) {
      setCandidateIndex((prev) => prev + 1);
    } else {
      setAllFailed(true);
    }
  };

  return (
    <ScrollReveal variant={revealVariant} delay={delay} className="h-full">
      <button
        type="button"
        onClick={() => onSelect(video)}
        aria-label={`Open watch page for ${resolvedTitle}`}
        className="group flex h-full w-full flex-col overflow-hidden rounded-sm border border-[#d4af37]/20 bg-[#071a14] text-left shadow-[0_14px_34px_-16px_rgba(0,0,0,0.85)] transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.015] hover:border-[#d4af37]/60 hover:shadow-[0_20px_44px_-16px_rgba(212,175,55,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#040c09]"
      >
        {/* Thumbnail Container (16:9) */}
        <div className="relative aspect-video w-full overflow-hidden bg-[#062119]">
          {allFailed ? (
            <div className="islamic-lattice flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0a3427] via-[#062119] to-[#040c09] px-4 text-center">
              <span className="font-display text-lg font-medium text-[#e7cb6d]">
                {video.category}
              </span>
            </div>
          ) : (
            <img
              src={candidates[candidateIndex]}
              alt={resolvedTitle}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={handleImageError}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          )}

          {/* Measured Contrast Scrim */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#040c09]/80 via-[#040c09]/15 to-transparent transition-opacity duration-300 group-hover:from-[#040c09]/65"
            aria-hidden="true"
          />

          {/* Gold Play Affordance */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#e7cb6d]/80 bg-[#040c09]/65 text-[#e7cb6d] backdrop-blur-xs transition-all duration-300 group-hover:scale-110 group-hover:bg-[#d4af37] group-hover:text-[#040c09]">
              <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
            </span>
          </div>
        </div>

        {/* Card Body */}
        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-center gap-2 text-xs tracking-wide text-[#d4af37]/90">
            <span className="tabular-nums">{video.sequenceLabel}</span>
            <span aria-hidden="true" className="text-[#d4af37]/50">
              ·
            </span>
            <span className="truncate text-[#c8c1b2]">{video.category}</span>
          </div>

          <h3 className="mt-2.5 line-clamp-2 font-display text-[22px] font-semibold leading-snug text-[#f5f0e6] transition-colors duration-200 group-hover:text-[#e7cb6d]">
            {resolvedTitle}
          </h3>

          <div className="mt-auto flex items-center justify-between pt-5 text-xs font-medium tracking-[0.08em] uppercase text-[#c8c1b2] transition-colors duration-200 group-hover:text-[#e7cb6d]">
            <span>Watch Video</span>
            <Play className="h-3.5 w-3.5 shrink-0 fill-current" aria-hidden="true" />
          </div>
        </div>
      </button>
    </ScrollReveal>
  );
}

export function VideosSection({
  videos,
  titlesById,
  headingOverride,
  youtubeChannelUrl,
  onSelectVideo,
}: VideosSectionProps) {
  const displayHeading = headingOverride ?? videos.heading;

  return (
    <section
      id="videos"
      aria-labelledby="videos-heading"
      className="relative scroll-mt-16 overflow-x-clip border-t border-[#d4af37]/15 bg-[#040c09] py-20 sm:scroll-mt-[72px] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="up" className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#d4af37]">
            YouTube Library
          </p>
          <h2
            id="videos-heading"
            key={displayHeading}
            className="hero-copy-fade mt-3 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-tight text-[#f5f0e6]"
          >
            {displayHeading}
          </h2>
          <GoldDivider align="center" className="my-5" />
          <p className="text-sm leading-7 text-[#c8c1b2] sm:text-base">
            {videos.subtitle}
          </p>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
          {videos.items.map((video, index) => (
            <VideoCard
              key={video.id}
              video={video}
              resolvedTitle={titlesById[video.youtubeId] ?? video.fallbackTitle}
              revealVariant={CARD_DIRECTIONS[index % CARD_DIRECTIONS.length]}
              delay={index * 110}
              onSelect={onSelectVideo}
            />
          ))}
        </div>

        <ScrollReveal variant="fade" delay={300} className="mt-12 flex justify-center">
          <a
            href={youtubeChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 border-b border-[#d4af37]/60 pb-1 text-sm font-medium tracking-wide text-[#e7cb6d] transition-colors hover:border-[#e7cb6d] hover:text-[#f5f0e6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]"
          >
            <span>Browse all videos on YouTube</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
