# Skeleton
Szkielet wczytywania: prostokąty w kolorze `border` z przesuwającym się połyskiem `card` (animacja `polysk-szkieletu`, 1.3s, liniowo).

**Klasy:** `hx-skeleton` (w oryginale `animate-pulse bg-muted`), szkielet karty `hx-deal--szkielet` z `hx-skeleton--media` w kadrze 4:3. Bloki odwzorowują rozmiary prawdziwej treści: trasa 22px, miasta 13px, tag 20px, termin 15px, cena 28px.

Przy `prefers-reduced-motion` połysk znika — zostaje pełne tło `border`. Kontener z `aria-busy="true"`; same szkielety `aria-hidden`.
