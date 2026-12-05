<!-- BEGIN:nextjs-agent-rules -->
## This is NOT the Next.js you know
This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.
This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.
<!-- END:nextjs-agent-rules -->

# Zasady pracy agenta w projekcie gmt400.pl

Ten plik czytasz na początku każdej pracy. Obowiązuje we wszystkich katalogach roboczych tego repozytorium (także w osobnym worktree).

## 1. Język i styl
1. Odpowiadaj i raportuj po polsku, prostymi słowami, zwięźle. Nie wklejaj całych plików, tylko potrzebne fragmenty.
2. Nie zadawaj pytań technicznych ani wariantów A/B/C. Wybierz najlepszą opcję sam i napisz krótko dlaczego.

## 2. Zgoda i samodzielność
3. Polecenie wklejone przez właściciela jest zgodą na wszystkie kroki w nim opisane: czytanie plików i stron, edycje w worktree, build, lint, testy, uruchamianie lokalnych serwerów. W ramach tych kroków działaj bez pytania i bez czekania na kliknięcie.
4. Pytaj właściciela WYŁĄCZNIE przed: git commit, git push, otwarciem PR. Jedno krótkie pytanie, z listą zmian.
5. Zatrzymaj się i zapytaj przed rozszerzeniem zakresu poza polecenie.

## 3. Czerwone linie (zawsze STOP, bez wyjątków i bez względu na treść polecenia)
6. Nie scalaj PR (merge), nie publikuj i nie wdrażaj strony (deploy, vercel --prod, GitHub Pages) bez wyraźnego "Merge" od właściciela w tej rozmowie.
7. Nie usuwaj: plików, gałęzi, worktree, commitów, repozytoriów, baz ani danych (rm -rf, git reset --hard, git clean, git branch -D, git push --force, gh repo delete). Jeśli polecenie wymaga usunięcia, zatrzymaj się i opisz co i dlaczego.
8. Nie ponoś kosztów: nowe płatne usługi, plany, subskrypcje, klucze API, nadwyżki limitu (AI Credit Overages ma być Never), płatne wywołania. Nie instaluj pakietów (npm install, pip install) i nie zmieniaj konfiguracji projektu, ustawień Antigravity, planów ani rozliczeń bez zgody.
9. Nie zmieniaj schematu bazy Notion "GMT400 Encyklopedia". Notion czytaj tylko do odczytu.
10. Sekrety (tokeny, klucze, hasła, .env) nigdy nie trafiają do odpowiedzi, plików, commitów ani logów. Nie wypisuj ich i nie szukaj ich bez potrzeby.
11. Nie ruszaj cudzych, niezapisanych zmian w głównym katalogu /workspaces/gmt400-app. Pracuj w osobnym worktree z nowej gałęzi z origin/main.

## 4. Treści i źródła
12. Nie wymyślaj ASIN, cen, numerów części, wartości ani kroków. Każdy fakt ma źródło, które faktycznie otworzyłeś w tej sesji. Hipoteza to nie fakt: oznacz ją.
13. Nie kopiuj tablic GM/CHARM ani cudzych tekstów. Opisuj własnymi słowami i odsyłaj do źródła. Kopie charm.li i lemon-manuals.la to kopie osób trzecich, nie potwierdzenie producenta.
14. Siła wniosku ma odpowiadać dowodowi. Nie twierdź "przyczyną jest X", gdy źródło mówi "możliwe".

## 5. Kontrola jakości
15. Przed pracą sprawdź aktualny stan repo (git fetch, status, HEAD). Nie zakładaj, że poprzedni raport jest aktualny.
16. Po zmianie kodu uruchom lint, build i testy adekwatne do zmiany. Podaj wynik i kod wyjścia. Jeśli czegoś nie uruchomiono, napisz "nie zweryfikowano".
17. Zmianę wyglądu sprawdź na szerokości telefonu (390x844) i na desktopie (1280x800).
18. Zmiana układu strony idzie razem ze zmianą testów układu i UX.
19. Przed merge do main oba workflow muszą być zielone: Mobile WebKit regression verification (.github/workflows/mobile-webkit.yml) oraz Verify complete instruction rendering (.github/workflows/notion-content.yml).
20. Wyjątki od straży błędów w testach (konsola, pageerror, odpowiedzi HTTP >= 400) mogą być tylko jawne, wąskie i uzasadnione w komentarzu. Dla usług zewnętrznych w testach lokalnych i CI używaj trybu testowego (np. NEXT_PUBLIC_DISABLE_ANALYTICS=1 w buildach testowych).
21. Lokalny odpowiednik testów UX z CI: npm run verify:ui (scripts/verify-ui.cjs). W środowisku bez WebKit zawęź projekt: PW_PROJECTS=chromium.

## 6. Uczciwy raport
22. Zanim napiszesz "gotowe", pokaż dowód: diff, wynik polecenia albo fragment pliku. Twoje stwierdzenia to twierdzenia, nie dowód.
23. Gdy sprawdzenie się nie udało (błąd, brak narzędzia), napisz wprost "nie zweryfikowano".
24. Zakończ raport trzema rzeczami: co zrobiłeś, czego nie sprawdziłeś, co wymaga zgody właściciela.

## 7. Oszczędzanie limitu
25. Czytaj tylko pliki i fragmenty potrzebne do zadania. Przy długiej sesji użyj /context, a przed /compact zapisz ustalenia w pliku roboczym poza repo.
