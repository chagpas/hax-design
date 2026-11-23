# hax-design

Design system HaxTravel i strona główna hax.travel odtworzona 1:1 z komponentów systemu.

## Zawartość

| Ścieżka | Co to jest |
| --- | --- |
| `strona-glowna.html` | Strona główna w jednym pliku (tokeny i style w środku, zdjęcia z Unsplash). Otwórz w przeglądarce. |
| `design-system/README.md` | Księga marki: ton, kolory, typografia, logo, siatka, ikony, ruch, dostępność. |
| `design-system/tokens.json` | Tokeny: kolory (motyw jasny i ciemny), typografia, odstępy, zaokrąglenia, cienie, rozmiary. |
| `design-system/tokens.css` | Te same tokeny jako zmienne CSS (`--background`, `--primary`, `--space-6`…). |
| `design-system/components/bundle.css` | Style wszystkich komponentów. Ładuj po `tokens.css`. |
| `design-system/components/<Nazwa>/` | `README.md` (zasady i klasy) + `preview.html` (podgląd do otwarcia w przeglądarce). |
| `design-system/assets/Ikony/` | 20 ikon Lucide użytych na stronie (SVG). |
| `design-system/assets/Zdjecia/` | Zdjęcia miast z kart okazji. |

## Użycie

```html
<link rel="stylesheet" href="design-system/tokens.css">
<link rel="stylesheet" href="design-system/components/bundle.css">
```

Potem klasy z README komponentów, np. karta okazji `hx-deal`, chip `chip chip-wybrany`, ocena `hx-score`, przycisk `hx-btn hx-btn--primary`. Motyw ciemny: `data-theme="dark"` na `<html>` (lub automatycznie z ustawień systemu).

## Komponenty

Logo · Button · Chip · SegmentedControl · SearchTabs · TextToggle · Tag · ScoreBadge · LiveIndicator · DealCard · DealOfDay · PriceStats · SearchPanel · FormField · NotifyForm · Skeleton · Toast · SiteHeader · SiteFooter · SectionHeader · MemberPromo · SkipLink · StronaGlowna
