# Blog discovery and canonical URLs

- The preferred public origin is `https://www.b-tec.org`.
- `app/blog/page.tsx` reads post metadata during server rendering and passes it to `components/BlogIndex.tsx`. Article links must be present in the initial HTML, without a browser request to `/api/posts`.
- The client component owns date sorting only. Preserve the existing card layout, visible copy, URLs and newest/oldest behavior.
- Article metadata in `app/blog/[slug]/page.tsx` emits one self-referencing canonical using the existing case-sensitive slug. Open Graph URLs are not a substitute for a canonical tag.
- `dynamicParams = false` restricts article routes to the build's generated post slugs, so unknown articles return a real 404 rather than a filesystem error. A new post still requires a normal build/deployment.
- Existing article wording and filenames are not changed for indexing optimization.
- Verify the blog with JavaScript disabled; check every article's HTTP status/canonical, date sorting after hydration, unknown-slug 404 behavior, and the existing sitemap.
- HTTP-to-HTTPS redirects and an unindexed favicon are normal. An asset host does not need a searchable root page when its referenced objects work. Do not redirect all missing URLs to the homepage or block asset crawling to make an exclusion report disappear.
- Public crawlability and canonical signals do not prove Google has indexed a page. Search Console inspection and any request for indexing are separate from deployment verification; do not promise a crawl or indexing date.
