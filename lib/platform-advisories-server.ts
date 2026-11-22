import { unstable_cache } from 'next/cache';
import { XMLParser, XMLValidator } from 'fast-xml-parser';
import reviewed from '@/data/platform-advisories-reviewed.json';
import { getPlatformSnapshot } from './platform-advisories-snapshot';
import { PLATFORM_REFRESH_SECONDS, PLATFORM_WINDOW_DAYS, type Platform, type PlatformAdvisory, type PlatformFeed, type PlatformSource } from './platform-advisories';

const DAY = 86400000;
const MAX_BODY = 600000;
const MAX_ENTRIES = 8;
type Source = { id: string; name: string; url: string; feed: string; platform: Platform | null; hosts: string[]; kind: PlatformAdvisory['kind'] };
export const PLATFORM_SOURCES: Source[] = [
  { id: 'microsoft', name: 'Microsoft Security Blog', url: 'https://www.microsoft.com/en-us/security/blog/', feed: 'https://www.microsoft.com/en-us/security/blog/feed/', platform: 'Microsoft', hosts: ['www.microsoft.com'], kind: 'Vendor advisory' },
  { id: 'google', name: 'Google Cloud security bulletins', url: 'https://docs.cloud.google.com/support/bulletins', feed: 'https://docs.cloud.google.com/feeds/google-cloud-security-bulletins.xml', platform: 'Google', hosts: ['docs.cloud.google.com', 'cloud.google.com'], kind: 'Vendor advisory' },
  { id: 'aws', name: 'AWS security bulletins', url: 'https://aws.amazon.com/security/security-bulletins/', feed: 'https://aws.amazon.com/security/security-bulletins/rss/feed/', platform: 'AWS', hosts: ['aws.amazon.com'], kind: 'Vendor advisory' },
  { id: 'bleepingcomputer', name: 'BleepingComputer security reporting', url: 'https://www.bleepingcomputer.com/news/security/', feed: 'https://www.bleepingcomputer.com/feed/', platform: null, hosts: ['www.bleepingcomputer.com'], kind: 'Security reporting' },
];
const majorIssue = /\b(?:vulnerabilit(?:y|ies)|CVE-\d{4}-\d+|zero[- ]day|exploit(?:ed|ation|s)?|breach|hack(?:ed|ers)?|remote code execution|privilege escalation|data (?:leak|theft|exposure)|exposed|steal|stolen|authentication bypass|security (?:flaw|incident|update)|unauthorized access)\b/i;
const microsoft = /\b(?:Microsoft|Entra|Azure|Windows|Exchange|SharePoint|Office 365|Outlook|Hyper-V|Active Directory)\b/i;
const google = /\b(?:Google|Gmail|Chrome|Chromium|Workspace|GCP|Android)\b/i;
const aws = /\b(?:AWS|Amazon|EC2|S3|IAM|CloudFront|Lambda)\b/i;
const other = /\b(?:Cloudflare|Cisco|VMware|Broadcom|Citrix|Fortinet|Palo Alto|Okta|Rackspace|Kubernetes)\b/i;
const classify = (value: string): Platform | null => microsoft.test(value) ? 'Microsoft' : google.test(value) ? 'Google' : aws.test(value) ? 'AWS' : other.test(value) ? 'Other infrastructure' : null;
const list = (value: unknown): unknown[] => value == null ? [] : Array.isArray(value) ? value : [value];
const object = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null;
const text = (value: unknown): string => typeof value === 'string' ? value : object(value) && typeof value['#text'] === 'string' ? value['#text'] : '';
const plain = (value: unknown) => text(value).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '').replace(/<[^>]*>/g, ' ').replace(/&(?:nbsp|#160);/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#(?:39|8217);/g, '’').replace(/\s+/g, ' ').trim();

export function safePlatformUrl(value: string, source: Source): string | null {
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.username || url.password || !source.hosts.includes(url.hostname)) return null;
    // AWS's RSS links point at a non-public /rss/ wrapper; the public bulletin is the same ID.
    if (source.id === 'aws') url.pathname = url.pathname.replace('/security/security-bulletins/rss/', '/security/security-bulletins/');
    for (const key of [...url.searchParams.keys()]) if (key.startsWith('utm_')) url.searchParams.delete(key);
    return url.href;
  } catch { return null; }
}

