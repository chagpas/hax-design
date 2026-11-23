# SearchTabs
Zakładki rodzaju wyszukiwania (Loty / Wczasy / Hotele): prostokątne pola 52px rozdzielone liniami `border`, aktywne odwrócone na czarno.

**Klasy:** `hx-search__tabs[role=tablist]` › `hx-search__tab[role=tab][aria-selected]` (14px/500, padding 0 24px, 44px mobile). Każda zakładka wskazuje panel przez `aria-controls`; nieaktywne panele mają `hidden`. W oryginale tło aktywnej zakładki to przesuwająca się „pigułka” (`transition: top, left, width, height .2s ease-out`).
