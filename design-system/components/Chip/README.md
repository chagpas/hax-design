# Chip
Przełącznik filtra okazji: wybrany ma pełne czarne wypełnienie (`foreground`), wolny — białe tło `card` z obrysem `border-control`.

**Klasy (z kodu źródłowego):** `chip` + `chip-wybrany | chip-wolny`; rozmiary `chip-maly` (32px), domyślny 44px, `chip-duzy` (48px, filtr terminu). Wiersz filtrów: `hx-filtry` z etykietą `hx-filtry__label` („Typ”) lub `hx-filtry__label--ikona` („Termin” z kalendarzem i pionową kreską).

**Zasady**
- W grupie dokładnie jeden wybrany; stan w `aria-pressed`.
- Ikona Lucide 16px przed tekstem (Lot czarterowy → plane-takeoff, Wizz AYCF → zap, Prywatne przeloty → plane, Ferie → snowflake, długie weekendy → calendar-days).
- Wiersz przewija się poziomo bez paska (`no-scrollbar`); na mobile maska zanikania `krawedz-przewijania`.
