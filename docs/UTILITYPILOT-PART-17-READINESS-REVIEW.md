# UtilityPilot Part 17: relationship transparency and final readiness review

Date: 22 December 2026. Status: **local review complete; not deployed or released; owner release decisions remain.** This document is internal and is not copied into `dist/`.

## Scope and constraints

- Owner-confirmed facts used: CompareForge, Bazmino Creatives, CalculatorMe and DatePilot are affiliated with the UtilityPilot operator; the existing links are unpaid placements and generate no affiliate commissions.
- No routes, URLs, canonical paths or sitemap entries were added, removed or changed: 43 tools, 20 guides, 83 HTML routes and 81 sitemap URLs.
- No commit, push, deployment or production change was made. No release date was invented and no reviewed page dates were advanced.
- No owner fact was invented: surnames, biography, credentials, legal entity, ownership percentages, payment terms, response-time targets and other relationships remain unconfirmed.
- Local repository/build state and live production state are reported separately.

## A. Files changed

Part 17 delta (earlier uncommitted Parts 11-16 work remains in the working tree):

| File | Change |
|---|---|
| `src/data/relationships.mjs` | New registry for the four affiliated services, a shared names list, and one disclosure helper so wording stays consistent. |
| `src/data/guides.mjs` | Rewrote the CompareForge, Bazmino Creatives and CalculatorMe recommendations neutrally and placed a disclosure immediately after each linked paragraph. |
| `src/data/longform-guides.mjs` | Rewrote the DatePilot guide recommendation and placed the disclosure immediately after that paragraph. |
| `src/data/new-content.mjs` | Rewrote the DatePilot Unix Timestamp tool recommendation and placed the disclosure immediately after that paragraph. |
| `src/trust.mjs` | Replaced the earlier generic external-recommendation wording in the editorial policy with the confirmed affiliation statement and affiliate/tracking explanation. |
| `src/styles.css` | Added `.relationship-note` with a visible left rule and tinted background. |
| `tests/part17.test.mjs` | New unit tests for registry, wording, adjacency, plain link attributes, absence of old promotional copy and editorial-policy consistency. |
| `tests/part17-browser.mjs` | New Chrome/Playwright and axe checks at 390 and 1366 pixels for all five recommendation pages and the editorial policy. |
| `tests/part16.test.mjs` | Updated editorial-policy assertions that previously checked the superseded wording. |
| `tests/part16-browser.mjs` | Updated old external-link contexts and editorial-policy assertions for the revised content. |
| `package.json` | Added `tests/part17.test.mjs` to `npm test`. |
| `docs/UTILITYPILOT-PART-17-READINESS-REVIEW.md` | This final readiness review and draft changelog. |

Generated output (`dist/`) was rebuilt locally. No source route, URL, navigation or sitemap structure changed.

## B. Relationship disclosure

The owner supplied the affiliation and unpaid status. It is now disclosed in two places:

1. **Adjacent to every public recommendation.** Each of the five mentions is immediately followed by a visible paragraph using this wording:

   > **Relationship:** [Service] is affiliated with UtilityPilot’s operator. This is a related resource, not a paid placement; UtilityPilot receives no affiliate commission for the link.

2. **In the editorial policy** under a new visible heading, “Affiliated services and external links”:

   > Some services referenced on UtilityPilot are affiliated with the site’s operator: CompareForge, Bazmino Creatives, CalculatorMe and DatePilot. Links to them are provided as related resources, not paid placements, and UtilityPilot does not receive affiliate commissions for these links. The relationship is disclosed near each mention, and the current links use plain URLs with no affiliate tracking parameters.

The policy also says other external references support a technical explanation and do not imply endorsement, and that a link does not guarantee destination results. It retains the commitment to label future sponsored or affiliate-tracked mentions.

The disclosure is not hidden, collapsed or only placed in the footer. It renders as a standard visible paragraph in the article flow; automated checks confirmed visible rendering, no horizontal overflow and zero axe violations at 390 and 1366 pixels. No disclosure was added to unrelated pages.

## C. External links

| Service | Destination | Public occurrence(s) | Anchor attributes |
|---|---|---|---|
| CompareForge | `https://compareforge.online/` | `/guides/compare-lists-and-text/` (1) | `<a href="...">CompareForge</a>` only |
| Bazmino Creatives | `https://bazminocreatives.com/` | `/guides/url-encoding-and-tracking/` (1) | `<a href="...">Bazmino Creatives</a>` only |
| CalculatorMe | `https://calculatorme.org/` | `/guides/color-contrast-method/` (1) | `<a href="...">CalculatorMe</a>` only |
| DatePilot | `https://datepilot.online/` | `/guides/unix-time-seconds-milliseconds-zones/` (1) and `/tools/developer/unix-timestamp/` (1) | `<a href="...">DatePilot</a>` only |

