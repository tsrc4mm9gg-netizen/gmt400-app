'use client';

import { useState } from 'react';
import { getNewsletterSignupAction, isValidEmail, NEWSLETTER } from '@/lib/monetyzacja';

/**
 * Formularz zapisu do newslettera (Buttondown).
 *
 * Aktywny dopiero, gdy właściciel założy darmowe konto Buttondown i ustawi
 * NEXT_PUBLIC_BUTTONDOWN_USERNAME na nazwę swojego newslettera. Wtedy zapis
 * idzie zwykłym POST-em formularza do Buttondown (bez klucza API w przeglądarce),
 * a Buttondown wysyła e-mail potwierdzający (double opt-in).
 * Bez tej zmiennej formularz niczego nie wysyła ani nie zapisuje
 * i mówi to wprost użytkownikowi.
 */
const SIGNUP_ACTION = getNewsletterSignupAction(
  process.env.NEXT_PUBLIC_BUTTONDOWN_USERNAME,
);

export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  function onSubmit(event: React.FormEvent) {
    if (!isValidEmail(email)) {
      event.preventDefault();
      setMessage('Podaj poprawny adres e-mail.');
      return;
    }
    if (!consent) {
      event.preventDefault();
      setMessage('Zaznacz zgodę na wysyłkę newslettera.');
      return;
    }
    if (!SIGNUP_ACTION) {
      event.preventDefault();
      setMessage(
        'Zapisy ruszają wkrótce — Twój adres nie został wysłany ani zapisany. Wróć tu, gdy formularz będzie aktywny.',
      );
      return;
    }
    // Aktywny zapis: nie blokujemy formularza — POST idzie do Buttondown,
    // który pokaże potwierdzenie i wyśle e-mail double opt-in.
    setMessage('Wysyłam zapis… sprawdź skrzynkę i potwierdź zapis w e-mailu od Buttondown.');
  }

  return (
    <form
      onSubmit={onSubmit}
      action={SIGNUP_ACTION ?? undefined}
      method="post"
      className="premium-card mt-4 p-5"
      data-testid="newsletter-form"
      data-signup-active={SIGNUP_ACTION ? 'true' : 'false'}
      noValidate
    >
      <label htmlFor="newsletter-email" className="text-sm font-semibold text-white">
        Adres e-mail
      </label>
      <input
        id="newsletter-email"
        name="email"
        type="email"
        autoComplete="email"
        value={email}
        onChange={event => setEmail(event.target.value)}
        placeholder="twoj@email.pl"
        className="mt-2 min-h-11 w-full rounded-xl border border-white/15 bg-neutral-950/60 px-3 py-2 text-white placeholder:text-neutral-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
      />
      {SIGNUP_ACTION ? <input type="hidden" name="embed" value="1" /> : null}
      <label className="mt-4 flex min-h-11 items-start gap-3 text-sm leading-6 text-neutral-300">
        <input
          type="checkbox"
          checked={consent}
          onChange={event => setConsent(event.target.checked)}
          className="mt-1 h-5 w-5 shrink-0 accent-amber-500"
        />
        <span>Zgadzam się na otrzymywanie newslettera GMT400.pl (raz w miesiącu). Zgodę mogę wycofać w każdej chwili.</span>
      </label>
      <button
        type="submit"
        className="mt-4 inline-flex min-h-11 items-center rounded-full border border-amber-500/60 bg-amber-600 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
      >
        Zapisz mnie
      </button>
      {message ? (
        <p role="status" className="mt-3 text-sm leading-6 text-amber-200">
          {message}
        </p>
      ) : null}
      <p className="mt-4 text-xs leading-5 text-neutral-400">{NEWSLETTER.rodo}</p>
    </form>
  );
}
