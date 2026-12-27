/** FAQ strony głównej — jedno źródło dla widocznej sekcji i JSON-LD FAQPage (treść 1:1). */
export const HOME_FAQ = [
  {
    q: 'Jakie modele i roczniki obejmuje platforma GMT400?',
    a: 'GMT400 to pickupy i SUV-y General Motors z lat 1988–2000: Chevrolet C/K, Tahoe, Suburban i Blazer oraz GMC Sierra, Yukon i Suburban. Silverado w tej generacji to wersja wyposażenia pickupa C/K, a nie osobny model.',
    href: '/modele',
    linkLabel: 'Zobacz modele GMT400',
  },
  {
    q: 'Jak diagnozować Chevroleta Tahoe lub Suburbana GMT400 — OBD1 czy OBD2?',
    a: 'Roczniki 1988–1995 mają OBD-I ze złączem ALDL: kody odczytasz skanerem albo zliczeniem błysków kontrolki SES po zwarciu pinów A i B. Od 1996 roku obowiązuje OBD-II ze standardowym złączem i kodami Pxxxx, które odczyta każdy skaner OBD2.',
    href: '/kody-obd',
    linkLabel: 'Kody błędów OBD',
  },
  {
    q: 'Gdzie znaleźć naklejkę z kodami RPO (SPID) w GMT400 i co można z niej odczytać?',
    a: 'Naklejka SPID jest zwykle na wewnętrznej stronie drzwiczek schowka pasażera, a w części aut na słupku drzwi. Kody RPO określają fabryczne wyposażenie: silnik, skrzynię, przełożenie i blokadę mostu, hamulce, lakier oraz pakiety wyposażenia.',
    href: '/narzedzia/rpo',
    linkLabel: 'Dekoder kodów RPO',
  },
  {
    q: 'Skąd pochodzą momenty dokręcania, pojemności i procedury w tym serwisie?',
    a: 'Wartości serwisowe pochodzą z oryginalnych manuali warsztatowych GM dla danego rocznika oraz biuletynów serwisowych TSB. Przy procedurach krytycznych dla bezpieczeństwa zawsze porównaj wartość z manualem dla swojego rocznika i konfiguracji.',
    href: '/momenty-dokrecania',
    linkLabel: 'Momenty dokręcania GM',
  },
  {
    q: 'Jak szybko sprawdzić konfigurację auta przed zakupem lub zamówieniem części?',
    a: 'Zacznij od dekodera VIN: ustalisz rocznik, silnik, napęd i fabrykę. Potem rozkoduj kody RPO ze schowka, bo to one rozstrzygają o przełożeniu mostu, hamulcach i wyposażeniu, a na końcu dobierz część w katalogu po numerze OE.',
    href: '/vin',
    linkLabel: 'Sprawdź VIN i RPO',
  },
] as const;
