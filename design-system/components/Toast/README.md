# Toast
Krótki komunikat po akcji (zapis alertu, e-maila, błąd) — biblioteka Sonner w wariancie `tost-plaski`, czyli bez zaokrągleń.

**Klasy:** `hx-toast` (356px, padding 16px, obrys `border`, tło `card`, 13px, cień Sonnera `0 4px 12px rgba(0,0,0,.1)` — jedyny cień w systemie, bo toast unosi się nad treścią), `hx-toast__title` (500), `hx-toast__desc` (`muted-foreground`), przycisk akcji `hx-toast__action` (24px, odwrócony). Ikona stanu: `hx-toast--sukces` (`success-strong`), `--blad` (`destructive`), `--ostrzezenie` (`warning-strong`).

Pozycja jak w Sonnerze (dół ekranu), skrót klawiszowy regionu powiadomień: Alt+T. Sukces z `role="status"`, błąd z `role="alert"`. Treść: jedno zdanie, bez wykrzyknika.
