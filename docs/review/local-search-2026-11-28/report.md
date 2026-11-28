# b-tec.org live sitemap + llms draft v3 audit

Fetched: **2026-11-28T16:05:52.478405+00:00 → 2026-11-28T16:05:54.053606+00:00** (UTC). Supplemental product checks: see per-row fetchedAt in JSON.

## Summary

- Sitemap GET 200; urlset (not an index), **26 public URLs**, no duplicate entries. Recursive sitemap-index handling was enabled.
- **26/26 GET 200**, zero redirects/status failures; **26/26 present, unique titles** and **26/26 present, unique meta descriptions** within sitemap scope.
- **22/26 exact self-canonicals**. Three missing; one root trailing-slash string mismatch.
- **0 meta/X-Robots-Tag noindex findings**. This is not a robots.txt or rendered-JavaScript crawl audit.
- Draft v3: **20 link occurrences / 18 unique URLs**, all GET 200 without redirects. Six article labels identify the correct articles (three exact titles, three faithful shortened titles).
- BDF and SHOW point to the shared research index, not product-specific destinations; OSP is product-specific. /about is a weak destination for the security/advisory label.
- No source/repo edits, publishing, pushes, paid APIs, Search Console actions, or indexing guarantees. HTTP/meta readiness does not guarantee crawling, indexing, or ranking.

## Canonical exceptions

| URL | Classification | Actual canonical |
|---|---|---|
| https://www.b-tec.org | Exact-string mismatch | https://www.b-tec.org/ |
| https://www.b-tec.org/research | Missing | none |
| https://www.b-tec.org/osp | Missing | none |
| https://www.b-tec.org/first-principles | Missing | none |

The root sitemap entry is `https://www.b-tec.org` and canonical is `https://www.b-tec.org/`. This fails the requested exact-string rule but is not evidence of a distinct HTTP resource or indexing failure. Missing canonicals are separate from explicit wrong-target canonicals.

## Exact sitemap URL rows

Title and description values are preserved in full in audit.json. “Unique” below means within this sitemap snapshot only.

| Sitemap URL | GET | Title | Description | Canonical | fetchedAt (UTC) |
|---|---:|---|---|---|---|
| https://www.b-tec.org | 200 | present, unique | present, unique | root slash mismatch | 2026-11-28T16:05:52.750726+00:00 |
| https://www.b-tec.org/services/websites-domains | 200 | present, unique | present, unique | exact | 2026-11-28T16:05:52.751884+00:00 |
| https://www.b-tec.org/blog | 200 | present, unique | present, unique | exact | 2026-11-28T16:05:52.752760+00:00 |
| https://www.b-tec.org/research | 200 | present, unique | present, unique | missing | 2026-11-28T16:05:52.755484+00:00 |
| https://www.b-tec.org/osp | 200 | present, unique | present, unique | missing | 2026-11-28T16:05:52.951997+00:00 |
| https://www.b-tec.org/first-principles | 200 | present, unique | present, unique | missing | 2026-11-28T16:05:52.965595+00:00 |
| https://www.b-tec.org/standards | 200 | present, unique | present, unique | exact | 2026-11-28T16:05:52.982871+00:00 |
| https://www.b-tec.org/standards/digital-design | 200 | present, unique | present, unique | exact | 2026-11-28T16:05:53.027463+00:00 |
| https://www.b-tec.org/standards/ui-responsiveness | 200 | present, unique | present, unique | exact | 2026-11-28T16:05:53.120509+00:00 |
| https://www.b-tec.org/standards/api-architecture-scalability | 200 | present, unique | present, unique | exact | 2026-11-28T16:05:53.135212+00:00 |
| https://www.b-tec.org/blog/AiAgentAmnesia-Part1 | 200 | present, unique | present, unique | exact | 2026-11-28T16:05:53.149484+00:00 |
| https://www.b-tec.org/blog/AiAgentAmnesia-Part2 | 200 | present, unique | present, unique | exact | 2026-11-28T16:05:53.162523+00:00 |
| https://www.b-tec.org/blog/CheckYourIllusions | 200 | present, unique | present, unique | exact | 2026-11-28T16:05:53.263754+00:00 |
| https://www.b-tec.org/blog/ClawPilled | 200 | present, unique | present, unique | exact | 2026-11-28T16:05:53.282583+00:00 |
| https://www.b-tec.org/blog/CostOfChaos | 200 | present, unique | present, unique | exact | 2026-11-28T16:05:53.284655+00:00 |
| https://www.b-tec.org/blog/DigitalCivilDefense | 200 | present, unique | present, unique | exact | 2026-11-28T16:05:53.306308+00:00 |
| https://www.b-tec.org/blog/IntroducingBASE | 200 | present, unique | present, unique | exact | 2026-11-28T16:05:53.439264+00:00 |
| https://www.b-tec.org/blog/NoEdge | 200 | present, unique | present, unique | exact | 2026-11-28T16:05:53.451782+00:00 |
| https://www.b-tec.org/blog/ProjectGenesis | 200 | present, unique | present, unique | exact | 2026-11-28T16:05:53.455774+00:00 |
| https://www.b-tec.org/blog/TheGateIsOpenAgain | 200 | present, unique | present, unique | exact | 2026-11-28T16:05:53.472317+00:00 |
| https://www.b-tec.org/blog/TheLlamaWhipsBack | 200 | present, unique | present, unique | exact | 2026-11-28T16:05:53.590124+00:00 |
| https://www.b-tec.org/blog/TheRunway | 200 | present, unique | present, unique | exact | 2026-11-28T16:05:53.600607+00:00 |
| https://www.b-tec.org/blog/TwoCups | 200 | present, unique | present, unique | exact | 2026-11-28T16:05:53.611273+00:00 |
| https://www.b-tec.org/blog/WhySovereignDesign | 200 | present, unique | present, unique | exact | 2026-11-28T16:05:53.613457+00:00 |
| https://www.b-tec.org/blog/YesIUsedIt | 200 | present, unique | present, unique | exact | 2026-11-28T16:05:53.708298+00:00 |
| https://www.b-tec.org/blog/YouDontHaveToLoveAI | 200 | present, unique | present, unique | exact | 2026-11-28T16:05:53.717116+00:00 |

