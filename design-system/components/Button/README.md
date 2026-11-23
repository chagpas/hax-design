# Button
Prostokątny przycisk bez zaokrągleń w czterech odmianach: primary (jedyna niebieska akcja), outline (czarny obrys, na hover pełne wypełnienie), secondary (jasny na ciemnym bloku) i ikonowy 44×44.

**Klasy:** `hx-btn` + `hx-btn--primary | --outline | --secondary | --icon`, rozmiar `hx-btn--lg` (56px, Inter Tight 17px), `hx-btn--search` (pełna szerokość, 64/88px, 18px). Link tekstowy: `hx-link` (13px, 600, `primary-strong`).

**Zasady**
- Na ekranie jedna akcja `primary` na blok (Szukaj, Powiadom mnie). Reszta to `outline`.
- Wysokość minimalna 48px (`control-md`), duże 56px (`control-lg`), ikonowe 44px (`control-sm`).
- `:active` skaluje do 0.98; fokus: obrys 2px `ring`, offset 2px.
- Wyłączony primary: tło `muted`, tekst `muted-foreground`, bez przezroczystości.
- Ikona Lucide 16px przed tekstem, odstęp `space-2`.

Konsument dostarcza etykietę i ewentualną ikonę `<svg class="hx-i">`.
