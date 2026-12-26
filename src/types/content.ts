/**
 * Content schema designed to support a future authenticated admin panel.
 * No credentials or secret keys belong in these client-side definitions.
 */

export interface BrandConfig {
  name: string;
  tagline: string;
  youtubeChannelUrl: string;
  youtubeHandle: string;
  logoUrl: string;
  logoAlt: string;
}

export interface NavigationLink {
  id: string;
  label: string;
  href: string;
}

export interface HeroSlide {
  id: string;
  imageUrl: string;
  alt: string;
  locationLabel: string;
  heading?: string;
  description?: string;
  secondaryCtaLabel?: string;
  imagePosition?: string;
}

export interface HeroConfig {
  heading: string;
  description: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  autoSlideIntervalMs: number;
  slides: HeroSlide[];
}

export interface VideoItem {
  id: string;
  youtubeId: string;
  url: string;
  fallbackTitle: string;
  description?: string;
  category: string;
  sequenceLabel: string;
}

export interface VideosSectionConfig {
  heading: string;
  subtitle: string;
  items: VideoItem[];
}

export interface SubscribeSectionConfig {
  heading: string;
  description: string;
  buttonLabel: string;
  note: string;
}

export interface AboutPillar {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface AboutSectionConfig {
  heading: string;
  description: string;
  secondaryParagraph: string;
  imageUrl: string;
  imageAlt: string;
  pillars: AboutPillar[];
}

export interface ContactSectionConfig {
  heading: string;
  description: string;
  channelLabel: string;
}

export interface SiteContent {
  schemaVersion: number;
  brand: BrandConfig;
  navigation: NavigationLink[];
  hero: HeroConfig;
  videos: VideosSectionConfig;
  subscribe: SubscribeSectionConfig;
  about: AboutSectionConfig;
  contact: ContactSectionConfig;
}
