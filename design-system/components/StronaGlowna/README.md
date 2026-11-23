# StronaGlowna
Strona główna hax.travel 1:1 według zrzutu (widok zalogowanego członka), złożona wyłącznie z komponentów systemu.

Kolejność: SiteHeader → hero (LiveIndicator, H1 `hero`, lead, PriceStats | „Okazja dnia” z DealCard) → SearchPanel → „Dzisiejsze okazje” (SectionHeader, SegmentedControl, dwa wiersze Chip, 8× DealCard, przycisk „Zobacz wszystkie okazje”) → NotifyForm → SiteFooter.

Odstępy sekcji: `space-24` desktop / `space-14` mobile. Na mobile wyszukiwarka wskakuje zaraz pod lead, potem kafle cen i Okazja dnia. Samodzielny plik HTML tej strony: `strona-glowna.html` w katalogu głównym repozytorium.
