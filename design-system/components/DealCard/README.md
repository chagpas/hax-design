# DealCard
Karta okazji lotniczej: zdjęcie 4:3 z nazwą miasta i oceną, pod nim trasa IATA, miasta, tagi, termin i cena za osobę.

**Struktura:** `a.hx-deal` › `hx-deal__media` (img + scrim + `hx-deal__top` z `hx-score` + `hx-deal__city`) › `hx-deal__body` (`hx-route` z kreską 20×1px, `hx-deal__names`, `hx-deal__tags`, `hx-deal__dates`, `hx-deal__foot` z `hx-price`, opcjonalnie `hx-price-was` „Wcześniej ~~326 zł~~”, `hx-price-note` „za osobę”).

**Zasady**
- Scrim od góry: `surface-inverse` 35% → 15% → 85%; tekst na zdjęciu `photo-foreground`.
- Hover: karta unosi się o 4px, zdjęcie przybliża się do 1.04. Bez cienia.
- Siatka `hx-deals-grid`: 4 kolumny ≥1024px, 2 poniżej, rynna `space-4`.
- `aria-label` całej karty: „Zobacz ofertę: Kraków (KRK) - Rabat (RBA)”.
- Konsument dostarcza zdjęcie miasta (poziome, ≥900px szer.) — patrz grupa zasobów „Zdjęcia”.
