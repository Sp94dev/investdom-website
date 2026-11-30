# Widoczność oferty domów — wymagania (30.11.2026)

Źródło: sesja wymagań z Sebastianem (prowadzi stronę i podejmuje decyzje o niej), eksport Search Console 29.08–28.11.2026, kontrola kodu i produkcji. „Właściciel” w tym dokumencie to **Andrzej Paduch**, właściciel firmy: potwierdza fakty o domach i odbiera telefony od kupujących.

Wersja 4 — po przeglądzie EGM (recenzenci bez kontekstu rozmowy), etapy 5–7. Raporty: `docs/egm-review-2026-11-30/`.

## Cel

Strona ma przede wszystkim budować widoczność w Google i zaufanie do oferty domów w Pisarzowicach koło Bielska-Białej. Bez przebudowy układu i wyglądu: zmieniamy treści, metadane i dane oraz dodajemy brakujące sekcje. Budowa na zlecenie pozostaje ważna i widoczna.

Sukces biznesowy: **umówione oglądanie**. Kupujący dzwoni do właściciela albo wysyła formularz; samo umówienie odbywa się telefonicznie. Strona mierzy krok przed nim (patrz „Pomiar”).

**Cel liczbowy (Sebastian, 30.11.2026), w ciągu 8 tygodni od wdrożenia, wg Search Console:**
- ≥ 100 kliknięć z różnych zapytań (nie tylko nazwy firmy);
- w tym ≥ 30 kliknięć z zapytań o sprzedaż domów (np. „dom na sprzedaż”, „domy”, „Pisarzowice”, „Wilamowice”, „Bielsko”).

Punkt wyjścia: 30 kliknięć w 3 miesiące, prawie wyłącznie z nazwy firmy; 0 kliknięć z zapytań sprzedażowych.

Reguła decyzji po 4 i 8 tygodniach: jeśli wyświetlenia na zapytania sprzedażowe nie rosną — poprawiamy tytuły i treści; jeśli rosną, a kliknięć brak — poprawiamy tytuły i opisy w wynikach; jeśli kliknięcia rosną, a zgłoszeń „oglądanie” nie ma — poprawiamy stronę oferty i kontakt.

## Stan wyjściowy (dowody)

- Search Console, 3 mies.: 30 kliknięć, 1471 wyświetleń, śr. pozycja ~21. Kliknięcia niemal wyłącznie z zapytań o markę.
- Frazy sprzedażowe: „domy na sprzedaż bielsko” — 2 wyśw., poz. 81,5; „nowe domy bielsko-biała” (+warianty) — ~120 wyśw., poz. ~23, 0 kliknięć. Pisarzowice/Wilamowice sprzedażowo — brak.
- `/inwestycje/pisarzowice-etap-ii` jest zindeksowana (35 wyśw., poz. 8,4).
- Wynik w Google dla strony głównej:
  - nazwa witryny „investdom.com.pl”, mimo że `og:site_name` to „INVESTDOM” (brak danych `WebSite`);
  - tytuł przepisany na „investdom”; obecny `<title>` to lista fraz rozdzielona pionowymi kreskami: „Budowa domów Bielsko-Biała | Domy na sprzedaż | INVESTDOM”;
  - opis wzięty z tekstu stopki; prawdopodobnie dlatego, że meta opis mówi o budowie i nie pasował do zapytań o markę.
- GA4 (`G-XDW3BJ5BJ9`) ładuje się w `src/layouts/Layout.astro` przez Partytown, bez zgody na cookies; brak zdarzeń konwersji.
- Strona nie ma polityki prywatności, choć formularz kontaktowy zbiera dane osobowe.
- Publiczne treści mówią, że dom jest „gotowy w stanie deweloperskim” (nieprawda) i należy do „etapu II” (mylące, patrz fakty).

## Fakty potwierdzone przez właściciela

