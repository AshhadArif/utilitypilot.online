# UtilityPilot Part 16: author identity, editorial transparency and trust review

Date: 22 December 2026. Status: local review complete; owner decisions and deployment remain pending. This document is internal and is not copied into `dist/`.

## Scope and constraints

- No routes were added or removed: 43 tools, 20 guides, 83 HTML routes and 81 sitemap URLs.
- No deployment, commit, push, live check or mailbox test was performed.
- No surname, biography, credentials, external profile, organization type, response-time promise, relationship or compensation fact was invented.
- Reviewed page dates were deliberately not advanced. The built site still reports the 3-4 December 2026 dates from the existing source.

## Implemented changes

| Area | Change | Evidence |
|---|---|---|
| Contact | Removed the unconfirmed "few business days" reply promise and "We read every message" assertion. The page now says response times depend on message volume and whether a defect can be reproduced. | `src/trust.mjs`; owner follow-up confirms mailbox existence/testing only, not response service levels. |
| Author page | Replaced the claim that Edge and Chromium testing happen "before a page is treated as reviewed" with the actual coverage: Chromium desktop/narrow checks plus a separate Edge audit pass, and an explicit limit that not every browser, device or screen reader is tested. | Author page; `tests/browser.mjs` uses Chrome; `docs/PRE-LAUNCH-AUDIT.md` records an independent Edge pass. |
| Methodology | Replaced "Checks are run in Chromium-based browsers and Microsoft Edge" with the precise split: main suite in Chrome, independent pre-launch audit also included Edge, and coverage is not universal for every change. | `tests/browser.mjs`; `tests/prelaunch-browser.mjs`; `docs/PRE-LAUNCH-AUDIT.md`. |
| Editorial policy | Explained that a guide byline names the operator responsible for final wording and checks even when AI assistance was used for drafting or editing. | `src/trust.mjs`; existing AI-assistance disclosure; part-16 tests. |
| External recommendations | Added a policy paragraph that named third-party services are optional examples, links do not guarantee destination results, and sponsored or affiliate mentions must be labelled and disclosed. Narrowed the unverified "no affiliate links" statement to the observable fact that current named-service recommendations use plain links without affiliate tracking parameters. | `src/trust.mjs`; audited guide and tool links below. |
| Tests | Added `tests/part16.test.mjs` and `tests/part16-browser.mjs`; wired the unit test into `npm test`. | Both new test files. |

## Author and operator evidence

| Fact | Current value | Evidence | Status |
|---|---|---|---|
| Public author name | Fahad | `site.config.mjs`; author page; every tool/guide byline | Owner-supplied default; no surname. |
| Role | Founder and maintainer | `site.config.mjs`; `/author/` | Owner-supplied. |
| Operator | Fahad (UtilityPilot / Bazmino) | `site.config.mjs`; `/about/`; `/contact/`; `private-audit/adsense/ADSENSE-OWNER-FOLLOW-UP.md` | Owner-confirmed, not independently verified. |
| Author page URL | `https://utilitypilot.online/author/` | `site.config.mjs`; JSON-LD `Person.url` | Present on all reviewed schema. |
| External profiles | None published; `author.sameAs` is `[]` | `site.config.mjs`; JSON-LD | No fake profile URLs emitted; owner must supply genuine profiles before adding any. |
| Biography and credentials | No surname, detailed biography, qualifications, location or professional profile links | `src/trust.mjs`; `site.config.mjs` | Owner input required. |
| Organization/entity type | Not stated as a legal entity; site uses "UtilityPilot" and operator name | `/about/`; `/contact/`; `/terms/`; `/privacy-policy/` | Owner input required if a legal entity or registered address should be disclosed. |
| Named responsible person | Every indexable page is attributed to Fahad; policy rejects anonymous editorial-team bylines | `/editorial-policy/`; page bylines | Consistent with repository evidence. No independent editorial board or peer review is claimed. |

## Contact and email evidence

