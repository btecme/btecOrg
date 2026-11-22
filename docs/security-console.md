# Security console and WordPress build policy

Updated 2026-11-21. Requested by Brian in the btec-web thread.

## 2026-11-21 coverage update

Owner request: the console missed major relevant CVEs (Contact Form 7 6.2.5, Apache 2.4.71, nginx, PHP) and must refresh at least twice daily.

- Refresh: hourly on-demand revalidation plus a deterministic external warm/check every six hours (00:00, 06:00, 12:00, 18:00 UTC). The checker requests again after background regeneration, validates each source timestamp, and records unavailable/stale data rather than claiming a successful refresh. `/api/security-feed` revalidates hourly; mounted browsers refresh hourly.
- CISA KEV selection now uses KEV `dateAdded`, not the CVE identifier year. Older identifiers newly confirmed as exploited (for example CVE-2025-42884 SAP NetWeaver, CVE-2024-10441 Synology DSM) now appear. WordPress group: up to 3 entries added in the past 365 days. Other platforms: up to 8 entries added in the past 90 days (was 4).
- New "Newly disclosed · web software watchlist" section from the NIST NVD CVE API 2.0, published in the past 30 days. Five requests per refresh, inside the public no-key rate limit (5 requests per rolling 30 seconds): F5 CNA (nginx), exact keyword "Apache HTTP Server", PHP CNA, OpenSSL CNA, keyword "WordPress". `WATCHLIST` in `lib/security-feed.ts` matches each product's own NVD description styles, so add-ons named after a plugin (for example "Ultra Addons for Contact Form 7") are excluded. Plugins: Contact Form 7, WooCommerce, Elementor, Yoast SEO, Gravity Forms, WPForms, Wordfence, Jetpack, Akismet, All in One SEO, LiteSpeed Cache, UpdraftPlus, Really Simple Security.
- Each product shows its total count, critical/high counts, and the top 3 CVEs (KEV-listed first, then severity, then date), each linked to NVD, plus a vendor advisory link. CVEs also in CISA KEV carry an "Exploited · CISA KEV" label. Severity is shown as text, never color only.
- Per-source failure: other sources still render and the missing products are named. All NVD sources failing uses the saved snapshot, labeled.
- The NVD "WordPress" response is about 4 MB, above the 2 MB Next.js data-cache item limit, so Next logs a cache warning and refetches it on each hourly route regeneration. The route output itself (~25 KB) stays ISR-cached for an hour.
- Snapshot (`data/security-feed-snapshot.json`, saved 2026-11-21) now holds the selected KEV entries, the full KEV ID list for exploited labels, and trimmed watchlist NVD records. It lives in `lib/security-snapshot.ts`, which the client loads only after a failed refresh.
- Checks: TypeScript, changed-file ESLint, `git diff --check`, production build (43 routes; `/api/security-feed` 1h revalidate, live sources, no snapshot). Chromium and Firefox at 320/390/768/1024/1440: no page or console overflow, policy link reopen/focus, required items present (nginx, PHP, Apache HTTP Server, Contact Form 7, CVE-2025-42884, CVE-2024-10441, CVE-2026-114432), browser never contacts CISA or NVD, no runtime errors, API-failure snapshot labels, no-JS CISA link. Screenshots: workspace `media/review/btec-cve-coverage/`.

## Public record links

Public NVD destinations were removed at the owner’s request on 2026-11-22. The console links individual vulnerabilities to CVE Program records on cve.org and retains CISA catalog and vendor advisory destinations. NVD remains the server-side aggregation source; its source names, checked timestamps, availability and privacy disclosures remain accurate. This is a link-destination change, not a data-source migration.

## Implementation

- Shared right-side `TransparencyConsole` now starts with public security context, separate from local browser readings.
- `/api/security-feed` fetches the fixed CISA KEV JSON URL, with an 8-second source timeout and hourly Next.js revalidation. Browser requests stay same-origin and contain no console readings.
- `lib/security-feed.ts` validates catalog structure and individual entries, selects by date added to KEV (not identifier year), and sorts by date added (then numeric ID). Shows three WordPress-ecosystem items and eight other recent entries, without duplicate IDs across groups.
- CISA KEV inclusion is the evidence for confirmed exploitation. There is no invented severity score, claim of an unpatched current exploit, or claim that this site/device runs affected software. Entry details link to CISA and NVD for affected versions and mitigations.
- A dated public CISA and NVD snapshot saved November 21 is used if the upstream request fails. Its original dates are displayed and it is labeled as saved data. A client network failure uses the same fallback; a later refresh failure retains the last retrieved data with an explicit failure label. Snapshot dates remain unchanged when sources are unavailable.
- Browser refreshes hourly while mounted. It has a 30-second timeout (longer than the 20-second upstream NVD deadline), aborts on unmount, and uses no third-party embed or runtime dependency.
- Policy link opens a collapsed console, scrolls to the CVE heading and moves keyboard focus. Repeated same-fragment clicks work too. On smaller viewports the existing console stays inline and scrollable.

## Policy and factual timeline

Brian supplied November 2025 as b-tec's cutoff for new WordPress builds. The page preserves this as the business-policy date, not the EssentialPlugin acquisition or public malware-discovery date.

EssentialPlugin was acquired in 2025: the completed-sale case study was already published in July. Research identifies backdoors introduced during 2025, activated April 5–6, 2026, and subsequent plugin closures/protective updates. The page uses the later incident as supporting evidence, not a claim that b-tec reacted to April 2026 reporting in November 2025. It does not accuse the original developer, claim WordPress itself was acquired, or equate all installations with infected sites.

Sources checked November 9:

- https://flippa.com/blog/how-to-sell-a-wordpress-plugin-business-for-6-figures-on-flippa/
- https://anchor.host/someone-bought-30-wordpress-plugins-and-planted-a-backdoor-in-all-of-them/
- https://patchstack.com/articles/critical-supply-chain-compromise-on-20-plugins-by-essentialplugin/
- https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json
- https://cveawg.mitre.org/api/cve/CVE-2026-119977
- https://cveawg.mitre.org/api/cve/CVE-2026-87902
- https://wordpress.org/news/2026/10/wordpress-7-1-4/

## Original November 9 checks (historical, superseded by coverage update above)

- Webpack production build passed, with TypeScript and all 38 generated routes. `/api/security-feed` recorded a 3600-second revalidation interval and returned the live catalog, not fallback.
- Changed-file ESLint and `git diff --check` passed.
- Selection checks passed: identifier-year filtering, ordering, WordPress grouping, malformed entry/catalog handling, next-year rollover, source-offline fallback.
- Chromium and Firefox passed at widths 320, 390, 768, 1024 and 1440 after viewport relayout settled: no horizontal overflow, populated live feed, collapse/reopen, repeated same-hash link, focus transfer, policy cutoff and incident dates, no new service-page em dashes and no runtime errors.
- Browser API-failure checks showed dated saved snapshot. JavaScript-disabled browsers retained the policy text and direct CISA catalog link.
- Browser request observation confirmed there was no direct automatic CISA request.
- Screenshots inspected: desktop console + policy and mobile policy. Local review harness/results: `/tmp/btec-security-review/`; screenshots also in workspace `media/review/btec-security-console/`.
- Preserved the owner's concurrent edit to the service-page experience paragraph from commit c5ac9e4.
