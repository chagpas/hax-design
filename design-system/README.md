# HaxTravel

Polski klub okazji podróżniczych. System opisuje stronę hax.travel tak, jak jest zbudowana dziś: płaską, kanciastą, z ciepłym złamanym tłem, czarnym tuszem jako kolorem wyboru i jednym niebieskim kolorem akcji. Wszystkie wartości pochodzą z kodu strony (zmienne CSS `:root` i `.dark`, klasy `pismo-*`, `chip-*`, `pole-formularza`) i ze zrzutu strony głównej.

## Treść i ton

- **Po polsku, krótko, konkretnie.** Zdanie mówi, co dostajesz: „Skanery szukają tanich lotów, a Ty dokładasz hotel, auto i resztę.”
- **Uczciwie o pieniądzach.** Mówimy wprost, kto płaci prowizję („prowizję płaci nam sprzedawca”) i że „Pośredniczymy - każdą usługę rezerwujesz u jej dostawcy.”
- **„Ty” wielką literą** w zwrotach do czytelnika („Twój wyjazd”, „Twój e-mail”, „pod Twój termin”).
- **Ceny:** „od 49 zł”, „2296 zł”, zawsze z dopiskiem „za osobę”; liczby tysięcy z twardą spacją („186 143”, „58 646 w ofercie”). Cyfry tabelaryczne.
- **Trasy i daty:** kody IATA wersalikami „KRK — YVR”, pod nimi pełne nazwy „Kraków - Vancouver”; terminy „10 - 25 lutego, 14 nocy”. Spacje przy myślnikach są niełamliwe.
- **Bez wykrzykników i emoji.** Obietnica jest skromna: „Nie wysyłamy nic poza tym.”

## Fundamenty wizualne

- **Kanciasto.** `radius-none` wszędzie: karty, przyciski, chipy, pola, zdjęcia. `radius-full` tylko dla kropek statusu.
- **Linie zamiast cieni.** `shadow-card: none`. Głębię dają linie włosowe `border`, mocniejsze ramki `foreground` (wyszukiwarka, kafle cen, segmenty) i biel kart na tle `background`.
- **Czerń znaczy „wybrane”.** Aktywna zakładka, chip, segment i tag „Tam i z powrotem” mają tło `foreground` i tekst `background`.
- **Jeden kolor akcji.** `primary` (hsl 233 79% 53%) tylko na przycisku głównym (Szukaj, Powiadom mnie) i na „x” w logo. Linki tekstowe w `primary-strong`.
- **Zdjęcia pod scrimem.** Kadr 4:3, gradient `surface-inverse` 35% → 15% → 85%, nazwa miasta w Inter Tight na dole kadru.
- **Duża, ściśnięta typografia display** (Inter Tight, tracking do −0.045em) kontra spokojny tekst IBM Plex Sans 15px.

## Kolory

| Rola | Token | Użycie |
| --- | --- | --- |
| Tło | `background` / `surface` | Ciepła złamana biel strony |
| Tusz | `foreground` | Tekst, mocne ramki, stan wybrany |
| Karta | `card` | Karty okazji, wyszukiwarka, pola |
| Drugorzędny tekst | `muted-foreground` | Podpisy, etykiety pól, „za osobę” |
| Linie | `border`, `border-control` | Włosowe podziały / obrys kontrolek (≥3:1) |
| Akcja | `primary`, `primary-strong` | Szukaj, Powiadom mnie / linki |
| Stopka | `surface-inverse` | Ciemna stopka, scrim zdjęć |
| Stany | `success`, `urgent`, `warning`, `destructive` | Kropka na żywo, nowe powiadomienie, ostrzeżenia, błędy |

Motyw ciemny (`.dark` w kodzie) jest zdefiniowany dla każdego tokenu.

## Typografia

- **Inter Tight** (`--font-display`): H1 `hero` 112px/0.98/500/−0.045em, `h2-rozdzial` 34px/600, nazwy miast 38px, ceny 28–32px/500/−0.03em, trasy 22px/600, logo 22px/600.
- **IBM Plex Sans** (`--font-sans`, z `font-feature-settings: "cv11","ss01","ss03"`): body 15px/1.625, lead 18px, nawigacja 14px/500, drobny 13px, etykieta 13px/500, podpis 12px.
- Oba kroje ładowane z Google Fonts (w kodzie strony jako warianty zmienne „Variable” z własnego serwera).

## Logo

Znak słowny złożony z pisma, nie plik graficzny: **HaxTravel** w Inter Tight 600, tracking −0.03em, litera „x” w `primary`. Klasa `hx-logo` (`<a class="hx-logo">Ha<b>x</b>Travel</a>`). W stopce 18px w `surface-inverse-foreground`, a pod nią znak wodny „HaxTravel” 290px w 9% krycia.

