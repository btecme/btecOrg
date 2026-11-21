import fallback from '@/data/security-feed-snapshot.json';
import { selectDisclosed, selectKev, type NvdResults, type SecurityFeed } from './security-feed';

// Saved public data, loaded only when a live source fails so the client bundle stays small.
export function getSecuritySnapshot(): SecurityFeed {
  const now = Date.parse(fallback.retrievedAt);
  const kev = selectKev(fallback.catalog, now);
  return { catalogUpdated: kev.catalogUpdated, retrievedAt: fallback.retrievedAt, snapshot: true, wordpress: kev.wordpress, latest: kev.latest, disclosed: selectDisclosed(fallback.nvd as NvdResults, savedExploited(), now, fallback.retrievedAt, true) };
}

export const savedExploited = () => new Set(fallback.exploited);