| Fact | Current value | Evidence | Status |
|---|---|---|---|
| Public email | `bazminoadsense@gmail.com` | `site.config.mjs`; Organization JSON-LD; `/about/`, `/author/`, `/contact/`, `/editorial-policy/`, report helper | Owner-supplied; owner reports incoming email tested. Agent did not access the mailbox. |
| Email in built output | All 83 route HTML files contain it (92 occurrences: one Organization schema email per route, three occurrences on `/contact/`, `/about/`, `/author/`, `/editorial-policy/`). The root `404.html` fallback copy adds one occurrence, for 84 HTML files / 93 occurrences total. | Built-output occurrence audit | Consistent. |
| Branded mailbox | None confirmed; address is a Gmail account containing "adsense" rather than an address at `utilitypilot.online` | `site.config.mjs` | Owner decision: keep or provide a tested domain mailbox/forwarding alias. |
| Response expectation | No response-time commitment published | Updated `/contact/` | Removed unsupported promise; owner may confirm a new expectation. |
| Report helper | Builds locally; "Open email draft" appears only after preparing a report; form carries the configured recipient in `data-email`; no auto-send | `/report-an-error/`; `tests/part16-browser.mjs`; `tests/adsense-browser.mjs` | Verified locally. |

## External relationships found

All five occurrences are plain external links. None has `rel`, `target`, an affiliate/UTM parameter, or a redirect wrapper in the source.

| Source | Target and anchor | Surrounding context | Relationship status |
|---|---|---|---|
| `/guides/compare-lists-and-text/` | `https://compareforge.online/` — "CompareForge" | "When you are comparing products or specification sheets rather than two drafts, a dedicated side-by-side tool such as CompareForge keeps the differences structured." | Unknown/unconfirmed. |
| `/guides/url-encoding-and-tracking/` | `https://bazminocreatives.com/` — "Bazmino Creatives" | "Tags only measure a campaign; teams planning the paid, organic and lifecycle work behind those links often involve a full-funnel marketing partner such as Bazmino Creatives." | Unknown/unconfirmed. |
| `/guides/color-contrast-method/` | `https://calculatorme.org/` — "CalculatorMe" | "For percentage, fraction and other everyday calculations of this kind, CalculatorMe offers a broad set of free online calculators." | Unknown/unconfirmed. |
| `/guides/unix-time-seconds-milliseconds-zones/` | `https://datepilot.online/` — "DatePilot" | "For calendar-oriented follow-on work such as adding days, comparing two dates, ages, working days or time zones, a dedicated date and time toolkit like DatePilot handles those calculations." | Unknown/unconfirmed. |
| `/tools/developer/unix-timestamp/` | `https://datepilot.online/` — "DatePilot" | "These are separate tasks with different ambiguity rules; if you need calendar-oriented tools such as adding working days or comparing dates, DatePilot covers those calculations." | Unknown/unconfirmed. |

`docs/PROJECT-DECISIONS.md` assigns standalone date/time tasks to DatePilot (D06) and product decisions to CompareForge (D08), which shows strategic scope separation. It does not establish legal ownership, partnership, payment or required public disclosure. The guide mentions are promotional in tone and should be reviewed by the owner for relevance and disclosure. No link was removed, relabelled or given a `rel` attribute.

## Trust consistency matrix

| Topic | About / Contact / Author | Editorial policy | Methodology | Changelog / schema | Status |
|---|---|---|---|---|---|
| Operator and responsible person | Fahad (UtilityPilot / Bazmino) | Every page under operator responsibility | Tests support operator review | Organization founder and WebPage/Article author point to `/author/` | Consistent. |
| Author depth | First name only; role and work scope; no surname, bio, credentials or profiles | No invented credentials | No expert-certification claim | `Person` has name and URL only | Owner information needed; no fabrication. |
| Contact | Email and operator shown | Contact section repeats email | Report helper builds locally | Organization schema email on every route | Consistent after response-promise removal. |
| Browser testing | Author and methodology now state main Chrome suite plus one Edge audit pass and limits | Tool review references browser checks | Matches repository tests | No claim of universal browser coverage | Consistent. |
| AI assistance | Author claims responsibility for final work | Explicit AI assistance, responsibility and byline meaning | N/A | No AI-authorship schema claim | Consistent. |
| Independence and external links | About says not a general calculator/calendar service | No paid rankings; plain untracked links; optional third-party mentions; future sponsorship/affiliate disclosure | N/A | No sponsorship/affiliate schema | Policy improved; actual relationships still owner-confirmed. |
| Dates and changelog | About/author/editorial/methodology/privacy/cookie show 3 December 2026; contact has no reviewed date; terms shows effective date | Requires review date and material-change changelog entries | No reviewed date displayed | Changelog latest entry 4 December 2026; `dateModified` follows route dates | Local Part 16 edits intentionally keep old dates; owner must set true deployment date and changelog entry. |
| Processing/privacy | About and privacy distinguish local processing from hosting requests | N/A | N/A | No external transformation API claimed | Consistent. |

