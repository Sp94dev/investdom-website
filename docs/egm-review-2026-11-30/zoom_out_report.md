# Stage 5: Initial Zoom Out Review

Target: `docs/visibility-requirements-2026-11-30.md` (FeatureRange 1..End; no implementation plan section, so DetailedRange N/A).
Goldfish context: `src/data/properties.ts`, `src/data/company.mjs`, `src/pages/inwestycje/pisarzowice-etap-ii.astro`, `src/pages/index.astro`, `src/components/sections/Hero.astro`, `src/components/layout/Footer.astro`, `src/layouts/Layout.astro`, `src/lib/seo.mjs`, `docs/local-seo-content-delivery.md`.
Reviewers: `egm-zoom-out` (zoom-out-standard), `egm-inventive-catalyst` (Mode: REVIEW). Both ran; no failed reviewers.

## Conflict between reviewers

The two reviewers disagree on how to model the 3 houses:

- Zoom-out (Major 3) recommends YAGNI: keep one `Property` entry for house 1 and describe houses 2–3 in the investment page copy, at most as one short text field.
- Inventive catalyst (Finding 2) recommends segmentation: an investment record with units, where each unit has a status and an optional price and date, and only priced units render as offers.

Both agree that the document must choose explicitly and must not put houses 2–3 into the current `Property` shape with empty prices.

---

## Part A: Zoom Out (egm-zoom-out)

**Verdict: changes needed before implementation. No blockers, 6 Major, 6 Nit.**

The context is sufficient. The goal (visibility in Google plus trust, leading to booked viewings), the evidence and the confirmed facts are clear. The scope is lean and fits the project's stated approach: no layout rebuild, a single data source, no new dependencies. The Major findings are gaps in scope, internal contradictions and one data-modelling question, not over-engineering. README.md is still the unedited Astro starter, so the project has no root philosophy document. Alignment was checked against the earlier delivery docs instead.

### Major

**1. R7: the scope claim is incomplete. False facts are hard-coded outside `properties.ts`.**
- Scope: R7 and acceptance criterion 2.
- R7 says the home page, offer list and project page read from `properties.ts`. They do, but the problem statements are hard-coded elsewhere:
  - `src/components/sections/About.astro:80-81`: "…{property.size}, gotowy w stanie deweloperskim."
  - `src/pages/budowa-domow-pod-klucz.astro:74`: "…ma {property.size} i jest gotowy w stanie deweloperskim."
  - `src/pages/domy-na-sprzedaz-bielsko.astro:18`: meta description "Etap II inwestycji INVESTDOM w trakcie realizacji."
  - `Hero.astro:96`, `Footer.astro:18` and the default description in `Layout.astro:22` say "dom" (singular).
  - Tests assert the old strings: `tests/seo.test.mjs:105,129` and `tests/agent-build.test.mjs:32`.
- Why it matters: hand-written copy repeats status facts instead of reading the single source. Changing only `properties.ts` leaves the problem in place.
- Fix: R7 should cover all public copy. Hard-coded status sentences should be removed or should read `property.status`/`stage`. Updating the tests is in scope.

**2. The photos contradict the new facts. Not covered and not listed under "Otwarte".**
- Scope: confirmed facts, R6, R8, the trust goal.
- `src/data/property-media.ts` and the hero show a house that looks finished, with a garden and lawn ("Dom i ogród", "Wyjście na taras"). `docs/local-seo-content-delivery.md:48` records the owner confirming on 2026-10-20 that "Obie grupy przedstawiają obecny dom na sprzedaż w Pisarzowicach". The new facts say house 1 is under construction until Q3 2027.
- Either the photos are visualisations or show a different building, or one of the two facts is wrong. Removing "gotowy" while keeping photos of a finished house still implies the house is ready, which works against the trust goal.
- Fix: add an open item asking what the photos show, and a requirement for captions or alt text ("wizualizacja" / "projekt") until confirmed.

**3. R6: modelling "3 houses" is unspecified, and the obvious approach over-engineers it.**
- The `Property` interface requires `price`, `size`, `image`, `gallery`, `plans` and more. All lists iterate over every entry.
- Adding houses 2–3 as entries means fake or empty fields or a polymorphic type, and they would appear as offers with no price.
- Houses 2–3 are not for sale. Simplest: keep one entry and describe houses 2–3 in the investment page copy, at most one short text field. R6 should also say whether the lists show one offer or the whole investment.

**4. The legal open item contradicts R6 and R7.**
- "Otwarte" says the developer-law question must be confirmed before publishing the completion date. R7 and the acceptance criteria require publishing "planowany stan deweloperski III kw. 2027".
- Fix: add one explicit gate, e.g. the date is published only after confirmation, or is published with the R10 disclaimer. Otherwise the implementer makes a legal call.

