# Stage 7: Critic Review, round 1

Target: `docs/visibility-requirements-2026-11-30.md` (version 3, full file, 113 lines).
Reviewers (direct dispatch): `egm-design` (feature-spec-standard), `egm-structural` (feature-spec-standard), `egm-style` (no standard). All three completed; no failed reviewers.
Totals: design 1 Blocker / 8 Major / 7 Nit; structural 1 Blocker / 4 Major / 7 Nit; style 0 Blocker / 3 Major / 9 Nit.

Round 1 is **not clean** (unsettled Blocker and Major findings).

## FindingsList

| ID | Reviewer | Severity | Scope | Finding |
|---|---|---|---|---|
| design-1-B1 | design | Blocker | whole doc; L60, L63, L76–78, L83, L90 | No "Alternatives Considered" section; consent library, consent mode, Partytown removal, map embed vs static/OSM, mailbox vs server counter have no recorded rivals. |
| structural-1-1 | structural | Blocker | whole doc | Same as design-1-B1 (Alternatives Rule of the standard). |
| design-1-M1 | design | Major | whole doc | No Risks & Mitigations: content-change ranking risk on the only ranking page, CSP, CWV cost of gtag without Partytown, legal risk of photos and pre-sale, no rollback. |
| structural-1-2 | structural | Major | whole doc | Same as design-1-M1; adds Resend delivery failure, consent-gating regressions, test churn. |
| structural-1-3 | structural | Major | R4, R7, R9, R12, R14, R15 | No architecture section; consent / GA4 / map data flow must be pieced together from three requirements. |
| structural-1-4 | structural | Major | L100–112 | Missing acceptance criteria: Partytown removal, consent storage, "Wyznacz trasę" links, no-km rule, properties.ts comment, R19. |
| structural-1-5 | structural | Major | requirement IDs | IDs out of order, R11 has no stub; hard to find by scanning. |
| style-1-M1 | style | Major | L43 | False claim: property title is not in the e-mail subject (`src/lib/contact-email.ts:34` subject is `Nowa wiadomość od … - ${subjectLabel}`); it is in the body field "Nieruchomość". |
| style-1-M2 | style | Major | L83 (R18) | Unresolved conditional: the subject already contains "Umówienie oglądania nieruchomości"; conditional contradicts "no new code". R18 packs five points into one paragraph. |
| style-1-M3 | style | Major | L59 vs L44 | "pole z R7" vs "osobny eksport … nie pole oferty". |
| design-1-M2 | design | Major | L31, L50 | Photo provenance reverses the 20.10 owner confirmation (`docs/local-seo-content-delivery.md` L48) without saying it supersedes it; R16 scope misses other image uses (About, og-image, existing "Wizualizacja otoczenia" caption). |
| design-1-M3 | design | Major | L76–81, L110 | Consent flow incomplete: withdrawal behaviour, Consent Mode v2 signal values (ad_* must stay denied), call order. |
| design-1-M4 | design | Major | Footer `data-astro-reload`; R15 | Possible client-side routing: page_view and listeners on soft navigation. |
| design-1-M5 | design | Major | L63–65, L106 | Map embed method not chosen (Embed API key vs keyless); pinning "ul. Brzozowa 17" points at a neighbour's house; use fixed plot coordinates. |
| design-1-M6 | design | Major | L71, L98, L108 | Privacy policy misses Vercel as processor, US transfers (Resend, Google), PUODO complaint right, consent cookie; retention unclear for sign-off; non-lawyer text is a risk. |
| design-1-M7 | design | Major | L94 | "Nie blokuje publikacji strony" is an unsupported legal claim; no reservation/deposit wording before the legal form is confirmed. |
| design-1-M8 | design | Major | L9–11, L83, L86 | No baseline, target or decision rule for viewings or SEO. |
| design-1-N1 | design | Nit | L43 | Re-dating the provenance comment to 30.11 would invent confirmations for size, plot, rooms; features read as current fact for a raw shell. |
| design-1-N2 | design | Nit | L43, L103 | "za stan deweloperski" has no defined field; price appears in meta, cards, Markdown. |
| design-1-N3 | design | Nit | L44, L59 | Same as style-1-M3; role of `stage` undefined. |
| design-1-N4 | design | Nit | L18, L55 | `og:site_name` is already "INVESTDOM"; WebSite schema is a hypothesis; consider `alternateName`, url must match canonical. |
| design-1-N5 | design | Nit | L70 | `kgmid` search URL is a weak `sameAs`; Maps `cid` URL preferred. |
| design-1-N6 | design | Nit | L50 | Caption on the full-bleed hero needs a small layout change; accept it explicitly. |
| design-1-N7 | design | Nit | L83, L5, L78 | Unverifiable conditional; external report refs; Partytown-only-GA4 claim unchecked. |
| structural-1-6 | structural | Nit | L73 | Orphan R11 line in "Zaufanie"; duplicate of L90. |
| structural-1-7 | structural | Nit | L38, L85 | Two "Poza kodem" H3s; ✅ status marker inconsistent. |
| structural-1-8 | structural | Nit | L7, L88 | Goals and non-goals far apart; "Cel" mixes problem, goal, metric. |
| structural-1-9 | structural | Nit | L59 | Same as style-1-M3. |
| structural-1-10 | structural | Nit | L71, L95, L98 | Retention missing from R17 list; R9 pin dependency on measurements not marked. |
| structural-1-11 | structural | Nit | L5, L70 | Inconsistent reference style; no change log. |
| structural-1-12 | structural | Nit | H3 lists | No blank line after H3 headings. |
| style-1-N1 | style | Nit | L9, L11 | Goal not measurable (overlaps design-1-M8). |
| style-1-N2 | style | Nit | L18 | "zlepek fraz" subjective; Google's reason stated as fact; nested parentheticals. |
| style-1-N3 | style | Nit | L21 | "nieprawdziwe lub mylące" hedged; say which. |
| style-1-N4 | style | Nit | L53, L105 | Title criterion not checkable; give a length limit. |
| style-1-N5 | style | Nit | L56, L63, L76 | Vague qualifiers ("zwięzły", "wyraźnie odróżniona", "wystylizowany jak reszta strony"). |
| style-1-N6 | style | Nit | L60 | Ranking drop on URL change stated as certain. |
| style-1-N7 | style | Nit | L39, L5 | "(sprawdzone)" without method; ✅; version note is process history. |
| style-1-N8 | style | Nit | L73, L90 | R11 redundancy; explain stable IDs. |
| style-1-N9 | style | Nit | L112 | Rich Results Test may not report `WebSite`; use Schema Markup Validator for it. |
