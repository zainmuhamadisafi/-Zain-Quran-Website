import { useEffect, useState } from 'react';
import { ArrowLeft, Play } from 'lucide-react';
import type { VideoItem } from '../types/content';
import { getYouTubeThumbnailCandidates } from '../utils/youtube';

interface ExploreVideosFeedProps {
  videos: VideoItem[];
  titlesById: Record<string, string>;
  onClose: () => void;
}

interface VerticalVideoCardProps {
  video: VideoItem;
  title: string;
  isPlaying: boolean;
  onPlay: (videoId: string) => void;
}

function VerticalVideoCard({
  video,
  title,
  isPlaying,
  onPlay,
}: VerticalVideoCardProps) {
  const candidates = getYouTubeThumbnailCandidates(video.youtubeId);
  const [candidateIndex, setCandidateIndex] = useState(0);
  const [allFailed, setAllFailed] = useState(false);

  const embedUrl = `https://www.youtube.com/embed/${encodeURIComponent(
    video.youtubeId,
  )}?autoplay=1&controls=1&rel=0&modestbranding=1&playsinline=1`;

  return (
    <article className="overflow-hidden rounded-lg border border-[#d4af37]/25 bg-[#062119] shadow-[0_18px_48px_-18px_rgba(0,0,0,0.88)] transition-shadow duration-300 hover:border-[#d4af37]/50 hover:shadow-[0_24px_56px_-18px_rgba(212,175,55,0.2)]">
      <div className="relative aspect-video w-full overflow-hidden bg-[#062119]">
        {isPlaying ? (
          <iframe
            src={embedUrl}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => onPlay(video.id)}
            aria-label={`Play ${title}`}
            className="group relative h-full w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#d4af37]"
          >
            {allFailed ? (
              <div className="islamic-lattice flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0a3427] via-[#062119] to-[#040c09]" />
            ) : (
              <img
                src={candidates[candidateIndex]}
                alt={title}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => {
                  if (candidateIndex + 1 < candidates.length) {
                    setCandidateIndex((prev) => prev + 1);
                  } else {
                    setAllFailed(true);
                  }
                }}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            )}

            <div
              className="absolute inset-0 bg-gradient-to-t from-[#040c09]/45 via-transparent to-transparent transition-colors duration-200 group-hover:from-[#040c09]/30"
              aria-hidden="true"
            />

            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#e7cb6d]/90 bg-[#040c09]/70 text-[#e7cb6d] shadow-[0_8px_28px_rgba(0,0,0,0.65)] backdrop-blur-xs transition-all duration-200 group-hover:scale-110 group-hover:bg-[#d4af37] group-hover:text-[#040c09] sm:h-20 sm:w-20">
                <Play
                  className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8"
                  aria-hidden="true"
                />
              </span>
            </span>
          </button>
        )}
      </div>
    </article>
  );
}

export function ExploreVideosFeed({
  videos,
  titlesById,
  onClose,
}: ExploreVideosFeedProps) {
  // Strictly display only the 4 uploaded videos in a single vertical column.
  const galleryVideos = videos.slice(0, 4);
  const [playingIds, setPlayingIds] = useState<Record<string, boolean>>({});

  // Start at the top of the isolated Explore Videos page when opened.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  // Support Escape key to return to the homepage.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handlePlayVideo = (videoId: string) => {
    setPlayingIds((prev) => ({ ...prev, [videoId]: true }));
  };

  return (
    <div
      role="region"
      aria-label="Explore Videos"
      className="min-h-screen w-full overflow-x-hidden bg-[#040c09] text-[#f5f0e6]"
    >
      {/* Clean top Back button bar — no website header, nav, banners, or other content */}
      <div className="sticky top-0 z-30 flex items-center bg-[#040c09]/92 px-3 py-3 pt-[max(0.75rem,env(safe-area-inset-top))] backdrop-blur-md sm:px-6">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[#d4af37]/45 bg-[#071a14] px-4 py-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#e7cb6d] transition-colors hover:border-[#e7cb6d] hover:bg-[#0a3427] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back</span>
        </button>
      </div>

      {/* Single full-width vertical column: Video 1 -> Video 2 -> Video 3 -> Video 4 */}
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-5 px-2.5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-2 sm:gap-7 sm:px-6 sm:pt-4 sm:pb-12">
        {galleryVideos.map((video) => (
          <VerticalVideoCard
            key={video.id}
            video={video}
            title={titlesById[video.youtubeId] ?? video.fallbackTitle}
            isPlaying={Boolean(playingIds[video.id])}
            onPlay={handlePlayVideo}
          />
        ))}
      </div>
    </div>
  );
}