## Draft v3 link and label evidence

| Label | Exact URL | GET | Published title | Relevance |
|---|---|---:|---|---|
| Websites and domains | https://www.b-tec.org/services/websites-domains | 200 | Websites & Domains \| Professional websites from $400 \| b-tec | match |
| The Cost of Chaos: Why Systems Fail | https://www.b-tec.org/blog/CostOfChaos | 200 | The Cost of Chaos: Why Systems Fail \| b-tec Signal Log | exact_article_title |
| The Gate Is Open Again | https://www.b-tec.org/blog/TheGateIsOpenAgain | 200 | The Gate Is Open Again \| b-tec Signal Log | exact_article_title |
| Digital Civil Defense | https://www.b-tec.org/blog/DigitalCivilDefense | 200 | Digital Civil Defense \| b-tec Signal Log | exact_article_title |
| The Sovereign Design Approach | https://www.b-tec.org/blog/WhySovereignDesign | 200 | The Sovereign Design Approach: Reclaiming What We Lost \| b-tec Signal Log | accurate_shortened_article_title |
| Your AI Agent Forgets Everything | https://www.b-tec.org/blog/AiAgentAmnesia-Part1 | 200 | Your AI Agent Forgets Everything. Here's Why That's Killing Its Potential. \| b-tec Signal Log | accurate_shortened_article_title |
| The 3-Layer Memory System | https://www.b-tec.org/blog/AiAgentAmnesia-Part2 | 200 | The 3-Layer Memory System That Turns Your AI Agent Into a Digital Twin \| b-tec Signal Log | accurate_shortened_article_title |
| Blog index | https://www.b-tec.org/blog | 200 | Signal Log \| b-tec | match |
| Digital product standards | https://www.b-tec.org/standards | 200 | Digital Product Standards \| b-tec | match |
| Digital design | https://www.b-tec.org/standards/digital-design | 200 | Digital Design Standards \| b-tec | match |
| UI responsiveness | https://www.b-tec.org/standards/ui-responsiveness | 200 | UI Responsiveness Standard \| b-tec | match |
| API architecture and scalability | https://www.b-tec.org/standards/api-architecture-scalability | 200 | API Architecture and Scalability Standard \| b-tec | match |
| First principles | https://www.b-tec.org/first-principles | 200 | First Principles \| b-tec | match |
| Research lab | https://www.b-tec.org/research | 200 | b-tec \| Future Systems | match |
| BDF | https://www.b-tec.org/research | 200 | b-tec \| Future Systems | product_destination_not_specific |
| SHOW | https://www.b-tec.org/research | 200 | b-tec \| Future Systems | product_destination_not_specific |
| OSP | https://www.b-tec.org/osp | 200 | OSP — Open Storage Platform \| b-tec Research | product_specific |
| Security advisories and public data | https://www.b-tec.org/about | 200 | b-tec \| Future Systems | weak_topic_destination |
| Privacy and site preferences | https://www.b-tec.org/privacy | 200 | Privacy & Site Preferences \| b-tec | match |
| Contact form | https://www.b-tec.org/contact | 200 | b-tec \| Future Systems | match |

### Destination relevance findings

- **BDF** — https://www.b-tec.org/research: Links to the shared research index (contains BDF content), not a dedicated product page. Live footer offers /bdf; supplemental GET verified separately.
- **SHOW** — https://www.b-tec.org/research: Links to the shared research index (contains SHOW content), not a dedicated product page. Live footer offers /show; supplemental GET verified separately.
- **Security advisories and public data** — https://www.b-tec.org/about: The /about main content is Vision & Philosophy, not a dedicated advisory page. The shared global Data console contains a security section, so the label is partly supported by site chrome only; SSR placeholders say Loading current CVEs/Loading platform advisories. Dynamic feed data not verified.

Supplemental existing product targets (not changes to draft):

| URL | GET | Title | H1 |
|---|---:|---|---|
| https://www.b-tec.org/bdf | 200 | BDF — A PDF utility for people and agents | BDF |
| https://www.b-tec.org/show | 200 | SHOW: Know which shows pay. | SHOW : Market Vendor Platform |

Scope note: /about and /contact are draft-linked but absent from this sitemap. They and /research share the generic title **b-tec | Future Systems**; sitemap-only title uniqueness still passes because only /research is included. This report does not claim all site pages have unique metadata.

## Evidence and method

`audit.json` contains exact sitemap and current submitted-draft URL rows, HTTP results, full metadata, timestamps, source hashes, and relevance notes. Initial sitemap GETs used at most four concurrent requests; the latest draft-link pass is separately timestamped. Full HTML heads were parsed for metadata, rather than scanning body text. Raw response captures remain local verification artifacts and are not included in this review document set.

This is a production snapshot before the proposed canonical changes, not a report of Google indexing. No Search Console action was taken.
