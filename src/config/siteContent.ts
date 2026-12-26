import type { SiteContent } from '../types/content';

/**
 * Default channel content for Zain's Salah & Quran.
 * Slide interval: 3 seconds (3,000 ms).
 */
export const DEFAULT_SITE_CONTENT: SiteContent = {
  schemaVersion: 1,
  brand: {
    name: "Zain's Salah & Quran",
    tagline: 'Bringing Hearts Closer to the Quran',
    youtubeChannelUrl: 'https://youtube.com/@zainssalahquran',
    youtubeHandle: '@zainssalahquran',
    logoUrl: '/assets/aistudio/channel-logo_43f7cfc6.png',
    logoAlt: "Zain's Salah & Quran official channel logo",
  },
  navigation: [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'videos', label: 'Videos', href: '#videos' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ],
  hero: {
    heading: 'Discover the Beauty of the Quran',
    description:
      'Listen to beautiful Quran recitations, soulful Azan and Islamic reminders.',
    primaryCtaLabel: 'Explore Videos',
    primaryCtaHref: '#/explore',
    secondaryCtaLabel: 'Subscribe Now',
    autoSlideIntervalMs: 3000,
    slides: [
      {
        id: 'banner-1',
        imageUrl: '/src/assets/images/hero_quran_light_1798274338414.jpg',
        alt: 'Discover the Beauty of the Quran — open Holy Quran bathed in golden mosque light',
        locationLabel: 'Banner 01',
        heading: 'Discover the Beauty of the Quran',
        description:
          'Listen to beautiful Quran recitations, soulful Azan and Islamic reminders.',
        secondaryCtaLabel: 'Subscribe Now',
        imagePosition: 'center center',
      },
      {
        id: 'banner-2',
        imageUrl: '/src/assets/images/hero_madina_courtyard_1798274339401.jpg',
        alt: 'Find Peace in the Words of Allah — serene Madina-inspired masjid courtyard at twilight',
        locationLabel: 'Banner 02',
        heading: 'Find Peace in the Words of Allah',
        description:
          'Quiet moments of reflection through soothing recitations and timeless verses.',
        secondaryCtaLabel: 'Subscribe Now',
        imagePosition: 'center center',
      },
      {
        id: 'banner-3',
        imageUrl: '/src/assets/images/hero_masjid_arches_1798274339429.jpg',
        alt: 'Daily Quran Guidance for You — carved Islamic arches illuminated by warm golden light',
        locationLabel: 'Banner 03',
        heading: 'Daily Quran Guidance for You',
        description:
          'Bring calm, gratitude, and remembrance into every prayer and day.',
        secondaryCtaLabel: 'Subscribe Now',
        imagePosition: 'center center',
      },
      {
        id: 'banner-4',
        imageUrl: '/src/assets/images/hero_golden_lantern_1798274342105.jpg',
        alt: 'Let the Quran Transform Your Life — handcrafted brass lanterns glowing in a dark emerald masjid',
        locationLabel: 'Banner 04',
        heading: 'Let the Quran Transform Your Life',
        description:
          'Heartfelt Salah reminders and recitations designed to illuminate the soul.',
        secondaryCtaLabel: 'Subscribe Now',
        imagePosition: 'center center',
      },
      {
        id: 'banner-5',
        imageUrl: '/src/assets/images/about_sanctuary_1798274341593.jpg',
        alt: 'Stay Connected With Our Channel — tranquil Islamic prayer sanctuary with mihrab and lantern',
        locationLabel: 'Banner 05',
        heading: 'Stay Connected With Our Channel',
        description:
          'Subscribe for more beautiful Quran recitations, soulful Azan and Islamic videos.',
        secondaryCtaLabel: 'Subscribe Now',
        imagePosition: 'center center',
      },
    ],
  },
  videos: {
    heading: 'Featured Recitations & Reflections',
    subtitle:
      'Selected videos from Zain’s Salah & Quran, curated to bring stillness, reflection, and beauty to your daily Salah.',
    items: [
      {
        id: 'featured-video-1',
        youtubeId: 'W6rWHZyMCvk',
        url: 'https://youtu.be/W6rWHZyMCvk',
        fallbackTitle: 'Featured Quran Recitation — Part I',
        description:
          'Listen with an open heart to this peaceful recitation from Zain’s Salah & Quran. Take a quiet moment to pause, reflect on the beauty of the verses, and carry stillness into your daily Salah.',
        category: 'Quran Recitation',
        sequenceLabel: '01',
      },
      {
        id: 'featured-video-2',
        youtubeId: 'yBVNK7h3R6A',
        url: 'https://youtu.be/yBVNK7h3R6A',
        fallbackTitle: 'Soulful Azan & Prayer Reflection',
        description:
          'A serene call to prayer and gentle reflection crafted to center your heart before Salah. Share this video with loved ones to spread peace and remembrance.',
        category: 'Soulful Azan',
        sequenceLabel: '02',
      },
      {
        id: 'featured-video-3',
        youtubeId: 'c42qXO0GYSI',
        url: 'https://youtu.be/c42qXO0GYSI',
        fallbackTitle: 'Peaceful Quran Reminder — Session III',
        description:
          'An inspiring Islamic reminder and recitation designed to bring calm, gratitude, and renewed closeness to Allah during your morning and evening routines.',
        category: 'Islamic Reminder',
        sequenceLabel: '03',
      },
      {
        id: 'featured-video-4',
        youtubeId: 'c42qXO0GYSI',
        url: 'https://youtu.be/c42qXO0GYSI',
        fallbackTitle: 'Selected Recitation & Reflection — Session IV',
        description:
          'Revisit this featured recitation and reflection from Zain’s Salah & Quran. Subscribe to the channel to stay connected with new Quran recitations, Azan, and reminders.',
        category: 'Featured Video',
        sequenceLabel: '04',
      },
    ],
  },
  subscribe: {
    heading: 'Stay Connected With Our Channel',
    description:
      'Subscribe for more beautiful Quran recitations, Azan and Islamic videos.',
    buttonLabel: 'Subscribe Now',
    note: 'Direct access to new uploads on YouTube at @zainssalahquran',
  },
  about: {
    heading: "Welcome to Zain's Salah & Quran",
    description:
      'A place to enjoy beautiful Quran recitations, soulful Azan and Islamic reminders that bring peace to the heart.',
    secondaryParagraph:
      'Every recitation and reminder shared here is created with sincerity and care, offering a serene space to pause, reflect, and strengthen your connection with daily prayer and the words of Allah.',
    imageUrl: '/src/assets/images/about_sanctuary_1798274341593.jpg',
    imageAlt: 'Quiet Islamic prayer corner with an emerald and gold prayer rug, brass lantern, and wooden mihrab arch',
    pillars: [
      {
        id: 'pillar-recitations',
        number: '01.',
        title: 'Quran Recitations',
        description:
          'Heart-soothing verses recited with reverence to accompany morning contemplation and evening rest.',
      },
      {
        id: 'pillar-azan',
        number: '02.',
        title: 'Soulful Azan',
        description:
          'Echoing calls to prayer crafted to gently center the mind and renew devotion for Salah.',
      },
      {
        id: 'pillar-reminders',
        number: '03.',
        title: 'Islamic Reminders',
        description:
          'Concise, timeless reflections rooted in gratitude, patience, and remembrance.',
      },
    ],
  },
  contact: {
    heading: 'Connect With the Channel',
    description:
      'Reach out for recitation requests, collaborations, or community greetings. You can also connect directly on YouTube.',
    channelLabel: 'Official YouTube Channel',
  },
};