- Inwestycja: **3 domy przy ul. Brzozowej w Pisarzowicach** (gmina Wilamowice).
- Dom 1 (na sprzedaż): **stan surowy otwarty**. Cena **830 000 zł dotyczy stanu deweloperskiego**. Planowany stan deweloperski: **III kw. 2027** (plan, nie gwarancja; oferta ma charakter informacyjny i nie jest wiążąca prawnie; szczegóły kupujący ustala telefonicznie z właścicielem).
- Domy 2 i 3: **wykonane fundamenty**. Bez ceny i terminu; nie są w sprzedaży.
- Lokalizacja publiczna: „ul. Brzozowa, Pisarzowice”. Pinezka na ulicy na wysokości nr 17: **49.885714, 19.135268** (punkt na jezdni, nie na posesji nr 17; wyznaczony z geometrii ulicy w OpenStreetMap). Bez numeru domu.
- Zakres stanu deweloperskiego: ogrzewanie (pompa ciepła), tynki, wylewki, instalacje, okna, drzwi, brama garażowa, ogrodzenie.
- Technologia: tradycyjna murowana, Porotherm, dachówka ceramiczna.
- **Zdjęcia domu na stronie (IMG_3244–3254, IMG_3320–3325) przedstawiają dom wybudowany według tego samego projektu w innej lokalizacji.** Tej lokalizacji nie podajemy. Zastępuje to zapis z 20.10.2026 w `docs/local-seo-content-delivery.md`, według którego zdjęcia pokazywały oferowany dom.
- `public/og-image.jpg` (obrazek w podglądach linków) przedstawia prawdziwy dom wybudowany wcześniej przez firmę, podretuszowany. Właściciel nie chce, by firma powoływała się na tę realizację.
- Etap I był w innym miejscu, dlatego „etap II” jest mylące. Brak zdjęć wcześniejszych realizacji, na które firma może się powołać.
- Profil Firmy w Google: `kgmid=/g/11yn13tdbh`.
- Firma: FIRMA USŁUGOWA INVEST DOM Andrzej Paduch, jednoosobowa działalność gospodarcza, ul. Do Lasu 25, 43-300 Bielsko-Biała, NIP 9371794335, REGON 243681368, działalność od 01.10.2014. Zweryfikowano 30.11.2026 w Wykazie podatników VAT (MF): status „Czynny”; sumy kontrolne NIP/REGON poprawne.

## Jak to działa

- Astro (SSG + jedno API) na Vercel. Brak routingu po stronie klienta (`ClientRouter`) — każda nawigacja to pełne przeładowanie strony. Brak nagłówka Content-Security-Policy.
- Dane o ofercie: `src/data/properties.ts` (oferty + nowa stała `investmentStatus`). Dane firmy: `src/data/company.mjs`. Oba pliki są jedynym źródłem dla stron, stopki i danych strukturalnych.
- Dane strukturalne budują funkcje w `src/lib/seo.mjs`; `Layout.astro` renderuje je na każdej stronie.
- Formularz (`src/scripts/contact-form.ts`) wysyła do `/api/contact`, które przez Resend wysyła e-mail na adres firmy. Temat e-maila: „Nowa wiadomość od <imię> - <temat zgłoszenia>”.
- Zgoda (R14): start → wszystko odrzucone domyślnie → „Statystyki” zaakceptowane: wstawienie gtag, `consent update` (`analytics_storage: granted`), `config`, zdarzenia R15 → „Mapy” zaakceptowane: wczytanie mapy (R9) → wycofanie: `consent update` denied, usunięcie cookies `_ga*`, przeładowanie strony.

## Wymagania

Numery R są stałymi identyfikatorami (kolejność tematyczna, nie numeryczna). R11 usunięto — patrz „Poza zakresem”.

### Poza kodem

- **R1. Zrobione 30.11.2026.** Vercel: `investdom.com.pl` → `www.investdom.com.pl` przekierowaniem stałym (`curl -I` zwraca 308).
- **R19. Po wdrożeniu:** w panelu GA4 oznaczyć `generate_lead` jako zdarzenie kluczowe; w Search Console poprosić o ponowne zindeksowanie strony głównej i strony inwestycji.

### Spójność danych i treści

