# ScoreBadge
Ocena jakości okazji w skali 0–100, wyświetlana w prawym górnym rogu miniatury karty jako „95 /100” w prostokątnej ramce.

**Znaczenie.** Liczba mówi, jak dobra jest okazja na tle zwykłych cen na tej trasie. Lista „Dzisiejsze okazje” jest sortowana malejąco po ocenie (na stronie głównej: 95, 94, 94, 94, 93, 93, 92, 92).

**Kod (1:1 ze źródła)**
```html
<div class="hx-deal__top etykieta-v2">
  <span></span>
  <span class="hx-score etykieta-v2" role="img" aria-label="Ocena 95 na 100">95<small>/100</small></span>
</div>
```
W oryginale: `inline-flex shrink-0 items-baseline gap-1 whitespace-nowrap tabular-nums border border-current px-2 py-0.5` w rzędzie `etykieta-v2`, a „/100” w `pismo-podpis-v2 font-normal`.

**Wygląd**
- Liczba 13px/18px waga 500 (`etykieta-v2`), mianownik „/100” 12px/16px waga 400, przerwa 4px, linia bazowa wspólna.
- Obrys 1px w `currentColor`, bez wypełnienia, bez zaokrągleń (`radius-none`), padding 2px 8px.
- Na zdjęciu kolor `photo-foreground` (biały) — czytelny dzięki górnej części scrimu (`surface-inverse` 35%). Na jasnym tle klasa `hx-score--na-jasnym` (kolor `foreground`).
- Cyfry tabelaryczne, żeby ramki w siatce miały równą szerokość.

**Umiejscowienie.** Rząd `hx-deal__top` (min. 24px wysokości) na górze kadru, z paddingiem kadru `space-5`; lewa komórka (pusty `<span>`) jest zarezerwowanym miejscem, ocena zawsze dosunięta do prawej.

**Kiedy nie pokazywać.** Karta „Okazja dnia” nie ma oceny — zamiast niej nad kartą stoi podpis „8426 km stąd, 13% taniej niż zwykle na tej trasie”. Bez oceny zostaw pusty rząd `hx-deal__top`, żeby nazwa miasta nie podskoczyła.

**Dostępność.** `role="img"` i `aria-label="Ocena 95 na 100"` — czytnik nie przeczyta „95 ukośnik 100”.
