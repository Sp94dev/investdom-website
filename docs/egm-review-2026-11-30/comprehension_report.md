# Stage 6: Comprehension Test

Target: `docs/visibility-requirements-2026-11-30.md`, FeatureRange 1..End, DetailedRange N/A.
Reviewer: `egm-comprehension`, no document standard, no Goldfish context (self-containment test). Review complete.

## What this proposes

The document lists requirements (R1–R15) to make the InvestDom website easier to find on Google and more trustworthy, without redesigning its layout. The main focus is selling three houses on ul. Brzozowa in Pisarzowice near Bielsko-Biała, and the build-to-order service stays visible. The work covers:
- a permanent www redirect, already done;
- new homepage title, meta description and H1, plus `WebSite` structured data;
- reframing the investment page so it no longer says "etap II", and correcting the property data (house 1 is under construction, the price is for the developer standard, the planned completion is Q3 2027);
- new sections on price scope, technology and location, and a legal disclaimer;
- company registration details on the site and in structured data;
- a custom cookie consent banner with Consent Mode v2, so GA4 loads only after consent;
- GA4 events for the "oglądanie" (viewing) form and for `tel:` clicks.

Success means a booked viewing. The site measures the step just before it.

## How the existing system works, per this document

The site is built with Astro (`Footer.astro`) and hosted on Vercel. Property data lives in `src/data/properties.ts`, which feeds the homepage, the offer list and a "projekt" view. One investment page, `/inwestycje/pisarzowice-etap-ii`, is indexed. Today the non-www domain redirected with a temporary 307. Google shows the site name as "investdom.com.pl", rewrites the title and takes the description from the footer. GA4 (`G-XDW3BJ5BJ9`) loads without consent and records no conversion events. The property data wrongly says the house is "gotowy" (ready). Search Console shows almost no traffic on sales queries. The page appears to have a contact form with a topic field and a business structured-data block, but the document never says so directly (see findings).

## Findings

**1. Major. R7 (line 45) vs. Otwarte, first bullet (line 65).**
R7 says to publish "planowany stan deweloperski III kw. 2027". The open item says the legal form of selling a house under construction must be confirmed "przed publikacją terminu dokończenia". A reader cannot tell whether the Q3 2027 date counts as that completion date. If it does, R7 is blocked by an open legal question. If it does not, the document should say what "termin dokończenia" means. The acceptance criteria (line 73) assume the date is published.

**2. Major. R11 (line 49).**
"Niższy priorytet" does not say whether R11 is part of this work. The acceptance criteria leave out offer structured data, which suggests it is deferred, but the document never says so. The schema type is not named, while every other schema item names its type.

**3. Major. R15 (line 57); Cel (line 9).**
The main success metric depends on "formularz z tematem 'oglądanie'", but the document never describes the existing form: whether it has a topic field, whether "oglądanie" already exists or must be added, or how a submission is detected as successful. A reader cannot tell whether R15 only adds tracking or also needs form changes.

**4. Major. R7 (line 45): "poprawić komentarze o potwierdzeniach".**
Vague. It does not say which comments, what they claim now, or what they should say. It reads as a note to someone who already knows the file.

**5. Major. R6 (line 44) vs. Fakty (line 29) and the R6 heading ("URL bez zmian").**
The document never explains why "etap II" must be removed; the reader has to infer it from line 29 ("Etap I był w innym miejscu"). It also does not explain why the URL keeps `etap-ii` (presumably to keep the indexed position 8.4 from line 15). State that rationale so nobody later "fixes" the URL. The acceptance criterion "Żadna publiczna treść nie mówi … 'etap II'" needs an explicit exception for the URL slug.

**6. Major. R5 (line 41) vs. R2 (line 38); Stan wyjściowy (line 17).**
R2 adds a proper meta description, yet R5 still rewrites the footer so it works as the Google snippet. The document does not say why Google currently uses the footer (missing, too short, or ignored meta description), or whether R5 is a fallback. Without that, R5 looks redundant.

**7. Nit. R12 (line 52), R13 (line 53), acceptance criteria (line 75).**
"W `HomeAndConstructionBusiness`" and "zamiast linku `share.google`" imply existing structured data and an existing profile link, but the document never says where they live or what they contain. The value format for `identifier` (for example a PropertyValue for REGON) is not given.