- **R7.** Każda publiczna treść o domu jest zgodna z faktami powyżej — nie tylko `src/data/properties.ts`:
  - `properties.ts`:
    - `title` bez „(etap II)” (tytuł trafia też do treści e-maila z formularza, pole „Nieruchomość”);
    - `status`: „Stan surowy otwarty”;
    - `stage`: „Planowany stan deweloperski: III kw. 2027” (wyświetlany tam, gdzie dziś);
    - `description` bez „gotowy”;
    - nowe pole `priceScope: 'za stan deweloperski'`, wyświetlane przy każdej cenie (karty ofert, strona inwestycji, meta opis, wersje Markdown);
    - komentarz nad danymi: daty wcześniejszych potwierdzeń zostają dla pól niezmienionych (metraż, działka, pokoje); dopisać potwierdzenia z 30.11.2026 dla stanu budowy, zakresu ceny i pochodzenia zdjęć. Lista `features` zostaje (opisuje dom w stanie deweloperskim).
  - Nowa stała `investmentStatus` w `properties.ts` (osobny eksport obok `properties`, nie pole oferty): „Dom 1 — stan surowy otwarty; domy 2 i 3 — wykonane fundamenty.” Wyświetlana na stronie inwestycji i na `/domy-na-sprzedaz-bielsko`. Domy 2–3 **nie** są ofertami (żadnej ceny ani przycisku „Umów oglądanie”).
  - Teksty wpisane na sztywno poza `properties.ts` (zdania o stanie domu czytają dane z `properties.ts` albo zostają usunięte):
    - `src/components/sections/About.astro` i `src/pages/budowa-domow-pod-klucz.astro`: „gotowy w stanie deweloperskim”;
    - `src/pages/domy-na-sprzedaz-bielsko.astro` (lista ofert): meta opis „Etap II inwestycji INVESTDOM w trakcie realizacji”;
    - `src/components/sections/Hero.astro`, `src/components/layout/Footer.astro`, domyślny opis w `src/layouts/Layout.astro`: dopasować do R2/R5.
  - Testy sprawdzające stare teksty (`tests/seo.test.mjs`, `tests/agent-build.test.mjs` — ten drugi sprawdza generowane po buildzie wersje Markdown stron dla agentów AI) aktualizujemy razem z treścią.
- **R16.** Zdjęcia domu mają widoczny podpis: „Zdjęcia poglądowe: dom wybudowany według tego samego projektu w innej lokalizacji. Oferowany dom jest w budowie.”
  - Dotyczy: hero (IMG_3254, mały podpis w dolnym rogu — dopuszczalna drobna zmiana układu), sekcja „O nas” (IMG_3321), galeria i karty ofert (`src/data/property-media.ts`).
  - Teksty alternatywne nie opisują zdjęć jako oferowanego domu ani jako realizacji firmy.
  - `public/og-image.jpg` zastępujemy grafiką marki bez zdjęcia domu (logo, nazwa, „Domy na sprzedaż • Budowa domów • Bielsko-Biała”), 1200×630, bo właściciel nie chce powoływać się na pokazaną realizację, a podgląd linku nie ma miejsca na podpis.

### Strona główna

- **R2.** Tytuł, meta opis i H1 prowadzą sprzedażą domów w Pisarzowicach koło Bielska-Białej; budowa zostaje w tytule. Tytuł ≤ 60 znaków, najwyżej jedna pionowa kreska (przed „INVESTDOM”), np. „Domy na sprzedaż w Pisarzowicach i budowa domów | INVESTDOM”.
- **R3.** W hero drugorzędny link tekstowy „Masz działkę? Budujemy też na zlecenie →” do `/budowa-domow-pod-klucz`. Obecne przyciski i układ bez zmian; dodatkowy link tekstowy pod przyciskami jest dopuszczalny.
- **R4.** Dane strukturalne `WebSite` (`name` „INVESTDOM”, `alternateName` „Invest Dom”, `url` równy kanonicznemu adresowi strony głównej z www): nowa funkcja obok `getBusinessSchema` w `src/lib/seo.mjs`, renderowana na każdej stronie przez `Layout.astro`. To najbardziej prawdopodobna przyczyna nazwy „investdom.com.pl” w wynikach, ale Google nie gwarantuje zmiany.
- **R5.** Tekst stopki: opis firmy ≤ 160 znaków (sprzedaż domów w Pisarzowicach + budowa na zlecenie). Uzupełnienie R2 na wypadek, gdy Google znów dobierze opis z treści strony.

### Strona inwestycji (`/inwestycje/pisarzowice-etap-ii`)