**5. R14 is internally inconsistent: Consent Mode v2 versus "GA4 does not load before consent".**
- Advanced Consent Mode v2 loads gtag before consent and sends cookieless pings, which contradicts "GA4 nie ładuje się przed zgodą".
- Basic mode meets the criterion: do not inject the gtag/Partytown script until consent, then send `gtag('consent','update',…)` with the v2 signals. `Layout.astro:155-165` already loads GA4 through Partytown and `astro.config.mjs` forwards `dataLayer.push`. Any consent default must be pushed before `config`.
- Fix: state which mode. Recommended: basic mode.

**6. R9 "mapa": an embedded Google Maps iframe would conflict with R14.**
- An iframe sets third-party cookies and needs its own consent gating.
- Fix: specify "link, not embed", optionally with a static image.

### Nit

7. R11 (offer schema): the document admits Google gets no benefit and no acceptance criterion covers it. Move it to "Poza zakresem".
8. R4, R12, R13: reuse existing modules. Add `getWebSiteSchema` next to `getBusinessSchema` in `src/lib/seo.mjs` and render it in `Layout.astro`. Put registration data in `src/data/company.mjs`. R13 is a one-line change to `company.googleBusinessProfile` and also updates `scripts/lib/agent-discovery.mjs:24`. Align "ul. Do lasu 25" (code) with "Do Lasu 25" (R12).
9. R5: R2's meta description is the real fix. Frame the footer change as an accurate company description, not snippet optimisation.
10. R15 hook points exist: the submit handler in `src/scripts/contact-form.ts` (around lines 42–88) for subject `ogladanie`, topic names in `src/lib/contact.ts:17`. For `tel:` clicks (about 6 links) use one delegated listener. Do not add a new tracking module.
11. The "etap II" criterion versus the kept URL: the slug `pisarzowice-etap-ii` also appears in `middleware.ts:7`, `Header.astro:16` and `agent-representation.mjs:7`. State explicitly that the slug and internal ids are exempt.
12. Altitude: the R1 HTTP chain narrative is below document level. Since R1 is done, reduce it to a one-line status.

### Reuse summary

`company.mjs` (registration data, GBP link); `seo.mjs` (WebSite schema); `properties.ts` (single entry); `contact-form.ts` (conversion event); existing Partytown `dataLayer.push` forward (consent update). No new utilities, modules or dependencies are justified.

---

## Part B: Inventive Catalyst (egm-inventive-catalyst, Mode: REVIEW)

The document changes content and data, not architecture, and most trade-offs are explicit and justified (R11 priority, no doorway pages). Three false compromises, all advisory.

**Finding 1 (Major): the key conversion is counted only in consent-gated GA4.**
- Scope: business success measure, R14, R15, acceptance criteria.
- At about 30 clicks in 3 months, consent-gated GA4 conversions will be single digits or zero, and Consent Mode modelling needs far more traffic. The data cannot show whether R2–R13 worked.
- The code already has a server-side record: `src/pages/api/contact.ts` returns 200 only after Resend confirms delivery, and the topic travels in the payload.
- Resolution (extraction): name delivered "oglądanie" emails as the ground-truth count, with Search Console for visibility; both need no consent. Treat the GA4 event as a sampled attribution signal. Optionally log one cookieless, non-personal line per successful "oglądanie" submission in `contact.ts`. `tel:` clicks have no server-side equivalent and stay consent-gated; say so.
- Liabilities: server and GA4 counts will never match, so define which wins. The log line must be checked for personal data.

**Finding 2 (Major): R6 and R7 do not say how houses 2–3 fit the data model.**
- R6 frames 3 houses; R7 edits only the single record. The `Property` interface requires `price`, and the source says "Home, offers and projects must all read this source". The plan silently accepts either hand-written text for houses 2–3 that drifts from the source, or placeholder prices that render as full listings with a viewing button.
- Resolution (segmentation): split into an investment (location, shared technology and scope, location data) and units with status and optional price and date. Only priced units render as offers. Keep `id`/`href` stable. Remove "(etap II)" from `title`, because it flows into `contactHref(...)` and the email subject.
- Liabilities: every consumer of `properties` handles optional fields; tests need a case that an unpriced unit never renders a price or viewing button; more work than editing strings.

**Finding 3 (Nit): keeping the "etap-ii" URL contradicts "no public content says etap II".**
- The URL is public. The ranking being protected is small (35 impressions, position 8.4), and R1 already showed a permanent redirect works.
- Resolution: either move to a new slug (e.g. `/inwestycje/pisarzowice-brzozowa`) with a 308 from the old URL and updated canonical, sitemap, internal links and breadcrumbs, or keep the URL and narrow the criterion to visible on-page text.
- Liabilities: short-term ranking churn, a permanent redirect, updates to `check:seo` and tests, and the internal `id` decoupled from the slug.

Not raised: R5 partly overlaps R2 but is a reasonable secondary step. R14 "no new dependency" is achievable by not injecting the gtag script until consent, rather than forwarding consent updates into the Partytown worker.
