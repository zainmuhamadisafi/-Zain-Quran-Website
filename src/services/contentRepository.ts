import { DEFAULT_SITE_CONTENT } from '../config/siteContent';
import type { SiteContent } from '../types/content';

/**
 * Abstraction layer for site content persistence.
 *
 * When a secure admin panel and authenticated backend (e.g., server API + database
 * with server-verified admin session) are added in the future, replace this
 * read-only default repository with a remote fetch/mutation implementation.
 * Never store admin passwords or secret API keys in client-side code.
 */
export interface ContentRepository {
  getContent(): Promise<SiteContent>;
  getDefaultContent(): SiteContent;
}

class StaticContentRepository implements ContentRepository {
  async getContent(): Promise<SiteContent> {
    return DEFAULT_SITE_CONTENT;
  }

  getDefaultContent(): SiteContent {
    return DEFAULT_SITE_CONTENT;
  }
}

export const contentRepository: ContentRepository = new StaticContentRepository();