- **R6.** Usunąć „etap II” z tytułu, H1, opisów, okruszków i list ofert. Ramowanie: „Domy na sprzedaż w Pisarzowicach, ul. Brzozowa” — inwestycja 3 domów; dom 1 z pełnymi danymi, stan pozostałych ze stałej `investmentStatus` (R7).
  - **Adres URL zostaje bez zmian** (wyjątek od zasady „żadnego etap II”): strona ma pozycję 8,4 w Google, a zmiana adresu mogłaby ją przejściowo obniżyć. Identyfikator `pisarzowice-etap-ii` w kodzie (`properties.ts`, `middleware.ts`, `Header.astro`, `agent-representation.mjs`) również zostaje.
- **R8.** Nowe sekcje „Co obejmuje cena” (zakres stanu deweloperskiego) i „Technologia”, wg faktów powyżej.
- **R9.** Sekcja „Lokalizacja domów”: ul. Brzozowa, Pisarzowice, gm. Wilamowice, koło Bielska-Białej.
  - Osadzona mapa Google z pinezką na współrzędnych **49.885714, 19.135268** (nigdy adres „Brzozowa 17”), bez klucza API: `https://www.google.com/maps?q=49.885714,19.135268&z=15&output=embed`. Mapa ustawia cookies Google, więc ładuje się dopiero po zgodzie na kategorię „Mapy” (R14) albo po kliknięciu „Pokaż mapę”; do tego czasu w jej miejscu jest blok z tym przyciskiem i informacją o cookies Google.
  - Osobna etykieta „Adres biura: ul. Do Lasu 25, Bielsko-Biała” tylko w kontakcie, nie w tej sekcji.
  - Linki „Wyznacz trasę” do Map Google (cel: te same współrzędne) z Bielska-Białej, Kóz, Kęt i Wilamowic, w nowej karcie.
  - Bez kilometrów i czasów dojazdu, dopóki nie zostaną zmierzone.
- **R10.** Klauzula pod ofertą: „Oferta ma charakter informacyjny i nie stanowi oferty w rozumieniu art. 66 Kodeksu cywilnego. Termin realizacji jest planowany. Szczegóły ustalamy indywidualnie.”

### Zaufanie

- **R12.** Dane rejestrowe z sekcji faktów w `src/data/company.mjs` (jedno źródło dla stopki, kontaktu i schematu): widoczne w stopce i sekcji kontaktu oraz w `HomeAndConstructionBusiness` (`taxID` = NIP; `identifier` = REGON jako `PropertyValue`). Zdanie „Działamy od 2014 r.” (fakt z rejestru). Zapis adresu: „ul. Do Lasu 25”.
- **R13.** `company.googleBusinessProfile` = `https://www.google.com/search?kgmid=/g/11yn13tdbh` zamiast obecnego linku `share.google`. Do zamiany na link Map Google (`cid`), gdy będzie znany.
- **R17.** Strona `/polityka-prywatnosci` z gotowego, typowego wzoru dla małej firmy, uzupełnionego danymi z R12. Musi zawierać: administratora; dane z formularza (cel: odpowiedź na zapytanie; podstawa: art. 6 ust. 1 lit. b i f RODO; przechowywanie: do zakończenia korespondencji, nie dłużej niż 12 miesięcy); odbiorców (Vercel — hosting, Resend — wysyłka e-maili, Google — GA4 i mapa); przekazanie danych do USA (EU-US Data Privacy Framework); cookies (GA4, mapa, zapis wyboru banera) i ich podstawę (zgoda); prawa osoby i prawo skargi do Prezesa UODO. Link w stopce i w banerze.

### Pomiar

- **R14.** Baner zgody na bazie biblioteki open source **vanilla-cookieconsent** (MIT, bez zewnętrznego serwera), w kolorach i czcionkach strony.
  - Dwie kategorie: „Statystyki (Google Analytics)” i „Mapy (Google Maps)”. Domyślnie brak zgody na obie. Przyciski „Akceptuję” i „Odrzucam” równorzędne. Brak decyzji = brak śledzenia.
  - Tryb podstawowy Consent Mode v2: `consent default` (wszystko denied) → po zgodzie wstawienie gtag → `consent update` z `analytics_storage: granted` → `config`. `ad_storage`, `ad_user_data`, `ad_personalization` zawsze denied.
  - GA4 przestaje ładować się przez Partytown (zwykły skrypt po zgodzie). Partytown służy dziś tylko GA4, więc usuwamy `@astrojs/partytown` z `astro.config.mjs` i zależności.
  - Link „Ustawienia cookies” w stopce. Wycofanie zgody: `consent update` denied, usunięcie `_ga`/`_ga_*` (autoClear biblioteki), przeładowanie strony. Wybór pamiętany 12 miesięcy.
  - Akceptujemy, że GA4 pokaże tylko część ruchu.
