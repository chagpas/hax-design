# SearchPanel
Główna wyszukiwarka: zakładki Loty / Wczasy / Hotele, pasek opcji lub opisu i rząd pól zakończony niebieskim Szukaj. Każda zakładka ma własny panel.

**Struktura:** `hx-search` (obrys 1px `foreground`, tło `card`) › `hx-search__tabs` (`hx-search__tab[aria-selected]`, aktywna odwrócona) › `hx-search__opts` (`hx-toggle[aria-pressed]` — aktywna pogrubiona i podkreślona z offsetem 6px) › `hx-search__fields` (6 kolumn ≥1280, 3 ≥640, 2 mobile).

**Pole (`pole-formularza`, z kodu źródłowego):** 88px (64 mobile), padding 24px, linie `border` z prawej i dołu, ikona `muted-foreground`, etykieta `etykieta-pola` (13px/500) nad wartością 14px/500. Fokus: obrys 2px `ring` do środka. Wariant samodzielny: `pola-osobno` (56px, obrys `border-control`).

Przycisk zamiany kierunku `hx-swap` (36px) siedzi na styku pól Skąd/Dokąd.

**Panele (treść 1:1 z kodu)**
- **Loty:** przełączniki „W jedną stronę / Tam i z powrotem” i „Dokładne daty / Elastycznie”; pola Skąd (WAW), Dokąd (Gdziekolwiek), Wylot (Kiedykolwiek, szerokie), Powrót (najpierw wylot), Szukaj.
- **Wczasy:** opis „Lot, hotel i wyżywienie. Ceny za osobę, rezerwujesz u biura.”; listy Wylot z (plane), Kierunek (earth), Miesiąc wylotu (calendar-range), Długość pobytu (moon); Szukaj na 2 kolumny.
- **Hotele:** opis „Ceny za noc i za cały pobyt, dla podanej liczby osób.”; Dokąd (duże pole 22px, „Miasto lub hotel”), Od, Do, Goście („2 dorosłych, 1 pokój”); Szukaj wyłączony z podpowiedzią „Podaj miasto albo region.” dopóki pole Dokąd jest puste.

Zobacz też: `SearchTabs`, `TextToggle`, `FormField`.