export function parsePlatformFeed(xml: string, source: Source, now: number): { entries: PlatformAdvisory[]; latestPublished: string | null } {
  if (Buffer.byteLength(xml) > MAX_BODY || /<!DOCTYPE|<!ENTITY/i.test(xml) || XMLValidator.validate(xml) !== true) throw new Error('Invalid advisory feed');
  const parsed = new XMLParser({ ignoreAttributes: false, parseTagValue: false, trimValues: true }).parse(xml);
  const raw = parsed.rss?.channel?.item ?? parsed.feed?.entry;
  if (raw == null) throw new Error('Missing advisory items');
  let latestPublished: string | null = null;
  const entries = list(raw).slice(0, 100).flatMap((item): PlatformAdvisory[] => {
    if (!object(item)) return [];
    const title = plain(item.title).slice(0, 240);
    const body = item.summary ?? item.description ?? item.content;
    const summary = plain(body).slice(0, 520);
    // Google republishes many Atom entries with one shared updated timestamp;
    // use the bulletin's own Published date rather than promoting old items.
    const bulletinDate = source.id === 'google' ? plain(body).match(/^Published:\s*(\d{4}-\d{2}-\d{2})/)?.[1] : null;
    const timestamp = Date.parse(text(item.pubDate ?? item.published ?? bulletinDate ?? item.updated));
    if (!title || !Number.isFinite(timestamp) || timestamp > now + DAY) return [];
    const published = new Date(timestamp).toISOString();
    if (!latestPublished || published > latestPublished) latestPublished = published;
    if (timestamp < now - PLATFORM_WINDOW_DAYS * DAY) return [];
    const atomLink = list(item.link).find(link => object(link) && (!link['@_rel'] || link['@_rel'] === 'alternate'));
    const rawUrl = typeof item.link === 'string' ? item.link : object(atomLink) ? text(atomLink['@_href']) : '';
    const url = safePlatformUrl(rawUrl, source);
    if (!url) return [];
    const platform = source.platform ?? classify(title);
    if (!platform) return [];
    // Vendor bulletins are already security-specific; news/blogs need concrete incident signals.
    if (source.id === 'bleepingcomputer' && (!majorIssue.test(title) || !url.includes('/news/security/'))) return [];
    if (source.id === 'microsoft' && (!microsoft.test(title) || !majorIssue.test(`${title} ${plain(item.description)}`))) return [];
    const headline = source.id === 'google' ? `Google Cloud · ${title}` : title;
    return [{ id: url, title: headline, url, published, platform, sourceId: source.id, sourceName: source.name, kind: source.kind, summary: summary || 'See the source bulletin for affected services and guidance.', guidance: null }];
  });
  return { entries, latestPublished };
}

async function readSource(source: Source) {
  const response = await fetch(source.feed, { cache: 'no-store', signal: AbortSignal.timeout(8000) });
  if (!response.ok || Number(response.headers.get('content-length') ?? 0) > MAX_BODY) throw new Error('Advisory source unavailable');
  const reader = response.body?.getReader();
  if (!reader) throw new Error('Empty advisory response');
  const chunks: Uint8Array[] = [];
  let bytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > MAX_BODY) throw new Error('Advisory response too large');
      chunks.push(value);
    }
  } finally { await reader.cancel(); }
  const checkedAt = new Date().toISOString();
  const parsed = parsePlatformFeed(Buffer.concat(chunks).toString('utf8'), source, Date.now());
  return { ...parsed, checkedAt };
}

export function selectPlatformEntries(entries: PlatformAdvisory[], now: number): PlatformAdvisory[] {
  const unique = new Map<string, PlatformAdvisory>();
  for (const entry of entries) if (Date.parse(entry.published) >= now - PLATFORM_WINDOW_DAYS * DAY) unique.set(entry.url, entry);
  // Retain reviewed, time-limited non-CVE incidents after a short RSS feed rolls over.
  for (const entry of reviewed.entries as PlatformAdvisory[]) if (Date.parse(entry.published) >= now - PLATFORM_WINDOW_DAYS * DAY) unique.set(entry.url, entry);
  const sorted = [...unique.values()].sort((a, b) => b.published.localeCompare(a.published) || a.url.localeCompare(b.url));
  const selected: PlatformAdvisory[] = [];
  // Reserve space for each publisher so one busy platform cannot crowd out the others.
  for (const source of PLATFORM_SOURCES) {
    const first = sorted.find(entry => entry.sourceId === source.id);
    if (first) selected.push(first);
  }
  for (const entry of sorted) if (selected.length < MAX_ENTRIES && !selected.some(item => item.url === entry.url) && selected.filter(item => item.sourceId === entry.sourceId).length < 3) selected.push(entry);
  // Keep a reviewed action item visible through its 30-day relevance window.
  for (const entry of reviewed.entries as PlatformAdvisory[]) if (Date.parse(entry.published) >= now - PLATFORM_WINDOW_DAYS * DAY && unique.has(entry.url) && !selected.some(item => item.url === entry.url)) {
    if (selected.length === MAX_ENTRIES) selected.pop();
    selected.push(entry);
  }
  return selected.sort((a, b) => b.published.localeCompare(a.published));
}

export async function refreshPlatformAdvisories(): Promise<PlatformFeed> {
  const now = Date.now();
  const saved = getPlatformSnapshot(now);
  const results = await Promise.allSettled(PLATFORM_SOURCES.map(readSource));
  const entries: PlatformAdvisory[] = [];
  const sources: PlatformSource[] = PLATFORM_SOURCES.map((source, index) => {
    const result = results[index];
    if (result.status === 'fulfilled') {
      entries.push(...result.value.entries);
      return { id: source.id, name: source.name, url: source.url, checkedAt: result.value.checkedAt, status: 'live', latestPublished: result.value.latestPublished };
    }
    entries.push(...saved.entries.filter(entry => entry.sourceId === source.id));
    const previous = saved.sources.find(item => item.id === source.id);
    return { id: source.id, name: source.name, url: source.url, checkedAt: previous?.checkedAt ?? null, status: 'unavailable', latestPublished: previous?.latestPublished ?? null };
  });
  const snapshot = sources.every(source => source.status !== 'live');
  return { checkedAt: snapshot ? saved.checkedAt : new Date(now).toISOString(), snapshot, days: PLATFORM_WINDOW_DAYS, entries: selectPlatformEntries(entries, now), sources };
}

// Cache the tiny normalized result, not 4 raw XML documents. No upstream request per visitor.
export const getPlatformAdvisories = unstable_cache(refreshPlatformAdvisories, ['platform-advisories-v1'], { revalidate: PLATFORM_REFRESH_SECONDS });
