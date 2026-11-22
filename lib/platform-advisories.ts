export const PLATFORM_REFRESH_SECONDS = 3600;
export const PLATFORM_WINDOW_DAYS = 30;
export type Platform = 'Microsoft' | 'Google' | 'AWS' | 'Other infrastructure';
export type PlatformAdvisory = {
  id: string; title: string; url: string; published: string; platform: Platform;
  sourceId: string; sourceName: string; kind: 'Vendor advisory' | 'Security reporting';
  summary: string; guidance: string | null;
};
export type PlatformSource = {
  id: string; name: string; url: string; checkedAt: string | null;
  status: 'live' | 'unavailable' | 'saved'; latestPublished: string | null;
};
export type PlatformFeed = { checkedAt: string; snapshot: boolean; days: number; entries: PlatformAdvisory[]; sources: PlatformSource[] };
