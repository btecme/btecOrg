export const CISA_FEED_URL = 'https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json';
export const CISA_CATALOG_URL = 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog';
export const NVD_API_URL = 'https://services.nvd.nist.gov/rest/json/cves/2.0';
export const NVD_DETAIL_URL = 'https://nvd.nist.gov/vuln/detail/';

const DAY = 24 * 60 * 60 * 1000;
export const KEV_WORDPRESS_DAYS = 365;
export const KEV_LATEST_DAYS = 90;
export const DISCLOSED_DAYS = 30;
const KEV_LATEST_COUNT = 8;
const DISCLOSED_PER_PRODUCT = 3;

export type SecurityEntry = { id: string; vendor: string; product: string; title: string; summary: string; added: string };
export type Severity = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
export type DisclosedEntry = { id: string; published: string; severity: Severity | null; score: number | null; summary: string; exploited: boolean };
export type DisclosedProduct = { key: string; name: string; kind: string; advisory: string; total: number; critical: number; high: number; latest: string; entries: DisclosedEntry[] };
export type DisclosedFeed = { retrievedAt: string; snapshot: boolean; days: number; unavailable: string[]; products: DisclosedProduct[] };
export type SecurityFeed = { catalogUpdated: string; retrievedAt: string; snapshot: boolean; wordpress: SecurityEntry[]; latest: SecurityEntry[]; disclosed: DisclosedFeed };

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null;
const isText = (value: unknown): value is string => typeof value === 'string' && value.length > 0 && value.length <= 3000;
const isCve = (value: unknown): value is string => typeof value === 'string' && /^CVE-\d{4}-\d{4,}$/.test(value);
const isDate = (value: unknown): value is string => typeof value === 'string' && Number.isFinite(Date.parse(value));
const byNewestId = (a: string, b: string) => b.localeCompare(a, 'en', { numeric: true });

// NVD sources, at most five requests per refresh to stay inside the public (no API key) rate limit.
type NvdSource = 'nginx' | 'httpd' | 'php' | 'openssl' | 'wordpress';
export const NVD_SOURCES: Record<NvdSource, Record<string, string>> = {
  nginx: { sourceIdentifier: 'f5sirt@f5.com' },
  httpd: { keywordSearch: 'Apache HTTP Server', keywordExactMatch: '' },
  php: { sourceIdentifier: 'security@php.net' },
  openssl: { sourceIdentifier: 'openssl-security@openssl.org' },
  wordpress: { keywordSearch: 'WordPress' },
};

// Matches a plugin's own NVD description styles (WPScan, Wordfence, Patchstack), not add-ons named after it.
const plugin = (name: string) => new RegExp(`^The ${name}(?: (?:Premium|Pro|PRO|Lite))?(?:(?::| [–-]) [^.]*?)? (?:WordPress plugin|plugin for WordPress)|\\bin (?:[A-Z][\\w.]*(?: [A-Z][\\w.]*){0,2} )?${name}(?: Premium| Pro)? (?:allows|<=|from|through|before)\\b`);

type Watch = { key: string; name: string; kind: string; source: NvdSource; match: RegExp; advisory: string };
export const WATCHLIST: Watch[] = [
  { key: 'nginx', name: 'nginx', kind: 'Web server', source: 'nginx', match: /NGINX (?:Plus|Open Source)/, advisory: 'https://nginx.org/en/security_advisories.html' },
  { key: 'httpd', name: 'Apache HTTP Server', kind: 'Web server', source: 'httpd', match: /Apache HTTP Server/, advisory: 'https://httpd.apache.org/security/vulnerabilities_24.html' },
  { key: 'php', name: 'PHP', kind: 'Language runtime', source: 'php', match: /./, advisory: 'https://www.php.net/ChangeLog-8.php' },
  { key: 'openssl', name: 'OpenSSL', kind: 'TLS library', source: 'openssl', match: /./, advisory: 'https://openssl-library.org/news/vulnerabilities/' },
  { key: 'wordpress', name: 'WordPress core', kind: 'CMS', source: 'wordpress', match: /^WordPress(?: Core)? (?:is|before|through|versions?|prior|contains|allows|from|up|\d)/i, advisory: 'https://wordpress.org/news/category/security/' },
  ...([
    ['contact-form-7', 'Contact Form 7', 'Contact Form 7'],
    ['woocommerce', 'WooCommerce', 'WooCommerce'],
    ['elementor', 'Elementor', 'Elementor(?: Website Builder)?'],
    ['wordpress-seo', 'Yoast SEO', 'Yoast SEO'],
    ['gravityforms', 'Gravity Forms', 'Gravity Forms'],
    ['wpforms-lite', 'WPForms', 'WPForms'],
    ['wordfence', 'Wordfence', 'Wordfence(?: Security)?'],
    ['jetpack', 'Jetpack', 'Jetpack'],
    ['akismet', 'Akismet', 'Akismet(?: Anti-?[Ss]pam)?'],
    ['all-in-one-seo-pack', 'All in One SEO', 'All in One SEO(?: Pack)?'],
    ['litespeed-cache', 'LiteSpeed Cache', 'LiteSpeed Cache'],
    ['updraftplus', 'UpdraftPlus', 'UpdraftPlus'],
    ['really-simple-ssl', 'Really Simple Security', 'Really Simple (?:Security|SSL)'],
  ] as const).map(([slug, name, pattern]) => ({ key: slug, name, kind: 'WordPress plugin', source: 'wordpress' as const, match: plugin(pattern), advisory: slug === 'gravityforms' ? 'https://www.gravityforms.com/security/' : `https://wordpress.org/plugins/${slug}/#developers` })),
];