## Dates and changelog

- Route-manifest dates: 48 routes at `2026-11-17`, 7 at `2026-12-03`, 28 at `2026-12-04`.
- Public changelog latest entry: 4 December 2026. It does not describe local-only Parts 11-16 work.
- Part 16 edits were made on 22 December 2026 but the local build deliberately retains the prior reviewed dates because these changes have not been deployed. Publishing a 22 December date before deployment would misrepresent the live site.
- Before deployment, the owner/deployer must confirm the actual release date, update the affected trust-page dates, update `site.config.mjs`'s release/content date inputs as appropriate, and add a truthful changelog entry.

## Owner decisions required

1. **Public identity:** Provide a surname/display name (if desired), a short factual biography, relevant background and any credentials that can be supported. If none will be published, confirm the current first-name-only author page is acceptable.
2. **Legal/organization status:** Confirm whether UtilityPilot is an individual project or a registered entity, and whether an official entity name or business address should be published.
3. **External profiles:** Supply genuine owner-controlled profile URLs only if they should be used in `author.sameAs`; otherwise keep the array empty.
4. **Contact mailbox:** Confirm whether `bazminoadsense@gmail.com` remains the long-term public address or provide a tested `@utilitypilot.online` mailbox/forwarder.
5. **Response expectation:** Decide whether to publish a response-time target. Current copy intentionally makes no promise.
6. **External relationships:** For CompareForge, Bazmino Creatives, CalculatorMe and DatePilot, confirm ownership/affiliation, compensation and whether to keep each mention. Decide whether any needs an inline disclosure, `rel="sponsored"`/`rel="nofollow"`, or removal.
7. **Editorial claims:** Confirm the policy statements on paid rankings, sponsorship, advertising and affiliate disclosure remain accurate. Current page-template code loads the Google advertising script and defines no ad placements.
8. **Deployment date and changelog:** Approve the actual deployment date and add a changelog entry covering material local changes from Parts 11-16, not only Part 16.
9. **Scope review:** Confirm whether the promotional guide/tool mentions above fit the stated editorial scope, or should be edited for tighter relevance.

## Draft changelog wording (do not publish before deployment)

Suggested Part 16 entry once a real deployment date is known:

- Clarified author and methodology wording so browser-testing coverage matches actual Chrome and Edge checks and their limits.
- Removed an unconfirmed reply-time promise from the contact page.
- Explained how AI-assisted drafting relates to named editorial responsibility.
- Added an external-recommendation disclosure and narrowed the affiliate statement to verifiable link behaviour.

Before publishing that entry, review and add entries for any material local changes from Parts 11-15 that are not already covered by the 4 December 2026 changelog.

## Verification

Final commands and results after the last source edit:

- `npm.cmd test`: 355/355 passed.
- `npm.cmd run build`: 43 tools, 20 guides, 83 HTML routes, 81 sitemap URLs.
- `npm.cmd run audit:site`: 83 routes, 43 tools, 20 guides, 81 sitemap URLs, 3,996 internal links checked, zero duplicate titles/descriptions.
- `npm.cmd run audit:content`: 8 pages, 42 published examples, 772 fragment links, zero console errors.
- `node tests/browser.mjs`: all 43 tools and 83 routes passed.
- `node tests/adsense-browser.mjs`: passed.
- `node tests/prelaunch-browser.mjs`: passed; route/link/sitemap and redirect checks passed.
- `node tests/part16-browser.mjs`: trust pages and schema at 390/1366, zero axe violations, guide Article schema, report recipient and five external-link contexts passed.
- Built-output email audit: 83 route files / 92 occurrences; 84 total HTML files / 93 occurrences including the root `404.html` fallback copy.
