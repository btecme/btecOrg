'use client';

import { useEffect, useState } from 'react';
import { PLATFORM_REFRESH_SECONDS, PLATFORM_WINDOW_DAYS, type PlatformFeed } from '@/lib/platform-advisories';

const checked = (value: string) => new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'UTC', timeZoneName: 'short' }).format(new Date(value));
const published = (value: string) => new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(value));

const current = (feed: PlatformFeed): PlatformFeed => ({ ...feed, entries: feed.entries.filter(entry => Date.parse(entry.published) >= Date.now() - PLATFORM_WINDOW_DAYS * 86400000) });

export default function PlatformAdvisories() {
  const [feed, setFeed] = useState<PlatformFeed | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    let pending = false;
    const update = async () => {
      if (pending) return;
      pending = true;
      try {
        const response = await fetch('/api/platform-advisories', { cache: 'no-store', signal: AbortSignal.any([controller.signal, AbortSignal.timeout(15000)]) });
        if (!response.ok) throw new Error('Advisories unavailable');
        const next: PlatformFeed = await response.json();
        if (!Array.isArray(next.entries) || !Array.isArray(next.sources)) throw new Error('Advisory format unavailable');
        if (!controller.signal.aborted) { setFeed(current(next)); setFailed(false); }
      } catch {
        if (controller.signal.aborted) return;
        const saved = await import('@/lib/platform-advisories-snapshot').then(module => module.getPlatformSnapshot()).catch(() => null);
        if (!controller.signal.aborted) { setFeed(previous => previous ? current(previous) : saved ? current(saved) : null); setFailed(true); }
      } finally { pending = false; }
    };
    void update();
    const timer = window.setInterval(update, PLATFORM_REFRESH_SECONDS * 1000);
    return () => { controller.abort(); window.clearInterval(timer); };
  }, []);

  const missing = feed?.sources.filter(source => source.status !== 'live') ?? [];
  return <div className="console-platforms" aria-labelledby="console-platforms-title">
    <h3 id="console-platforms-title">Major platforms · advisories &amp; incidents</h3>
    <p className="console-feed-note">Microsoft, Google, AWS and major infrastructure. Includes incidents without a CVE. Selected headlines, not complete coverage; source sites may update sooner.</p>
    <p className="console-feed-status" aria-live="polite">{!feed ? failed ? 'Advisories unavailable right now.' : 'Loading platform advisories…' : <>{failed ? 'Refresh failed; showing saved data. ' : feed.snapshot ? 'Saved snapshot; live sources unavailable. ' : 'Checks hourly. '}Sources checked <time dateTime={feed.checkedAt}>{checked(feed.checkedAt)}</time>.{missing.length > 0 && <> {missing.map(source => source.name).join(', ')}: {feed.snapshot ? 'saved data only' : 'live feed unavailable; showing dated saved items where available'}.</>}</>}</p>
    <noscript><p>Read current sources directly: <a href="https://www.microsoft.com/en-us/security/blog/">Microsoft</a>, <a href="https://docs.cloud.google.com/support/bulletins">Google Cloud</a>, <a href="https://aws.amazon.com/security/security-bulletins/">AWS</a>, <a href="https://www.bleepingcomputer.com/news/security/">security reporting</a>.</p></noscript>
    {feed && <>
      {feed.entries.length ? <ul className="console-cves console-platform-entries">{feed.entries.map(entry => <li key={entry.id}>
        <a href={entry.url} target="_blank" rel="noopener noreferrer">{entry.title} <span aria-hidden="true">↗</span></a>
        <strong>{entry.platform} · {entry.kind}</strong>
        <small>{entry.sourceName} · <time dateTime={entry.published}>{published(entry.published)}</time></small>
        <details><summary>Context &amp; guidance</summary><p>{entry.summary}</p>{entry.guidance && <p>{entry.guidance}</p>}{!entry.guidance && <p>See the source for affected services, current status and recommended action.</p>}</details>
      </li>)}</ul> : <p>No matching headlines in the past {feed.days} days. That does not establish that these platforms have no security issues.</p>}
      <details className="console-platform-sources"><summary>Sources &amp; freshness</summary><ul>{feed.sources.map(source => <li key={source.id}>
        <a href={source.url} target="_blank" rel="noopener noreferrer">{source.name} ↗</a>
        <small>{source.status === 'live' ? 'Feed checked' : source.status === 'saved' ? 'Saved feed' : 'Saved data; feed unavailable'}{source.checkedAt && <> · <time dateTime={source.checkedAt}>{checked(source.checkedAt)}</time></>}</small>
      </li>)}</ul></details>
    </>}
  </div>;
}
