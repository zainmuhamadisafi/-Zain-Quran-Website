import { useEffect, useState } from 'react';
import { ArrowLeft, ExternalLink, Play } from 'lucide-react';
import type { BrandConfig, VideoItem } from '../types/content';
import {
  getYouTubeThumbnailCandidates,
  getYouTubeWatchUrl,
} from '../utils/youtube';
import { GoldDivider } from './IslamicOrnament';

interface VideoWatchPageProps {
  video: VideoItem;
  allVideos: VideoItem[];
  titlesById: Record<string, string>;
  brand: BrandConfig;
  onBack: () => void;
  onSelectVideo: (video: VideoItem) => void;
}

interface RelatedVideoCardProps {
  video: VideoItem;
  title: string;
  index: number;
  onSelect: (video: VideoItem) => void;
}

function RelatedVideoCard({
  video,
  title,
  index,
  onSelect,
}: RelatedVideoCardProps) {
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
    <button
      type="button"
      onClick={() => onSelect(video)}
      style={{ animationDelay: `${360 + index * 110}ms` }}
      aria-label={`Play ${title}`}
      className="watch-related-in group flex w-full flex-col overflow-hidden rounded-sm border border-[#d4af37]/20 bg-[#071a14] text-left shadow-[0_10px_28px_-14px_rgba(0,0,0,0.75)] transition-all duration-300 hover:-translate-y-1 hover:border-[#d4af37]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#040c09]"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-[#062119]">
        {allFailed ? (
          <div className="islamic-lattice flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0a3427] via-[#062119] to-[#040c09] px-4 text-center">
            <span className="font-display text-lg font-medium text-[#e7cb6d]">
              {video.category}
            </span>
          </div>
        ) : (
          <img
            src={candidates[candidateIndex]}
            alt={title}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={handleImageError}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        )}

        <div
          className="absolute inset-0 bg-gradient-to-t from-[#040c09]/80 via-[#040c09]/15 to-transparent"
          aria-hidden="true"
        />

        <div className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#e7cb6d]/80 bg-[#040c09]/65 text-[#e7cb6d] backdrop-blur-xs transition-all duration-300 group-hover:scale-110 group-hover:bg-[#d4af37] group-hover:text-[#040c09]">
            <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center gap-2 text-xs tracking-wide text-[#d4af37]/90">
          <span className="tabular-nums">{video.sequenceLabel}</span>
          <span aria-hidden="true" className="text-[#d4af37]/50">
            ·
          </span>
          <span className="truncate text-[#c8c1b2]">{video.category}</span>
        </div>

        <h3 className="mt-2 line-clamp-2 font-display text-xl font-semibold leading-snug text-[#f5f0e6] transition-colors group-hover:text-[#e7cb6d]">
          {title}
        </h3>
      </div>
    </button>
  );
}

export function VideoWatchPage({
  video,
  allVideos,
  titlesById,
  brand,
  onBack,
  onSelectVideo,
}: VideoWatchPageProps) {
  const resolvedTitle = titlesById[video.youtubeId] ?? video.fallbackTitle;
  const watchUrl = video.url || getYouTubeWatchUrl(video.youtubeId);
  const embedUrl = `https://www.youtube.com/embed/${encodeURIComponent(video.youtubeId)}?rel=0&modestbranding=1`;

  const relatedVideos = allVideos.filter((item) => item.id !== video.id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [video.id]);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#040c09] pt-20 pb-20 sm:pt-24 sm:pb-28">
      <div
        className="islamic-lattice-subtle pointer-events-none fixed inset-0 opacity-35"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Easy-access Back Button */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 sm:mb-8">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-[#d4af37]/35 bg-[#071a14]/90 px-4 py-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#e7cb6d] transition-colors hover:border-[#d4af37] hover:bg-[#0a3427] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to All Videos</span>
          </button>

          <a
            href={watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 text-xs font-medium tracking-[0.1em] uppercase text-[#c8c1b2] transition-colors hover:text-[#e7cb6d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]"
          >
            <span>Open on YouTube</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Video Player sliding down smoothly from the top */}
        <div
          key={`player-${video.id}`}
          className="watch-player-in overflow-hidden rounded-sm border border-[#d4af37]/30 bg-[#062119] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]"
        >
          <div className="relative aspect-video w-full">
            <iframe
              src={embedUrl}
              title={resolvedTitle}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="h-full w-full border-0"
            />
          </div>
        </div>

        {/* Title fading in below the player */}
        <div key={`title-${video.id}`} className="watch-title-in mt-7 sm:mt-9">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-[0.16em] uppercase text-[#d4af37]">
            <span className="tabular-nums">{video.sequenceLabel}</span>
            <span aria-hidden="true" className="text-[#d4af37]/50">
              ·
            </span>
            <span>{video.category}</span>
            <span aria-hidden="true" className="text-[#d4af37]/50">
              ·
            </span>
            <span className="text-[#c8c1b2]">{brand.name}</span>
          </div>

          <h1 className="mt-3 font-display text-[clamp(1.85rem,4vw,3.1rem)] font-semibold leading-tight text-[#f5f0e6]">
            {resolvedTitle}
          </h1>
        </div>

        {/* Description & Subscribe CTA rising gently */}
        <div
          key={`desc-${video.id}`}
          className="watch-desc-in mt-6 border-y border-[#d4af37]/20 py-7 sm:mt-7 sm:py-8"
        >
          <p className="max-w-3xl text-sm leading-7 text-[#dfd8c8] sm:text-base sm:leading-8">
            {video.description ??
              'Listen to peaceful Quran recitations, soulful Azan, and inspiring Islamic reminders from Zain’s Salah & Quran.'}
          </p>

          <div className="mt-7 flex flex-col items-stretch gap-3.5 sm:flex-row sm:items-center sm:gap-4">
            <a
              href={brand.youtubeChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-sm bg-[#d4af37] px-7 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#040c09] transition-colors duration-200 hover:bg-[#e7cb6d] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e7cb6d] focus-visible:ring-offset-2 focus-visible:ring-offset-[#040c09]"
            >
              <span>Subscribe to Channel</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onBack}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-[#d4af37]/45 px-7 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#f5f0e6] transition-colors hover:border-[#e7cb6d] hover:bg-[#0a3427] hover:text-[#e7cb6d] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to All Videos</span>
            </button>
          </div>
        </div>

        {/* Related Videos Section */}
        <section
          aria-labelledby="related-videos-heading"
          className="mt-14 sm:mt-16"
        >
          <div className="text-center sm:text-left">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#d4af37]">
              Continue Listening
            </p>
            <h2
              id="related-videos-heading"
              className="mt-2 font-display text-[clamp(1.75rem,3vw,2.45rem)] font-semibold text-[#f5f0e6]"
            >
              Related Videos
            </h2>
            <GoldDivider align="left" className="mt-4 hidden sm:flex" />
            <GoldDivider align="center" className="mt-4 flex sm:hidden" />
          </div>

          <div
            key={`related-${video.id}`}
            className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {relatedVideos.map((related, index) => (
              <RelatedVideoCard
                key={related.id}
                video={related}
                title={titlesById[related.youtubeId] ?? related.fallbackTitle}
                index={index}
                onSelect={onSelectVideo}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
