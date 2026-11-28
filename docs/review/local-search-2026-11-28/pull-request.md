## Scope

Draft for Brian's review. **Do not merge or publish local pages or replace production llms.txt yet.**

- Fix missing self-canonicals on Research, OSP, and First Principles; give Research specific title/description metadata.
- Add a shared LocalBusiness JSON-LD object to the homepage and Contact, with the same identity and requested Kankakee County / south-suburban service areas.
- Address, telephone, and email are intentionally omitted until Brian confirms the public business details. The draft is not represented as Google rich-result eligible.
- Include the live sitemap audit, latest submitted llms.txt v3 review copy, and four distinct local-service editorial drafts.
- Contact form behavior, existing article text, sitemap routes, and `public/llms.txt` remain unchanged.

## Audit findings

All 26 current sitemap URLs return 200 and have unique titles and descriptions within sitemap scope. Three lack canonicals; draft fixes are included. The root URL's optional terminal slash is harmless, not a separate indexing failure.

Latest llms v3 is preserved byte-for-byte in `docs/drafts/llms-v3.txt`, not deployed to `/llms.txt`. All linked destinations are checked; remaining copy/relevance notes are in the review README. Product URLs exist even though several are not currently in the sitemap.

## Review documents

- [Review summary and owner decisions](https://github.com/btecme/btecOrg/blob/draft/local-search-review-20261128/docs/review/local-search-2026-11-28/README.md)
- [Live audit report](https://github.com/btecme/btecOrg/blob/draft/local-search-review-20261128/docs/review/local-search-2026-11-28/report.md)
- [Latest submitted llms.txt v3](https://github.com/btecme/btecOrg/blob/draft/local-search-review-20261128/docs/drafts/llms-v3.txt)
- [Four local service drafts](https://github.com/btecme/btecOrg/blob/draft/local-search-review-20261128/docs/drafts/local-services/README.md)

The service drafts address different needs and use verified local references: business location/IT planning, resident e-waste/repair decisions, actual visitor information for websites, and parcel-specific permit jurisdiction for property work. They create no public page routes.

## Verification

- Production build and changed-source ESLint.
- Parse initial HTML JSON-LD on both target routes with JavaScript disabled; verify shared identity, service areas, and absence of unconfirmed details.
- Visible homepage and Contact copy unchanged at 390px and 1440px.
- Draft sitemap status/metadata/canonicals checked locally.
- Draft service routes remain 404 and absent from sitemap; served llms.txt still equals the currently approved public file.

One pre-existing OSP apostrophe is escaped for the changed-file lint check; rendered wording is unchanged.

## Before merge

Brian to review the drafts, approve the final llms.txt revision separately, and confirm the public business name/address/email plus a public phone number or explicit omission. No ranking, crawling or indexing guarantee; no Search Console action was taken.
