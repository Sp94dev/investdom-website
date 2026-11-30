Status: resolved (auto accept, 30.11.2026; Issue 11 contested, Issue 23 declined; escalations answered by Sebastian and applied in version 4)

# Goldfish Annotated Review Report

**Target:** `docs/visibility-requirements-2026-11-30.md` (full file, version 3)
Source findings: `critic_report.md` (Stage 7, round 1). Duplicates are merged; the merged IDs are listed per issue.

Evidence checked by the Elephant before categorising:
- `grep` for `ClientRouter|ViewTransitions|astro:transitions` in `src/`: no matches. The site does not use client-side routing.
- `vercel.json` and `middleware.ts` contain no Content-Security-Policy.
- `src/lib/contact-email.ts:34`: subject is `Nowa wiadomość od ${data.name} - ${subjectLabel}`; the label for `ogladanie` is "Umówienie oglądania nieruchomości" (`src/lib/contact.ts:17`).
- Photos: `Hero.astro` uses IMG_3254, `About.astro` uses IMG_3321, `property-media.ts` uses IMG_3244/3321/3254 (gallery and offer card). `PhotoCaption.astro` ("Wizualizacja otoczenia") is not imported anywhere.
- `public/og-image.jpg` is a 1024×1024 graphic: a white house that is not the Pisarzowice project in the photos, with "INVESTDOM — Budowa Domów • Bielsko-Biała". Origin unknown.
- Partytown appears only in `Layout.astro` (GA4) and `astro.config.mjs`.

## Prioritized Findings & AI Suggestions

### [Issue 1] [`design`, `structural`] - Severity: Blocker
*   **Affected Scope:** whole document (design-1-B1, structural-1-1)
*   **Discrepancy Description:** No "Alternatives Considered" section; key choices have no recorded rivals.
*   **Rationale:** The feature-spec standard fails a spec that proposes a single path without rejected alternatives.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** The alternatives were discussed with Sebastian in the session, but the document records them only partly and inline. A human reader also needs them, to avoid re-opening settled choices.
*   ***Proposed Edit:***
    *   Location: new H2 "Rozważane alternatywy" after "Wymagania".
    *   Change: a table with decision / chosen / rejected / reason for: URL change vs keep (ranking, 308 possible later); consent: vanilla-cookieconsent vs own banner vs paid CMP (time vs cost and third-party script); consent mode basic vs advanced (advanced sends pings before consent); "no action = consent" and pre-ticked boxes (rejected: invalid consent, CJEU C-673/17 Planet49); Partytown kept vs removed (consent gating across the worker vs a plain script); map: Google embed behind consent vs static image vs OpenStreetMap (Sebastian chose Google for familiarity; costs a consent category); conversion count: mailbox vs Vercel logs vs new counter (logs retained briefly; mailbox already permanent); data model: `investmentStatus` constant vs "investment + units" model (YAGNI until a second house is for sale); offer schema (no Google rich result); city pages (doorway-page risk).

### [Issue 2] [`design`, `structural`] - Severity: Major
*   **Affected Scope:** whole document (design-1-M1, structural-1-2)
*   **Discrepancy Description:** No Risks & Mitigations section.
*   **Rationale:** The standard requires failure modes and mitigations.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid. CSP is not a risk here (none configured), which the section can state.
*   ***Proposed Edit:***
    *   Location: new H2 "Ryzyka" after "Rozważane alternatywy".
    *   Change: risk / mitigation pairs: rewriting title and H1 of the investment page may shift its position 8.4 (keep URL, H1 keeps "Pisarzowice" and "dom na sprzedaż", compare GSC after 4 weeks); GA4 sees a sample only (mailbox is the main count); photos of a finished house may mislead (R16 captions); pre-sale legal form (Issue 13); consent regression (acceptance check: no requests to googletagmanager.com before consent); Resend delivery failure hides leads (existing error handling returns an error to the user; send a test submission after deploy); gtag.js without Partytown adds main-thread work (loaded only after consent, deferred; check Lighthouse); test churn (tests updated with content); rollback = revert the commit, no data migration. No CSP exists, so no CSP change is needed.

### [Issue 3] [`structural`] - Severity: Major
*   **Affected Scope:** R4, R7, R9, R12, R14, R15 (structural-1-3)
*   **Discrepancy Description:** No architecture section; consent/GA4/map flow is spread across requirements.
*   **Rationale:** A new engineer must reconstruct the flow.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid; a short section is enough for a site of this size.
*   ***Proposed Edit:***
    *   Location: new H2 "Jak to działa" before "Wymagania".
    *   Change: data sources (`properties.ts` + `investmentStatus`, `company.mjs`), schema builders in `seo.mjs` rendered by `Layout.astro`, and the consent flow (load → default denied → accept "Statystyki" → inject gtag + `consent update` analytics_storage granted → events; accept "Mapy" → load iframe; withdraw → update denied, clear `_ga*`, reload).

