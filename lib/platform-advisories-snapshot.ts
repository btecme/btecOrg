import snapshot from '@/data/platform-advisories-snapshot.json';
import { PLATFORM_WINDOW_DAYS, type PlatformFeed } from './platform-advisories';

export function getPlatformSnapshot(now = Date.now()): PlatformFeed {
  return {
    ...snapshot, snapshot: true,
    entries: snapshot.entries.filter(entry => Date.parse(entry.published) >= now - PLATFORM_WINDOW_DAYS * 86400000),
    sources: snapshot.sources.map(source => ({ ...source, status: 'saved' })),
  } as PlatformFeed;
}
