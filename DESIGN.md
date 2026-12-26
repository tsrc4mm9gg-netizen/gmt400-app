# DESIGN.md — gmt400.pl

Kierunek: **Precision Automotive Manual** — ciemny, techniczny portal motoryzacyjny klasy premium. Styl granat + bursztyn, ostry, bez „pigułkozy” i efektu szablonu AI.

Każda zmiana UI musi być zgodna z tym plikiem (reguła w `AGENTS.md`).

## Kolory
- Tło: granat/grafit `#060f1e`.
- Powierzchnie: `#0c1b30`, `#10243e`.
- Bursztyn `#ffb340` oszczędnie, WYŁĄCZNIE dla głównego CTA i aktywnych stanów.
- Maksymalnie 1 dominujący bursztynowy element na jeden widok ekranu. Przycisk „Wesprzyj” stonowany, nigdy ważniejszy od wyszukiwarki i diagnozy.

## Promienie (ostre, techniczne)
- Karty/panele: `8px–12px`.
- Przyciski/inputy: `6px–8px`.
- Tagi: `4px–6px`.
- ZAKAZ „pigułkozy”: `rounded-full` tylko dla małych kropek statusu/avatarów, nie dla kart ani grup przycisków nawigacyjnych.
- ZAKAZ ciężkich `rounded-3xl` (`24–28px`).
- Tokeny: `--radius-sm:4px; --radius-md:6px; --radius-lg:10px; --radius-xl:12px`.

## Głębia i powierzchnie
- Głębia przez cienkie, precyzyjne linie `1px solid rgba(255,255,255,0.08–0.12)`.
- Bez białych wstawek `--paper` na ciemnym tle i ciężkich gradientowych pudełek w pudełku.
- ZAKAZ jaskrawo-białych bloków statystyk rozcinających ciemną stronę. Statystyki: ciemna listwa techniczna (`StatBar`).

## Nawigacja
- ZAKAZ nakładania wielowarstwowych pasków nawigacji i pływających przycisków zasłaniających formularze.

## Typografia i liczby
- Font główny i mono z subsetem `latin-ext` (polskie znaki bez fallbacku).
- Liczby w statystykach, kody OBD/RPO, VIN, roczniki i momenty dokręcania ZAWSZE w foncie monospace z `tabular-nums` (klasa `.tech-num`).

## Prymitywy
- Używaj `src/components/ui/` (`Button`, `Card`, `Badge`, `StatBar`) i `cn()` z `src/lib/cn.ts` zamiast pisać style od zera.
- Cele dotykowe min. 44px na mobile.
- Ikony: `lucide-react`, bez emoji jako ikon UI.
