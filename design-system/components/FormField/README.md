# FormField
Pole formularza z etykietą nad wartością — `pole-formularza` z kodu źródłowego — w trzech odmianach: tekst, lista (`select`) i przycisk otwierający okno (daty, goście).

**Klasy:** `pole-formularza` › opcjonalna ikona `hx-i` (`muted-foreground`, 16px; 20px `hx-i--lg` po prawej stronie przycisków) › `pole-formularza__main` › `etykieta-pola` (13px/500, `muted-foreground`) + `input` / `select` / `pole-formularza__value` (14px/500; pusta wartość w `muted-foreground` przez `pole-formularza__value--empty`). Duże wpisywanie (hotele): `input.pole-formularza__duze` — Inter Tight 22px/500.

**Stany:** hover — tło `muted` 40%; fokus — obrys 2px `ring` do środka (`outline-offset: -2px`); placeholder waga 400.

**Odmiany:** w pasku (88px, linie `border` z prawej i z dołu, bez ramki) · `pola-osobno` (56px, obrys `border-control`, na hover `foreground`, tło `card`) · samodzielne pole e-mail `hx-input` (44px, obrys `border-control`, fokus `ring` z offsetem 2px).

Zawsze z `<label>` lub `aria-label`; przycisk-pole z `aria-haspopup="dialog"`.
