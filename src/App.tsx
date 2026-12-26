/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { ExploreVideosFeed } from './components/ExploreVideosFeed';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSlider } from './components/HeroSlider';
import { SubscribeSection } from './components/SubscribeSection';
import { VideosSection } from './components/VideosSection';
import { VideoWatchPage } from './components/VideoWatchPage';
import { contentRepository } from './services/contentRepository';
import type { SiteContent, VideoItem } from './types/content';
import { fetchYouTubeVideoTitle } from './utils/youtube';

const VIDEO_HASH_PREFIX = '#/video/';
const EXPLORE_HASH = '#/explore';

type ViewRoute =
  | { kind: 'home' }
  | { kind: 'explore' }
  | { kind: 'video'; itemId: string };

function parseRouteFromHash(hash: string): ViewRoute {
  if (hash === EXPLORE_HASH) {
    return { kind: 'explore' };
  }
  if (hash.startsWith(VIDEO_HASH_PREFIX)) {
    const raw = hash.slice(VIDEO_HASH_PREFIX.length).trim();
    if (raw) {
      return { kind: 'video', itemId: decodeURIComponent(raw) };
    }
  }
  return { kind: 'home' };
}

export default function App() {
  const [content, setContent] = useState<SiteContent>(() =>
    contentRepository.getDefaultContent(),
  );
  const [titlesById, setTitlesById] = useState<Record<string, string>>({});
  const [route, setRoute] = useState<ViewRoute>(() =>
    typeof window !== 'undefined'
      ? parseRouteFromHash(window.location.hash)
      : { kind: 'home' },
  );

  const savedScrollYRef = useRef<number | null>(null);
  const pendingSectionRef = useRef<string | null>(null);

  // Hydrates content through the repository interface so a future authenticated
  // admin panel can supply updated content without restructuring components.
  useEffect(() => {
    let active = true;
    contentRepository.getContent().then((loaded) => {
      if (active) {
        setContent(loaded);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  // Resolve real YouTube video titles once via keyless oEmbed and share them
  // across the gallery, watch page, and full-screen Explore Videos feed.
  useEffect(() => {
    const controller = new AbortController();
    const uniqueIds = Array.from(
      new Set(content.videos.items.map((item) => item.youtubeId)),
    );

    uniqueIds.forEach(async (youtubeId) => {
      const fetched = await fetchYouTubeVideoTitle(youtubeId, controller.signal);
      if (fetched) {
        setTitlesById((prev) =>
          prev[youtubeId] === fetched ? prev : { ...prev, [youtubeId]: fetched },
        );
      }
    });

    return () => controller.abort();
  }, [content.videos.items]);

  // Keep route state in sync with browser Back/Forward navigation.
  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseRouteFromHash(window.location.hash));
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Restore saved scroll position (or jump to requested section) when returning
  // to the homepage from Explore Videos or a Video Watch Page.
  useEffect(() => {
    if (route.kind !== 'home') {
      return;
    }

    if (pendingSectionRef.current) {
      const targetSelector = pendingSectionRef.current;
      pendingSectionRef.current = null;
      savedScrollYRef.current = null;
      window.requestAnimationFrame(() => {
        const el = document.querySelector(targetSelector);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
      return;
    }

    if (savedScrollYRef.current !== null) {
      const restoreY = savedScrollYRef.current;
      savedScrollYRef.current = null;
      window.requestAnimationFrame(() => {
        window.scrollTo({ top: restoreY, behavior: 'auto' });
      });
    }
  }, [route]);

  const activeVideo =
    route.kind === 'video'
      ? (content.videos.items.find((item) => item.id === route.itemId) ??
        content.videos.items.find((item) => item.youtubeId === route.itemId) ??
        null)
      : null;

  const handleSelectVideo = useCallback(
    (video: VideoItem) => {
      if (route.kind === 'home') {
        savedScrollYRef.current = window.scrollY;
      }
      pendingSectionRef.current = null;
      window.history.pushState(
        null,
        '',
        `${VIDEO_HASH_PREFIX}${encodeURIComponent(video.id)}`,
      );
      setRoute({ kind: 'video', itemId: video.id });
    },
    [route.kind],
  );

  const handleOpenExploreVideos = useCallback(() => {
    if (route.kind === 'home') {
      savedScrollYRef.current = window.scrollY;
    }
    pendingSectionRef.current = null;
    window.history.pushState(null, '', EXPLORE_HASH);
    setRoute({ kind: 'explore' });
  }, [route.kind]);

  const handleCloseExploreVideos = useCallback(() => {
    pendingSectionRef.current = null;
    if (savedScrollYRef.current === null) {
      savedScrollYRef.current = 0;
    }
    window.history.pushState(
      null,
      '',
      window.location.pathname + window.location.search,
    );
    setRoute({ kind: 'home' });
  }, []);

  const handleBackToAllVideos = useCallback(() => {
    if (savedScrollYRef.current === null) {
      pendingSectionRef.current = '#videos';
    }
    window.history.pushState(
      null,
      '',
      window.location.pathname + window.location.search,
    );
    setRoute({ kind: 'home' });
  }, []);

  const handleNavigateSection = useCallback(
    (href: string) => {
      if (route.kind !== 'home') {
        pendingSectionRef.current = href;
        window.history.pushState(
          null,
          '',
          window.location.pathname + window.location.search,
        );
        setRoute({ kind: 'home' });
        return;
      }
      const el = document.querySelector(href);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [route.kind],
  );

  // Completely isolated full-screen Explore Videos view:
  // NO homepage, header, footer, banners, or extra sections mounted in the DOM.
  if (route.kind === 'explore') {
    return (
      <ExploreVideosFeed
        videos={content.videos.items}
        titlesById={titlesById}
        onClose={handleCloseExploreVideos}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#040c09] text-[#f5f0e6]">
      <Header
        brand={content.brand}
        navigation={content.navigation}
        onNavigateSection={handleNavigateSection}
      />

      <main>
        {activeVideo ? (
          <VideoWatchPage
            video={activeVideo}
            allVideos={content.videos.items}
            titlesById={titlesById}
            brand={content.brand}
            onBack={handleBackToAllVideos}
            onSelectVideo={handleSelectVideo}
          />
        ) : (
          <>
            <HeroSlider
              hero={content.hero}
              tagline={content.brand.tagline}
              youtubeChannelUrl={content.brand.youtubeChannelUrl}
              onExploreVideos={handleOpenExploreVideos}
            />

            <VideosSection
              videos={content.videos}
              titlesById={titlesById}
              youtubeChannelUrl={content.brand.youtubeChannelUrl}
              onSelectVideo={handleSelectVideo}
            />

            <SubscribeSection
              subscribe={content.subscribe}
              youtubeChannelUrl={content.brand.youtubeChannelUrl}
            />

            <AboutSection about={content.about} />

            <ContactSection contact={content.contact} brand={content.brand} />
          </>
        )}
      </main>

      <Footer
        brand={content.brand}
        navigation={content.navigation}
        onNavigateSection={handleNavigateSection}
      />
    </div>
  );
}