- Four destinations, five public anchors. The editorial policy names the services without linking them.
- No `rel`, `target`, redirect wrapper, query string, fragment, UTM parameter or tracking parameter is present on any of the five anchors.
- `rel="sponsored"` was deliberately not added: these are unpaid affiliated-resource links, not paid or commission-generating placements. That conclusion depends on the owner-confirmed compensation facts and must be revisited if compensation changes.
- Built-output audit found exactly the five anchors above and no old promotional wording. All five destination root URLs returned HTTP 200 with no redirect on the 22 December 2026 check.
- Source and built-output checks found no other public occurrences of the four destination domains outside the registry, the five links and the plain-text policy names.

## D. Promotional content

The five old recommendations were rewritten to remove promotional tone and unsupported capability or service claims. The links were kept.

| Page | Previous wording (summary) | Current wording |
|---|---|---|
| `/guides/compare-lists-and-text/` | “a dedicated side-by-side tool such as CompareForge keeps the differences structured” | A separate comparison tool is more appropriate for products or specification sheets; CompareForge is a related resource for that kind of comparison. |
| `/guides/url-encoding-and-tracking/` | “teams planning the paid, organic and lifecycle work ... often involve a full-funnel marketing partner such as Bazmino Creatives” | Tags measure attributed visits and do not plan or manage a campaign; for work beyond URL setup, the affiliated Bazmino Creatives site is a related resource. |
| `/guides/color-contrast-method/` | “offers a broad set of free online calculators” | For general arithmetic outside colour contrast, CalculatorMe is a related calculator resource. |
| `/guides/unix-time-seconds-milliseconds-zones/` | “a dedicated date and time toolkit like DatePilot handles those calculations” | Lists calendar follow-on tasks this converter does not perform and calls DatePilot a related resource. |
| `/tools/developer/unix-timestamp/` | “DatePilot covers those calculations” | Lists calendar tasks this converter does not provide and calls DatePilot a related resource. |

Removed phrases included “full-funnel marketing partner”, “dedicated side-by-side tool such as”, “broad set of free online calculators”, “dedicated date and time toolkit like”, “handles those calculations” and “covers those calculations”. No built HTML page contains those phrases.

## E. Part 16 verification

The Part 16 trust improvements remain in place and pass after the Part 17 text changes:

- Contact page still gives the confirmed operator and email, makes no reply-time promise, and exposes the configured report recipient.
- Author and methodology pages still distinguish the main Chrome suite from the separate Edge pass and state coverage limits. No universal browser or screen-reader claim was introduced.
- Editorial policy still explains AI-assisted drafting and final operator responsibility, now with the confirmed affiliation section.
- Organization, WebSite, WebPage and guide Article schema still pass at desktop and mobile widths; `author.sameAs` remains empty.
- The Part 16 report’s earlier “relationships unknown/unconfirmed” status is superseded for the four named services by the owner’s Part 17 confirmation. Its historical test evidence is updated to the new wording and passes.
- Trust-page reviewed dates remain at 3 December 2026 and the public changelog latest entry remains 4 December 2026. Part 17 local work has no published changelog date.

## F. Site-wide audit

- Inventory: **43 tools, 20 guides, 83 HTML routes, 81 sitemap URLs**.
- Internal links checked: **3,996**; duplicate titles: **0**; duplicate descriptions: **0**.
- Built HTML audit: 84 HTML files including the root 404 fallback; **5 disclosure notes** on the five expected pages; **5 plain affiliated anchors**; **0** forbidden old promotional phrases.
- Contact email audit: `bazminoadsense@gmail.com` appears in all 83 route HTML files (92 occurrences); the root `404.html` adds one, giving 84 files / 93 occurrences.
- Metadata and structured-data audits passed with no route, breadcrumb, canonical or sitemap changes.
- **Local versus production:** the rebuilt local site contains the disclosures and neutral wording. On 22 December 2026, fetched public pages still returned HTTP 200 with the older content: the CompareForge guide still said “a dedicated side-by-side tool such as CompareForge keeps the differences structured”, the Unix Timestamp tool still said DatePilot “covers those calculations”, and the live editorial policy still said “The site currently has no affiliate links.” Those public pages did not contain the new relationship notes. The local improvements are not live.

## G. Technical tests

All final local checks passed after the last source edit:

| Check | Result |
|---|---|
| `npm.cmd test` | **361/361 passed** (includes new Part 17 unit tests). |
| `npm.cmd run build` | 43 working-tool routes, 20 guides, 83 HTML routes, 81 sitemap URLs. |
| `npm.cmd run audit:site` | 83 routes, 3,996 internal links, zero duplicate titles/descriptions. |
| `npm.cmd run audit:content` | 8 reviewed pages, 42 published examples, 772 fragment links, zero console errors. |
| `node tests/browser.mjs` | All 43 tools and 83 routes passed. |
| `node tests/adsense-browser.mjs` | Passed keyboard reordering, CSV order, JavaScript-disabled guidance, hosting disclosures and contact fallback. |
| `node tests/prelaunch-browser.mjs` | Passed independent tool cases, route/heading/link/sitemap checks, redirects, malformed paths, privacy and storage. Run with `AUDIT_BASE=http://127.0.0.1:4173` against the local server. |
| `node tests/part16-browser.mjs` | Passed trust pages/schema at 390/1366, zero axe violations, guide Article schema, report recipient and five link contexts. |
| `node tests/part17-browser.mjs` | Passed visible adjacent disclosures on all five pages at 390/1366, plain unpaid anchors without tracking or sponsored attributes, policy consistency, zero axe violations and no overflow. |
| `node tests/workflows.mjs` | Passed discovery, uploads, append naming/order/mismatch, CSV Deduplicate header-name/positional/whole-row flows, split download, JSON errors, inert markup, large text, image checks and report preparation. |
| `node tests/part15-browser.mjs` | Passed homepage/directory/category layout, workflow sequences, search behavior, no overflow and zero axe violations at 390 and 1366 pixels. |