### [Issue 4] [`structural`] - Severity: Major
*   **Affected Scope:** Kryteria odbioru (structural-1-4)
*   **Discrepancy Description:** Missing criteria for Partytown removal, consent storage, route links, no-km rule, data comment, R19.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid.
*   ***Proposed Edit:***
    *   Location: Kryteria odbioru.
    *   Change: add one line per missing item, including withdrawal check (no GA hits and no `_ga` cookies after revoking).

### [Issue 5] [`structural`, `style`] - Severity: Major
*   **Affected Scope:** requirement IDs (structural-1-5, structural-1-6, style-1-N8)
*   **Discrepancy Description:** IDs out of order; orphan R11 line.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Renumbering would break references in the review reports, so keep IDs stable and add an index.
*   ***Proposed Edit:***
    *   Location: start of "Wymagania".
    *   Change: one line "Numery R są stałymi identyfikatorami (kolejność tematyczna); R11 usunięto — patrz Poza zakresem." Remove the orphan R11 line under "Zaufanie".

### [Issue 6] [`style`] - Severity: Major
*   **Affected Scope:** R7, L43 (style-1-M1)
*   **Discrepancy Description:** Property title does not go into the e-mail subject.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Confirmed in `src/lib/contact-email.ts:34`.
*   ***Proposed Edit:***
    *   Location: R7 first bullet.
    *   Change: "(tytuł trafia też do tematu e-maila z formularza)" → "(tytuł trafia też do treści e-maila z formularza, pole „Nieruchomość”)".

### [Issue 7] [`style`, `design`] - Severity: Major
*   **Affected Scope:** R18 (style-1-M2, design-1-N7)
*   **Discrepancy Description:** Unresolved conditional about the e-mail subject; dense paragraph.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Confirmed: the subject already ends with "Umówienie oglądania nieruchomości".
*   ***Proposed Edit:***
    *   Location: R18.
    *   Change: delete the conditional; state the fact; split into sub-bullets (source, schedule, why not logs, GA4 role, phone calls).

### [Issue 8] [`style`, `structural`, `design`] - Severity: Major
*   **Affected Scope:** R6 vs R7 (style-1-M3, structural-1-9, design-1-N3)
*   **Discrepancy Description:** "pole" vs "stała"; role of `stage` undefined.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:***
    *   Location: R6 and R7.
    *   Change: R6 "stan pozostałych ze stałej `investmentStatus` (R7)". R7: `stage` keeps the state of house 1 ("Stan surowy otwarty, planowany stan deweloperski: III kw. 2027") and is shown where it is today.

### [Issue 9] [`design`] - Severity: Major
*   **Affected Scope:** Fakty (L31), R16 (design-1-M2, design-1-N6)
*   **Discrepancy Description:** Photo provenance reverses the 20.10 record without saying so; R16 misses other image uses.
*   ***AI Suggestion:*** PROPOSE FIX (plus ESCALATE for og-image, see Issue 15)
*   ***Justification:*** Valid. The 30.11 statement came from Sebastian after asking the owner; the document must say it supersedes `docs/local-seo-content-delivery.md`.
*   ***Proposed Edit:***
    *   Location: Fakty, R16.
    *   Change: Fakty: "Zastępuje zapis z 20.10.2026 w `docs/local-seo-content-delivery.md` (zdjęcia IMG_3244–3254, IMG_3320–3325)." R16 scope: hero (IMG_3254), About (IMG_3321), gallery and offer cards (`property-media.ts`); hero gets a small caption in the bottom corner (accepted small layout change); og-image per Issue 15. The house in the photos was not built under the INVESTDOM brand, so it is not presented as company work.

### [Issue 10] [`design`] - Severity: Major
*   **Affected Scope:** R14 (design-1-M3)
*   **Discrepancy Description:** Withdrawal, signal values and call order undefined.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:***
    *   Location: R14.
    *   Change: only `analytics_storage` is ever granted; `ad_storage`, `ad_user_data`, `ad_personalization` stay denied. Order: `consent default` (all denied) → load gtag → `consent update` → `config`. Withdrawal: `consent update` denied, delete `_ga`/`_ga_*` (library autoClear), reload the page so the loaded script and the map are gone.

### [Issue 11] [`design`] - Severity: Major
*   **Affected Scope:** R15, Footer (design-1-M4)
*   **Discrepancy Description:** Possible client-side routing.
*   ***AI Suggestion:*** CONTEST
*   ***Justification:*** `grep` finds no `ClientRouter`, `ViewTransitions` or `astro:transitions` in `src/`; every navigation is a full page load. `data-astro-reload` on links has no effect without the router. One line in "Jak to działa" (Issue 3) will state it.
*   ***Proposed Edit:***
    *   Location: none beyond Issue 3.

### [Issue 12] [`design`] - Severity: Major
*   **Affected Scope:** R9 (design-1-M5)
*   **Discrepancy Description:** Embed method not chosen; pinning No. 17 marks a neighbour's house.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid and important for privacy of a third party.
*   ***Proposed Edit:***
    *   Location: R9 and Otwarte.
    *   Change: map and route links use fixed coordinates of the plot, never the address "Brzozowa 17". Embed via Google Maps Embed API with a key restricted to `www.investdom.com.pl` (HTTP referrer). New open item: plot coordinates from the owner; Embed API key (Google Cloud project with billing account) from Sebastian.

