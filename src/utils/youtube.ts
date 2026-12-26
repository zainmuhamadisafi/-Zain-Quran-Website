/**
 * YouTube URL and thumbnail helpers using public, keyless endpoints.
 */

export function getYouTubeWatchUrl(videoId: string): string {
  return `https://youtu.be/${encodeURIComponent(videoId)}`;
}

export function getYouTubeThumbnailCandidates(videoId: string): string[] {
  const safeId = encodeURIComponent(videoId);
  return [
    `https://i.ytimg.com/vi/${safeId}/maxresdefault.jpg`,
    `https://i.ytimg.com/vi/${safeId}/hqdefault.jpg`,
    `https://img.youtube.com/vi/${safeId}/hqdefault.jpg`,
  ];
}

export async function fetchYouTubeVideoTitle(
  videoId: string,
  signal?: AbortSignal,
): Promise<string | null> {
  const watchUrl = `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`;
  const endpoint = `https://www.youtube.com/oembed?url=${encodeURIComponent(watchUrl)}&format=json`;

  try {
    const response = await fetch(endpoint, { signal });
    if (!response.ok) {
      return null;
    }
    const data = (await response.json()) as { title?: unknown };
    if (typeof data.title === 'string' && data.title.trim().length > 0) {
      return data.title.trim();
    }
    return null;
  } catch {
    return null;
  }
}