export function selectKev(catalog: unknown, now: number) {
  if (!isObject(catalog) || !isText(catalog.dateReleased) || !isDate(catalog.dateReleased) || !Array.isArray(catalog.vulnerabilities)) throw new Error('Invalid CISA catalog');
  const entries: SecurityEntry[] = catalog.vulnerabilities.flatMap((entry: unknown) => {
    if (!isObject(entry) || !isCve(entry.cveID)) return [];
    if (![entry.vendorProject, entry.product, entry.vulnerabilityName, entry.shortDescription].every(isText) || typeof entry.dateAdded !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(entry.dateAdded) || !isDate(entry.dateAdded)) return [];
    return [{ id: entry.cveID, vendor: entry.vendorProject as string, product: entry.product as string, title: entry.vulnerabilityName as string, summary: entry.shortDescription as string, added: entry.dateAdded }];
  });
  // Ordered by when CISA confirmed exploitation, so newly listed older CVE identifiers still appear.
  entries.sort((a, b) => b.added.localeCompare(a.added) || byNewestId(a.id, b.id));
  const within = (entry: SecurityEntry, days: number) => Date.parse(entry.added) >= now - days * DAY;
  const wordpress = entries.filter(entry => /wordpress/i.test(`${entry.vendor} ${entry.product}`) && within(entry, KEV_WORDPRESS_DAYS)).slice(0, 3);
  const wordpressIds = new Set(wordpress.map(entry => entry.id));
  return { catalogUpdated: catalog.dateReleased, wordpress, latest: entries.filter(entry => !wordpressIds.has(entry.id) && within(entry, KEV_LATEST_DAYS)).slice(0, KEV_LATEST_COUNT), exploited: new Set(entries.map(entry => entry.id)) };
}

const SEVERITY_RANK: Record<string, number> = { CRITICAL: 4, HIGH: 3, MEDIUM: 2, LOW: 1 };

function cvss(metrics: unknown): { severity: Severity | null; score: number | null } {
  if (!isObject(metrics)) return { severity: null, score: null };
  for (const key of ['cvssMetricV40', 'cvssMetricV31', 'cvssMetricV30']) {
    const list = Array.isArray(metrics[key]) ? (metrics[key] as unknown[]).filter(isObject) : [];
    const metric = list.find(item => item.type === 'Primary') ?? list[0];
    const data = metric && isObject(metric.cvssData) ? metric.cvssData : null;
    if (data && typeof data.baseSeverity === 'string' && data.baseSeverity in SEVERITY_RANK && typeof data.baseScore === 'number') return { severity: data.baseSeverity as Severity, score: data.baseScore };
  }
  return { severity: null, score: null };
}

export type NvdResults = Partial<Record<NvdSource, unknown>>;