### [Issue 13] [`design`] - Severity: Major
*   **Affected Scope:** Otwarte, legal item (design-1-M7)
*   **Discrepancy Description:** "Nie blokuje publikacji strony" stated as a legal fact.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** It is Sebastian's decision of 30.11 (publish now, buyers call the owner), not a legal finding. The document should say so and add the mitigation.
*   ***Proposed Edit:***
    *   Location: Otwarte, Ryzyka.
    *   Change: "Decyzja Sebastiana (30.11.2026): stronę publikujemy przed potwierdzeniem formy prawnej; to nie jest opinia prawna. Na stronie nie ma słów „rezerwacja”, „zaliczka” ani „umowa deweloperska”, dopóki prawnik nie potwierdzi formy sprzedaży."

### [Issue 14] [`design`, `structural`] - Severity: Major
*   **Affected Scope:** R17, Otwarte (design-1-M6, structural-1-10)
*   **Discrepancy Description:** Privacy policy misses required elements; retention unclear.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:***
    *   Location: R17, Otwarte, Ryzyka.
    *   Change: add Vercel (hosting, server logs), transfers to the USA (Resend, Google; EU-US Data Privacy Framework), right to complain to the President of UODO, the consent library's own storage, retention period. Retention is required before publishing the policy. Risk: text not reviewed by a lawyer.

### [Issue 15] [`design`] - Severity: Major
*   **Affected Scope:** R16 / og-image (part of design-1-M2)
*   **Discrepancy Description:** `public/og-image.jpg` shows a house that is not the project in the photos.
*   ***AI Suggestion:*** ESCALATE
*   ***Justification:*** Only Sebastian knows where this image comes from (stock, AI-generated, an earlier house). It appears in every link preview (Facebook, Messenger, WhatsApp). If it is not a real INVESTDOM house, it works against the trust goal.
*   ***Proposed Edit:***
    *   Location: R16.
    *   Change: depends on the answer (keep with no change, or replace with a real photo of the same project plus logo).

### [Issue 16] [`design`, `style`] - Severity: Major
*   **Affected Scope:** Cel, R18 (design-1-M8, style-1-N1)
*   **Discrepancy Description:** No baseline, target or decision rule.
*   ***AI Suggestion:*** ESCALATE (target) + PROPOSE FIX (baseline and rule)
*   ***Justification:*** The baseline is known (GSC numbers in the document; viewing e-mails in the last 3 months can be counted). The target number is Sebastian's business decision.
*   ***Proposed Edit:***
    *   Location: Cel.
    *   Change: baseline line; decision rule at 8 weeks: if non-brand impressions do not grow, revisit titles and content; if they grow but viewing e-mails do not, revisit the offer page and contact. Target numbers to be filled by Sebastian.

### [Issue 17] [`design`] - Severity: Nit
*   **Affected Scope:** R7 comment (design-1-N1)
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:*** Keep the earlier dates for fields not re-confirmed (size, plot, rooms); add the 30.11 confirmations only for status, price scope, photos. Features list stays (it describes the house at developer standard).

### [Issue 18] [`design`] - Severity: Nit
*   **Affected Scope:** R7 price (design-1-N2)
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:*** new field `priceScope: 'za stan deweloperski'` shown next to every price display (cards, investment page, meta description, Markdown).

### [Issue 19] [`design`] - Severity: Nit
*   **Affected Scope:** R4 (design-1-N4)
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:*** state that `og:site_name` is already "INVESTDOM"; WebSite with `url` equal to the www canonical and `alternateName` "Invest Dom"; result not guaranteed.

### [Issue 20] [`design`] - Severity: Nit
*   **Affected Scope:** R13 (design-1-N5)
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:*** keep `kgmid` for now; open item: replace with the Maps `cid` link when found (can be read in the browser).

### [Issue 21] [`style`] - Severity: Nit
*   **Affected Scope:** L18, L21, L53, L56, L60, L63, L76, L112 (style-1-N2…N7, N9)
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:*** neutral wording for the old title; Google's reason marked as likely; "gotowy" is false, "etap II" misleading; title ≤ 60 characters with at most one "|"; footer text ≤ 160 characters; map labelled "Lokalizacja domów" vs "Adres biura"; banner uses the site's colours and fonts; "mogłaby przejściowo obniżyć"; R1 "(curl zwraca 308)" without ✅; validation via Schema Markup Validator for `WebSite` and Rich Results Test for the rest.

### [Issue 22] [`structural`] - Severity: Nit
*   **Affected Scope:** two "Poza kodem" H3s (structural-1-7)
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Proposed Edit:*** merge into one H3 "Poza kodem" with R1 (done) and R19.

### [Issue 23] [`structural`] - Severity: Nit
*   **Affected Scope:** structural-1-8, structural-1-11, structural-1-12
*   ***AI Suggestion:*** DECLINE
*   ***Justification:*** Layout preferences with no effect on implementation.