Cumulative technical evidence relevant to the final review:

- **Homepage workflow sequences:** the three curated sequences are CSV Viewer → CSV Column Editor → Append CSV Files; JSON Formatter → JSON Viewer → JSON to CSV; Image Inspector → Image Resizer → Image Compressor. Unit and browser checks confirm the links and sequence copy.
- **CSV Deduplicate and Append CSV Files:** browser workflow tests confirm header/key selection, first/last retention, append order, mismatched-header refusal and output clearing. Processor tests cover quoted multilingual records, limit errors and header/schema edge cases.
- **Validation and limits:** processor and pre-launch suites cover malformed input, exact size/record caps, Unicode boundaries, large accepted payloads, image dimensions and honest failure states.
- **Contact/report workflow:** tests confirm the report helper prepares locally, opens an email draft only after review, uses the configured recipient and does not auto-send; no mailbox access or message sending was performed.
- **Tracking/privacy:** browser and pre-launch audits assert no unexpected external requests, no tool-input leakage into requests/storage, no non-Google cookies, no local/session/IndexedDB/service-worker persistence and no synthetic marker in network requests. The page template still loads the existing Google advertising script; application code defines no ad placements.

## H. AdSense readiness

- The local build is technically consistent: crawlable static HTML, complete route and sitemap inventory, no broken internal links or duplicate metadata, clear ownership/editorial/testing policies, local-processing and privacy disclosures, visible affiliation disclosures, and no remaining old promotional service recommendations.
- Part 17 does not add ad placements, change AdSense loader scope, change account settings or change policy pages beyond the affiliation disclosure.
- The local tests do not establish AdSense approval or Google review status, and no approval probability is implied.
- Deployment and crawler access remain unverified by this local review. The earlier owner follow-up records a Hostinger browser-challenge risk and distinguishes Google-InspectionTool from the separate AdSense crawler; that external check still requires owner action.
- Because production still serves the older content, any review of the live site would currently see the old wording and no affiliation disclosure until the owner deploys the local build.

## I. Remaining owner decisions

1. **Public identity:** Decide whether to publish a surname/display name, short factual biography, background or supported credentials; otherwise confirm the current first-name-only author page is acceptable. Supply genuine owner-controlled profile URLs only if `author.sameAs` should be populated.
2. **Legal/organization details:** Confirm whether UtilityPilot is an individual project or a registered entity and whether a legal entity name or business address should be published.
3. **Contact:** Confirm whether `bazminoadsense@gmail.com` remains the long-term public address or supply a tested `@utilitypilot.online` mailbox/forwarder; decide whether to publish any response expectation (current copy makes no promise).
4. **Relationships:** Confirm the four-service list is complete, that the links should remain, and that the “unpaid, no affiliate commissions” statement remains accurate. If any arrangement changes, update the inline disclosures, editorial policy and link attributes before publishing.
5. **Release:** Authorize deployment, set the real deployment date, decide whether to advance affected reviewed dates, and publish the draft Parts 11-17 changelog entry with the actual date.
6. **Production follow-up:** After deployment, verify the live pages contain the new disclosures and check Hostinger browser-challenge settings, genuine Google/AdSense crawler access and AdSense review status.

## J. Release status

**Local status: ready for owner review and deployment decision; all required local tests pass.**
**Production status: not released.** Local changes are uncommitted and undeployed; live pages still show older content. No commit, push, deployment, AdSense setting change or production verification is claimed.

### Draft changelog entry — do not publish until the deployment date is confirmed

Add the real deployment date only when publishing. Suggested entry:

- Removed repeated editorial-depth sections and tightened tool and guide copy to reduce self-repetition and keep task instructions, limits and failure cases specific.
- Improved discovery across the homepage, directory and category hubs with clearer task-focused positioning, curated workflow sequences, contextual search and collection links.
- Refined tool headings, structured metadata and technical references so pages describe their specific operations more accurately.
- Clarified editorial and testing coverage for the author, methodology, contact and editorial-policy pages, including the limits of browser checks and the role of AI-assisted drafting.
- Disclosed that CompareForge, Bazmino Creatives, CalculatorMe and DatePilot are affiliated with the site operator; updated recommendation wording to neutral related-resource descriptions and clarified that the links are not paid placements and generate no affiliate commissions.
- Added focused regression coverage for trust content, relationship disclosures, navigation, workflows and accessibility checks.

Confirm that any material local changes from Parts 11-15 are represented accurately in the published entry and add the actual deployment date before going live.