**8. Nit. R7 (line 45): "Strona główna, lista ofert i projekt czytają to źródło".**
"Projekt" is not defined.

**9. Nit. R9 (line 47) vs. Otwarte (line 67).**
R9 requires measured distances; the open items say they are not measured yet. The dependency is not stated (placeholders or wait). "Adres biura" is first used in R9 but given only in R12.

**10. Nit. R14 (line 56).**
"Własny baner zgody" gives no defaults: consent categories, default state, how to reject or withdraw later, where the choice is stored. It does not say where GA4 is loaded today.

**11. Nit. Otwarte (line 65): "DFG".**
Undefined acronym (likely Deweloperski Fundusz Gwarancyjny). "Ustawa deweloperska" has no full name or link.

**12. Nit. Kryteria odbioru (line 72): `npm run check:seo`.**
Project-specific script not explained: what it checks and whether it exists.

**13. Nit. Kryteria odbioru (lines 72–75) vs. R2, R3, R5, R8, R9, R10, R12.**
Most content requirements have no acceptance check (hero link, footer text, price-scope, technology and location sections, disclaimer, visible registration data).

**14. Nit. Line 3 ("Sebastian"); Cel (line 9).**
"Sebastian" is named as decision-maker without a role; "właściciel" (line 21) and the business owner Andrzej Paduch (R12) may or may not be the same person. "Poza stroną" does not say where booked viewings are recorded, so the business metric cannot be joined with site metrics.

**15. Nit. R2 (line 38), R8 (line 46).**
The current homepage title and H1 are not quoted, so "budowa zostaje w tytule" cannot be checked against a baseline. In R8, "Co obejmuje cena / stan deweloperski" could be one section or two, and it is not stated whether these sections are new or replace existing content.

---

# Stage 6 re-audit (after manual edits, version 2 of the document)

Reviewer: `egm-comprehension`, no standard, no context. This is the single allowed re-audit; the cap for Stage 6 is reached. Note: the document was edited once more during this re-audit (R9 switched from a static map image to an embedded Google map behind consent), so finding 6 below refers to the replaced text.

Paraphrase: the reviewer restated the goal, scope, facts and existing system without errors (sell house 1 of 3 on ul. Brzozowa; no layout change; remove "ready" and "etap II" claims while keeping the URL; photo captions; price scope, technology, location, disclaimer; registry data and privacy policy; GA4 behind vanilla-cookieconsent; server-side count of viewing requests as the primary conversion count). No Blocker.

## Findings

1. Major. R2: rule "budowa zostaje w tytule" contradicts its own example title, which has no construction wording.
2. Major. R18: no description of how the log-based count is read (who, how often, retention on the Vercel plan). If retention is shorter than the reporting period, the main metric is lost.
3. Major. R14 vs. Partytown: not stated whether Partytown stays and how consent gating works with a Partytown-typed script.
4. Major. R15: marking a key event is a manual GA4 admin step not listed under "Poza kodem"; GA4 event names not given.
5. Major. R17: email provider not named; author/approver of the legal text, retention period and legal basis not given.
6. Major. R9 static map: source/producer of the image not named; unclear whether it ships before roads are measured. (Superseded by the embedded-map change.)
7. Major. Acceptance criteria missing for R5 footer text, R13 profile link, R17 policy content, R14 equal buttons/storage/banner link, R16 alt texts, R12 registry data in the contact section.
8. Major. R7 new investment-state field: location (House 1 record or top-level export) and display places not stated.
9. Nit. R7: problem phrases and full paths not given for `Hero.astro`, `Footer.astro`, `Layout.astro`.
10. Nit. Role of `/domy-na-sprzedaz-bielsko` not explained.
11. Nit. "Owner" ambiguous between Andrzej Paduch and Sebastian; earlier confirmations (2026-10-17…22) not described.
12. Nit. EGM and the report files mentioned without explanation or location.
13. Nit. R11 missing from numbering; requirements out of order.
14. Nit. R3 adds a link while saying "texts only"; say a text link is acceptable.
15. Nit. "No visible text says 'gotowy'" is broader than intended; limit to statements about the offered house.
16. Nit. R4: not stated whether `WebSite` renders on every page or only the home page.
17. Nit. Agent representation (`agent-representation.mjs`, `tests/agent-build.test.mjs`) not explained.
18. Nit. R8 "jedna sekcja" emphasis unclear given it is new content.
