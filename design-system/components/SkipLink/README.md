# SkipLink
Pierwszy element strony: link „Przejdź do treści”, ukryty do chwili, gdy dostanie fokus z klawiatury.

**Kod:** `<a class="hx-skip" href="#tresc">Przejdź do treści</a>` na początku `<body>` oraz `<main id="tresc" tabindex="-1">`. Po fokusie: przypięty w lewym górnym rogu (16px), tło `card`, 14px/600, obrys 2px `primary` z odstępem 2px.