## Układ i odstępy

- Płótno `.plotno`: maks. 1360px (`container-max`), marginesy 24px (`space-6`).
- Sekcje co `space-24` (desktop) / `space-14` (mobile). Hero: kolumna treści + kolumna „Okazja dnia” 400px, odstęp `space-16`.
- Siatka okazji: 4 kolumny ≥1024px, 2 poniżej, rynna `space-4`; padding karty `space-5`.
- Cele dotyku min. 44px (`control-sm`), przyciski 48/56px, pola wyszukiwarki 88px (`search-row`).

## Ikony

Lucide, obrys 1.75, 16×16 (20×20 po prawej stronie pól-przycisków), w kolorze tekstu: w kodzie wstawiane inline jako `<svg class="hx-i">`, żeby dziedziczyły `currentColor`. Wszystkie 20 ikon strony leży w grupie zasobów **Ikony** (pliki SVG w kolorze `foreground` #0d0e11). Ikona zawsze obok tekstu albo z `aria-label` na przycisku.

| Ikona | Gdzie |
| --- | --- |
| search | Szukaj w nagłówku |
| globe | Waluta PLN |
| route | Twój wyjazd |
| bell | Powiadomienia, Ustaw alert cenowy |
| map-pin | Skąd, Dokąd |
| arrow-right-left | Zamiana kierunku |
| calendar, calendar-check, calendar-range, calendar-days | Daty, tryb terminu, chipy terminów |
| plane, plane-takeoff, zap | Prywatne przeloty, czartery/rejsowe, Wizz AYCF |
| earth, moon, users | Kierunek, długość pobytu, goście |
| party-popper, snowflake | Święta i Sylwester, Ferie zimowe |
| check, mail | Lista korzyści, zapis e-mail |

## Ruch

- `wjazd` — elementy hero wjeżdżają 22px w górę z zanikaniem, 0.72s, kolejne opóźnione o 90ms (`--o`).
- Karta okazji unosi się o 4px na hover, zdjęcie przybliża 1.04.
- `odslon` — karty okazji pojawiają się przy przewijaniu (zanikanie + 36px w górę), kolejne kolumny opóźnione o 8% (`--i`).
- `kadr-oddal` — zdjęcie w kadrze oddala się z 1.16 do 1 podczas przewijania; `znak-stopki` wjeżdża od dołu.
- Animacje przewijania działają tam, gdzie przeglądarka zna `animation-timeline` (inaczej elementy są po prostu widoczne).
- Kropka na żywo pulsuje (1.6s), szkielet ma połysk 1.3s. Wszystko wyłączone przy `prefers-reduced-motion`.

## Komponenty

| Grupa | Komponenty |
| --- | --- |
| Marka | **Logo** |
| Akcje | **Button** |
| Filtry | **Chip**, **SegmentedControl**, **SearchTabs**, **TextToggle** |
| Etykiety | **Tag**, **ScoreBadge** (ocena X/100 na miniaturze), **LiveIndicator** |
| Oferta | **DealCard**, **DealOfDay**, **PriceStats** |
| Formularze | **SearchPanel** (Loty, Wczasy, Hotele), **FormField**, **NotifyForm** |
| Stany | **Skeleton**, **Toast** |
| Układ | **SiteHeader**, **SiteFooter**, **SectionHeader**, **MemberPromo**, **SkipLink** |
| Strony | **StronaGlowna** — strona główna 1:1 |

Komponenty to czysty HTML + `components/bundle.css` (bez JavaScriptu). Załaduj `tokens.css`, potem `components/bundle.css`, i używaj klas z README każdego komponentu. Nazwy klas z kodu źródłowego (`chip`, `chip-wybrany`, `chip-wolny`, `pole-formularza`, `etykieta-pola`, `pismo-*-v2`, `h2-rozdzial`, `kontrolka-*`, `znak-stopki`) zostały zachowane; złożone bloki, które w kodzie były zbiorem klas Tailwind, mają prefiks `hx-`.

## Dostępność

- Tekst ≥4.5:1 w obu motywach (`muted-foreground` na `background` i `card`); obrysy kontrolek `border-control` ≥3:1.
- Fokus: obrys 2px `ring` z odstępem 2px (w polach — do środka).
- Stany w atrybutach: `aria-pressed` (chipy, segmenty, przełączniki), `aria-selected` (zakładki), `aria-label` na kartach i ikonach.
- Link „Przejdź do treści” na początku strony.
