## Release approval — 2026-11-28

Brian approved this review package. The canonical fixes, business schema and exact reviewed v3 `public/llms.txt` are approved for release. Brian explicitly confirmed the reviewed name, address and email; these are included in schema. Telephone remains omitted because none was supplied. The four local-service documents remain drafts outside site routes and sitemap.

The audit and verification records below describe the pre-release review snapshot; statements about an unchanged production file refer to that snapshot. The approved v3 source SHA-256 is `223db3c54c1365594651df3d4c1f766a9e13393463fcf1aa4e86e404d954134f`.

---

# Local search and structured-data review

Status: review branch pushed; draft pull-request creation is pending GitHub Pull requests write access. No main-branch deployment is authorized by this review request. The prepared PR description is in [pull-request.md](pull-request.md).

## Live audit

The [full report](report.md) and [machine-readable results](audit.json) record the production snapshot before these draft changes.

- 26/26 sitemap URLs return 200 and have present, unique titles and meta descriptions within sitemap scope.
- Three have no canonical: `/research`, `/osp`, `/first-principles`.
- The homepage sitemap URL omits the terminal slash while its canonical includes it. These are the same root resource, not evidence of an indexing defect; no redirect or root canonical change is proposed.
- No audited page has a noindex directive. These checks do not prove Google indexing.
- Eight existing public routes are absent from the sitemap: `/about`, `/alignment`, `/base`, `/bdf`, `/contact`, `/privacy`, `/services`, `/show`. Sitemap completeness is separate from the requested in-sitemap audit; no routes are added in this PR.

## Proposed code changes

- Add exact self-canonicals to the three pages above. Give Research a page-specific title and description instead of the inherited generic site metadata.
- Add one shared `LocalBusiness` JSON-LD object to homepage and Contact only. Both use `https://www.b-tec.org/#business` as the identity.
- Name: b-tec. Service areas: Kankakee County, Illinois; south suburbs of Chicago, Illinois.
- **Address, telephone and email are intentionally absent pending owner confirmation.** No fabricated number, placeholder value, opening hours, geo-coordinates, ratings or qualifications are emitted.
- The current minimal object is syntactically valid Schema.org JSON-LD, not a claim of Google LocalBusiness rich-result eligibility. An address is needed before treating the Google-specific business profile as complete.
- Contact form code, payload, destination, validation and submission behavior are unchanged. Contact receives the schema through a server layout around the existing client page.

## Owner decisions before merge

Please confirm the public business name, mailing/service address, email and any public business phone. Existing reviewed llms.txt lists **b-tec**, **744 Olde Oak Drive, Bourbonnais, IL 60914**, and **hello@b-tec.org**. No public phone was found in the current site source. An address on a previous file does not override the explicit confirmation gate for this structured-data addition. Confirm whether the address is appropriate for public business structured data rather than implying a walk-in storefront. The schema does not claim a storefront.

## llms.txt v3

[Submitted v3](../../drafts/llms-v3.txt) is preserved byte-for-byte as an editorial draft. `public/llms.txt` remains unchanged. The latest audit checks all 21 distinct submitted destinations (all return 200), but HTTP availability alone is not destination relevance.

Brian updated the same source file during review to point BDF and SHOW at their dedicated pages and to link BASE. That latest revision is the one staged here, byte-for-byte.

Remaining review notes for an approved next version:

1. SHOW's live description says free web app, not beta. Keep the product's actual stage.
2. BASE's live homepage status is active development / UI/UX alpha; the link is now present.
3. Link Security advisories directly to `https://www.b-tec.org/#console-security`, not `/about`, whose main content is Vision & Philosophy. Public source attribution should not imply NVD alone provides complete coverage.
4. Keep supplied historical article titles/slugs intact. In newly written descriptions use the site's current terminology, “digital agents,” rather than introducing new “AI agents” wording. Do not rename published article titles or URLs.

The product pages exist even though they are absent from the current sitemap; the submitted claim that all these product links came from the sitemap is not supported by the current production snapshot. The exact submitted copy is retained for review rather than silently edited.

After Brian approves a final version: update only `public/llms.txt`, verify the committed file is the approved copy, deploy, then GET `/llms.txt` for 200/text/plain and exact-byte parity. Current production still serves the previously approved 48-line version.

## Local service copy

[Four distinct local-service drafts](../../drafts/local-services/README.md) are documents only. No page routes, internal navigation links or sitemap entries are created. Each includes real local sources and explicit review notes; hypothetical customer situations are not represented as client work. Brian's review should settle any missing operational detail before implementation.

## Verification

The production build and changed-source lint pass. Local checks parse JSON-LD from initial HTML without JavaScript, verify shared identity and exact service areas on both target routes, ensure unconfirmed fields are absent, and compare visible homepage/Contact text to production. Draft-only service routes must remain 404 and absent from the sitemap; `/llms.txt` must remain the approved production copy. All 26 sitemap pages in the draft build pass status, unique title/description and self-canonical checks, treating the optional slash on the root URL as equivalent. See `local-sitemap.json` and `local-verification.json` for observed results.

No Search Console submissions, indexing guarantees, paid search API calls, runtime model calls or scheduled crawling are added by this PR.
