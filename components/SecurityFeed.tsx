'use client';

import { useEffect, useState } from 'react';
import PlatformAdvisories from './PlatformAdvisories';
import { CISA_CATALOG_URL, CVE_RECORD_URL, type DisclosedEntry, type DisclosedFeed, type SecurityEntry, type SecurityFeed as Feed } from '@/lib/security-feed';

const date = (value: string) => new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(value));
const severity = (entry: DisclosedEntry) => entry.severity ? `${entry.severity[0]}${entry.severity.slice(1).toLowerCase()} ${entry.score?.toFixed(1) ?? ''}`.trim() : 'Not yet scored';

function Entries({ entries }: { entries: SecurityEntry[] }) {
  return <ul className="console-cves">{entries.map(entry => <li key={entry.id}>
    <a href={`${CISA_CATALOG_URL}?field_cve=${entry.id}`} target="_blank" rel="noopener noreferrer">{entry.id} <span aria-hidden="true">↗</span></a>
    <strong>{entry.vendor} · {entry.product}</strong>
    <span>{entry.title}</span>
    <small>Added to CISA KEV <time dateTime={entry.added}>{date(entry.added)}</time></small>
    <details><summary>What it means</summary><p>{entry.summary}</p><a href={`${CVE_RECORD_URL}${entry.id}`} target="_blank" rel="noopener noreferrer">CVE record and references ↗</a></details>
  </li>)}</ul>;
}

function Disclosed({ disclosed }: { disclosed: DisclosedFeed }) {
  return <ul className="console-cves console-disclosed">{disclosed.products.map(product => <li key={product.key}>
    <strong>{product.name} <span className="console-kind">· {product.kind}</span></strong>
    <small>{product.total} disclosed in {disclosed.days} days{product.critical ? ` · ${product.critical} critical` : ''}{product.high ? ` · ${product.high} high` : ''}</small>
    <ul>{product.entries.map(entry => <li key={entry.id}>
      <a href={`${CVE_RECORD_URL}${entry.id}`} target="_blank" rel="noopener noreferrer">{entry.id} <span aria-hidden="true">↗</span></a>
      <span className="console-severity" data-severity={entry.severity?.toLowerCase() ?? 'unscored'}>{severity(entry)}</span>
      {entry.exploited && <span className="console-severity" data-severity="exploited">Exploited · CISA KEV</span>}
      <small>Published <time dateTime={entry.published}>{date(entry.published)}</time></small>
      <details><summary>What it means</summary><p>{entry.summary}</p></details>
    </li>)}</ul>
    <a href={product.advisory} target="_blank" rel="noopener noreferrer">{product.total > product.entries.length ? `${product.total - product.entries.length} more · ` : ''}Vendor advisories and fixes ↗</a>
  </li>)}</ul>;
}

export default function SecurityFeed() {
  const [feed, setFeed] = useState<Feed | null>(null);
  const [unavailable, setUnavailable] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    const update = async () => {
      try {
        const response = await fetch('/api/security-feed', { signal: AbortSignal.any([controller.signal, AbortSignal.timeout(30000)]), cache: 'no-store' });
        if (!response.ok) throw new Error('Feed unavailable');
        const next: Feed = await response.json();
        if (!Array.isArray(next.wordpress) || !Array.isArray(next.latest) || !Array.isArray(next.disclosed?.products)) throw new Error('Feed format unavailable');
        if (!controller.signal.aborted) { setFeed(next); setUnavailable(false); }
      } catch {
        if (controller.signal.aborted) return;
        const saved = await import('@/lib/security-snapshot').then(module => module.getSecuritySnapshot()).catch(() => null);
        if (controller.signal.aborted) return;
        setFeed(previous => previous ?? saved);
        setUnavailable(true);
      }
    };
    void update();
    const timer = window.setInterval(update, 60 * 60 * 1000);
    return () => { controller.abort(); window.clearInterval(timer); };
  }, []);

  const disclosed = feed?.disclosed;
  return <section className="console-security" aria-labelledby="console-security">
    <h2 id="console-security" tabIndex={-1}><span aria-hidden="true">01 / </span>Security advisories &amp; CVEs</h2>
    <p>Vulnerabilities with confirmed exploitation from <a href={CISA_CATALOG_URL} target="_blank" rel="noopener noreferrer">CISA’s Known Exploited Vulnerabilities catalog ↗</a>, plus newly disclosed issues in common web software and major-platform security incidents.</p>
    <p className="console-feed-note">Public security context, not a scan of this site or your device. A CVE is a tracked vulnerability; CISA lists one once it has been exploited in the wild.</p>
    <div aria-live="polite" className="console-feed-status">
      {!feed ? <p>{unavailable ? 'Current CVEs are unavailable right now. ' : 'Loading current CVEs…'}{unavailable && <a href={CISA_CATALOG_URL}>Read the CISA catalog directly.</a>}</p> : <p>{feed.snapshot ? 'Saved snapshot; CISA feed unavailable. ' : unavailable ? 'Refresh failed; showing last retrieved data. ' : 'Refreshes hourly. '}CISA catalog updated <time dateTime={feed.catalogUpdated}>{date(feed.catalogUpdated)}</time>. NVD checked <time dateTime={feed.disclosed.retrievedAt}>{date(feed.disclosed.retrievedAt)}</time>{feed.disclosed.snapshot ? ' (saved snapshot)' : ''}.{(feed.snapshot || unavailable) && <> Data saved <time dateTime={feed.retrievedAt}>{date(feed.retrievedAt)}</time>.</>}</p>}
    </div>
    <PlatformAdvisories />
    {feed && disclosed && <>
      <h3>WordPress ecosystem · exploited</h3>
      {feed.wordpress.length ? <Entries entries={feed.wordpress} /> : <p>No WordPress entries added to CISA KEV in the past year. That does not mean there are no vulnerabilities.</p>}
      <a className="console-policy-link" href="/services/websites-domains#wordpress-policy">Why our new builds don’t use WordPress →</a>
      <h3>Latest exploited across other platforms</h3>
      {feed.latest.length ? <Entries entries={feed.latest} /> : <p>No other entries added to CISA KEV in the past 90 days.</p>}
      <p className="console-feed-note">Ordered by date added to CISA KEV, so older CVE identifiers appear when exploitation is newly confirmed.</p>
      <h3>Newly disclosed · web software watchlist</h3>
      <p className="console-feed-note">Published to NVD in the past {disclosed.days} days for web servers, PHP, OpenSSL, WordPress core and widely used plugins. Not yet confirmed exploited unless marked. Severity is the published CVSS rating.</p>
      {disclosed.unavailable.length > 0 && <p className="console-feed-status">NVD data for {disclosed.unavailable.join(', ')} is unavailable right now.</p>}
      {disclosed.products.length ? <Disclosed disclosed={disclosed} /> : disclosed.unavailable.length ? null : <p>No watchlist disclosures in the past {disclosed.days} days.</p>}
      <p className="console-feed-note">Not a complete list of vulnerabilities. See each advisory for affected versions and fixes.</p>
    </>}
    <noscript><p>Enable JavaScript for this feed, or <a href={CISA_CATALOG_URL}>read the CISA catalog directly</a>.</p></noscript>
  </section>;
}