- **R15.** Zdarzenia GA4 (tylko po zgodzie): `generate_lead` z parametrem `contact_topic` (`ogladanie` lub `budowa`) po udanym wysłaniu formularza (gdy `/api/contact` odpowie sukcesem, `src/scripts/contact-form.ts`) oraz `phone_click` po kliknięciu dowolnego linku `tel:` (jeden wspólny nasłuch). Bez danych osobowych w zdarzeniach.
- **R18.** Główne źródło liczby zgłoszeń: **skrzynka e-mail firmy.**
  - Każde udane zgłoszenie to e-mail z Resend na adres firmy; temat już kończy się „Umówienie oglądania nieruchomości” dla zgłoszeń o oglądanie. Bez zmian w kodzie.
  - Po 4 i 8 tygodniach (potem raz w miesiącu) Sebastian lub właściciel liczy te e-maile.
  - Nie logi Vercel — są przechowywane krótko; skrzynka trwale.
  - GA4 służy tylko do analizy źródeł ruchu na próbce osób, które zgodziły się na statystyki.
  - Telefony: kliknięcia `tel:` tylko w GA4; umówione oglądania właściciel notuje przy rozmowie („skąd Pan wie o ofercie?”).

## Rozważane alternatywy

| Decyzja | Wybrane | Odrzucone | Powód |
|---|---|---|---|
| Adres strony inwestycji | zostaje `/pisarzowice-etap-ii` | nowy adres + 308 | strona już rankuje (poz. 8,4); zmiana możliwa przy przebudowie struktury |
| Baner zgody | vanilla-cookieconsent | własny baner; płatny CMP (Cookiebot, CookieYes) | gotowe, darmowe, bez zewnętrznego serwera; własny = więcej pracy; CMP = opłata i skrypt z zewnątrz |
| Tryb zgody | podstawowy | zaawansowany Consent Mode | zaawansowany wysyła dane do Google przed zgodą |
| Brak decyzji / zaznaczone pola | brak decyzji = brak śledzenia | „brak akcji = zgoda”, domyślnie zaznaczone pola | nieważna zgoda (wyrok TSUE C-673/17 Planet49), ryzyko kontroli |
| Partytown | usunąć | zostawić i bramkować zgodą | przekazywanie zgody do workera Partytown to dodatkowa złożoność dla jednego skryptu |
| Mapa | osadzona Google Maps po zgodzie | statyczny obraz; OpenStreetMap | decyzja Sebastiana: znajoma mapa dla kupujących; koszt: kategoria zgody „Mapy” |
| Liczenie zgłoszeń | skrzynka e-mail | logi Vercel; nowy licznik w API | logi przechowywane krótko; skrzynka już istnieje i jest trwała |
| Dane 3 domów | stała `investmentStatus` | model „inwestycja + domy” | domy 2–3 nie są w sprzedaży; pełny model, gdy w sprzedaży będą ≥ 2 domy |
| Polityka prywatności | typowy wzór | tekst od prawnika | decyzja Sebastiana: niski ruch, minimalny nakład; ryzyko w „Ryzyka” |

## Ryzyka

