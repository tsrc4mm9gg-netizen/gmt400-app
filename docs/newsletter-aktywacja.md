# Newsletter GMT400.pl — aktywacja (krok właściciela)

Wybrana usługa: **Buttondown** — plan darmowy do 100 subskrybentów
(sprawdzone 25.12.2026), prosty formularz zapisu bez klucza API,
potwierdzenie zapisu e-mailem (double opt-in) i link wypisu w każdej
wiadomości obsługuje Buttondown.

Kod strony jest gotowy. Zapisy włączysz jednym krokiem po założeniu konta:

1. Załóż darmowe konto na https://buttondown.com (bez karty płatniczej).
   Nazwa newslettera (username) będzie częścią adresu, np. `gmt400pl`,
   jeśli jest wolna — wybierzesz ją przy zakładaniu konta.
2. W ustawieniach newslettera włącz potwierdzenie zapisu (double opt-in),
   jeśli nie jest włączone domyślnie, i uzupełnij nazwę nadawcy
   (np. „GMT400.pl”) oraz opis.
3. W Vercel (projekt gmt400-app → Settings → Environment Variables)
   dodaj zmienną środowiskową dla Production:

   ```
   NEXT_PUBLIC_BUTTONDOWN_USERNAME=<twoja-nazwa-z-buttondown>
   ```

4. Zrób redeploy produkcji (Vercel → Deployments → Redeploy), żeby
   zmienna weszła do builda.
5. Wejdź na https://www.gmt400.pl/newsletter, zapisz własny adres
   i potwierdź zapis w e-mailu od Buttondown. Dopiero po potwierdzeniu
   adres trafia na listę.

Bez ustawionej zmiennej formularz na stronie niczego nie wysyła ani nie
zapisuje i informuje o tym wprost — tak jest do czasu aktywacji.

Uwagi:

- Limit planu darmowego to 100 subskrybentów; powyżej Buttondown
  przechodzi na plan płatny (od 9 USD/mies. do 1000 subskrybentów,
  stan na 25.12.2026). Nic nie zapłacisz bez własnej decyzji o upgrade.
- Administratorem danych jest właściciel GMT400.pl, Buttondown jest
  podmiotem przetwarzającym. Informacja RODO jest na stronie /newsletter.
- Nie wklejaj klucza API Buttondown do kodu strony — formularz zapisu
  go nie potrzebuje.