export function selectDisclosed(results: NvdResults, exploited: Set<string>, now: number, retrievedAt: string, snapshot = false): DisclosedFeed {
  const since = now - DISCLOSED_DAYS * DAY;
  const parsed = new Map<NvdSource, { id: string; published: string; description: string; metrics: unknown }[]>();
  for (const [source, body] of Object.entries(results) as [NvdSource, unknown][]) {
    if (!isObject(body) || !Array.isArray(body.vulnerabilities)) continue;
    parsed.set(source, body.vulnerabilities.flatMap((item: unknown) => {
      const cve = isObject(item) && isObject(item.cve) ? item.cve : null;
      if (!cve || !isCve(cve.id) || !isDate(cve.published) || Date.parse(cve.published) < since || cve.vulnStatus === 'Rejected' || !Array.isArray(cve.descriptions)) return [];
      const description = cve.descriptions.find(text => isObject(text) && text.lang === 'en');
      if (!isObject(description) || typeof description.value !== 'string' || !description.value.trim()) return [];
      return [{ id: cve.id, published: cve.published, description: description.value.replace(/\s+/g, ' ').trim(), metrics: cve.metrics }];
    }));
  }
  const products: DisclosedProduct[] = WATCHLIST.flatMap(watch => {
    const matches = (parsed.get(watch.source) ?? []).filter(item => watch.match.test(item.description));
    if (!matches.length) return [];
    const entries: DisclosedEntry[] = matches.map(item => ({
      id: item.id, published: item.published, ...cvss(item.metrics), exploited: exploited.has(item.id),
      summary: item.description.length > 600 ? `${item.description.slice(0, 597).trimEnd()}…` : item.description,
    }));
    entries.sort((a, b) => Number(b.exploited) - Number(a.exploited) || (SEVERITY_RANK[b.severity ?? ''] ?? 0) - (SEVERITY_RANK[a.severity ?? ''] ?? 0) || (b.score ?? 0) - (a.score ?? 0) || b.published.localeCompare(a.published) || byNewestId(a.id, b.id));
    return [{
      key: watch.key, name: watch.name, kind: watch.kind, advisory: watch.advisory, total: entries.length,
      critical: entries.filter(entry => entry.severity === 'CRITICAL').length, high: entries.filter(entry => entry.severity === 'HIGH').length,
      latest: entries.reduce((latest, entry) => entry.published > latest ? entry.published : latest, ''), entries: entries.slice(0, DISCLOSED_PER_PRODUCT),
    }];
  });
  const top = (product: DisclosedProduct) => SEVERITY_RANK[product.entries[0]?.severity ?? ''] ?? 0;
  products.sort((a, b) => Number(b.entries.some(entry => entry.exploited)) - Number(a.entries.some(entry => entry.exploited)) || top(b) - top(a) || b.latest.localeCompare(a.latest));
  const unavailable = [...new Set(WATCHLIST.filter(watch => !parsed.has(watch.source)).map(watch => watch.source === 'wordpress' ? 'WordPress' : watch.name))];
  return { retrievedAt, snapshot, days: DISCLOSED_DAYS, unavailable, products };
}

export function nvdUrl(source: NvdSource, now: number) {
  // Whole-day bounds keep each request URL stable for a day, so the hourly data cache stays effective.
  const day = (time: number) => new Date(time).toISOString().slice(0, 10);
  const params = new URLSearchParams({ ...NVD_SOURCES[source], pubStartDate: `${day(now - DISCLOSED_DAYS * DAY)}T00:00:00.000Z`, pubEndDate: `${day(now)}T23:59:59.999Z`, resultsPerPage: '2000' });
  return `${NVD_API_URL}?${params}`;
}

async function getJson(url: string, timeout: number) {
  const response = await fetch(url, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(timeout) });
  if (!response.ok) throw new Error(`Source unavailable: ${response.status}`);
  return response.json() as Promise<unknown>;
}

export async function getSecurityFeed(): Promise<SecurityFeed> {
  const now = Date.now();
  const retrievedAt = new Date(now).toISOString();
  const sources = Object.keys(NVD_SOURCES) as NvdSource[];
  const [catalog, ...nvd] = await Promise.allSettled([getJson(CISA_FEED_URL, 8000), ...sources.map(source => getJson(nvdUrl(source, now), 20000))]);
  const { getSecuritySnapshot, savedExploited } = await import('./security-snapshot');
  const saved = getSecuritySnapshot();
  let kev: ReturnType<typeof selectKev> | null = null;
  try { if (catalog.status === 'fulfilled') kev = selectKev(catalog.value, now); } catch { kev = null; }
  const results: NvdResults = {};
  nvd.forEach((result, index) => { if (result.status === 'fulfilled') results[sources[index]] = result.value; });
  const exploited = kev?.exploited ?? savedExploited();
  const disclosed = Object.keys(results).length ? selectDisclosed(results, exploited, now, retrievedAt) : saved.disclosed;
  if (!kev) return { ...saved, disclosed };
  return { catalogUpdated: kev.catalogUpdated, retrievedAt, snapshot: false, wordpress: kev.wordpress, latest: kev.latest, disclosed };
}