| Ryzyko | Ograniczenie |
|---|---|
| Zmiana tytułu i H1 strony inwestycji obniży jej pozycję 8,4 | adres bez zmian; tytuł nadal zawiera „dom na sprzedaż” i „Pisarzowice”; porównanie w GSC po 4 tygodniach |
| Kupujący uzna zdjęcia za oferowany dom | podpisy R16 przy każdym zdjęciu; brak słowa „gotowy” |
| Sprzedaż domu w budowie może podlegać ustawie deweloperskiej | decyzja Sebastiana: publikujemy z klauzulą R10 — to nie jest opinia prawna; na stronie brak słów „rezerwacja”, „zaliczka”, „umowa deweloperska”, dopóki prawnik nie potwierdzi formy sprzedaży |
| Polityka prywatności z wzoru, bez prawnika | typowy wzór + komplet punktów z R17; do przeglądu, gdy ruch wzrośnie |
| GA4 widzi tylko część ruchu | liczba zgłoszeń ze skrzynki (R18), widoczność z Search Console |
| Skrypt GA4 lub mapa załaduje się przed zgodą | kryterium odbioru: brak żądań do googletagmanager.com i google.com/maps przed zgodą |
| Awaria Resend ukryje zgłoszenia | formularz pokazuje błąd przy niepowodzeniu (istniejąca obsługa); testowe zgłoszenie po wdrożeniu |
| gtag bez Partytown spowolni stronę | ładowany dopiero po zgodzie, asynchronicznie; Lighthouse przed i po |
| Zmiany treści psują testy | testy aktualizowane w tej samej zmianie |
| Wycofanie zmian | jeden branch; cofnięcie commita, bez migracji danych |

## Poza zakresem

Portale ogłoszeniowe, Google Ads, wizualizacje wnętrz, strony pod miejscowości bez oferty (Czechowice, Hałcnów itp. — ryzyko „doorway pages”), zmiana adresu URL inwestycji, przebudowa układu, model danych „inwestycja + domy”, R11: dane strukturalne oferty nieruchomości (Google nie pokazuje z nich rozszerzonego wyniku).

## Otwarte

- Forma prawna sprzedaży domu w budowie — ustawa z 20 maja 2021 r. o ochronie praw nabywcy lokalu mieszkalnego lub domu jednorodzinnego oraz o Deweloperskim Funduszu Gwarancyjnym (rachunek powierniczy, prospekt informacyjny, składka na DFG). Do potwierdzenia przez właściciela/prawnika przed podpisaniem umowy z kupującym.
- Odległości i czasy dojazdu — do zmierzenia (R9).
- Media przy działce (woda, kanalizacja, gaz, prąd) — niepotwierdzone, nie publikujemy.
- Link Map Google (`cid`) do Profilu Firmy (R13).
- Opinie w Google — właściciel prosi klientów; poza kodem.

## Kryteria odbioru

- `npm run check` (typy Astro), `npm run build`, `npm test` (testy w `tests/`) i `npm run check:seo` (istniejący walidator tytułów, opisów, canonicali i sitemap) przechodzą.
- Żadna widoczna treść ani meta tag nie twierdzi, że oferowany dom jest „gotowy”, ani nie mówi „etap II” (wyjątek: adres URL i identyfikatory z R6). Cena zawsze z „za stan deweloperski”; termin jako planowany; stan domów zgodny z R7; `investmentStatus` widoczny na stronie inwestycji i liście ofert.
- `properties.ts`: komentarz z datami potwierdzeń zgodny z R7.
- Każde zdjęcie domu ma podpis z R16; teksty alternatywne go nie przeczą; nowy `og-image.jpg` bez zdjęcia domu.
- Strona główna: tytuł ≤ 60 znaków z budową, meta opis, H1 i link do budowy z R2–R3. Stopka z opisem ≤ 160 znaków (R5).
- Strona inwestycji: sekcje z R8–R10; mapa na współrzędnych z R9; linki „Wyznacz trasę” z czterech miejscowości; brak kilometrów.
- Stopka i kontakt: dane rejestrowe z R12, „Działamy od 2014 r.”, link do Profilu Firmy (R13), link do polityki prywatności i „Ustawienia cookies”.
- `/polityka-prywatnosci` zawiera wszystkie punkty z R17.
- Baner: „Akceptuję” i „Odrzucam” równorzędne, link do polityki prywatności, wybór pamiętany po odświeżeniu.
- Brak żądań do googletagmanager.com, google-analytics.com i google.com/maps przed zgodą i po odmowie; po wycofaniu zgody brak cookies `_ga*` i brak nowych żądań GA.
- Po zgodzie zdarzenia z R15 widoczne w GA4 DebugView.
- `@astrojs/partytown` usunięty z `astro.config.mjs` i `package.json`.
- Testowe zgłoszenie „oglądanie” dochodzi na skrzynkę firmy z tematem kończącym się „Umówienie oglądania nieruchomości” (R18).
- Walidacja: Schema Markup Validator dla `WebSite`; Rich Results Test dla `BreadcrumbList` i `HomeAndConstructionBusiness` — bez błędów.
