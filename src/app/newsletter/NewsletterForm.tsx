'use client';

import { useState } from 'react';
import { isValidEmail, NEWSLETTER } from '@/lib/monetyzacja';

/**
 * Formularz zapisu przygotowany technicznie. Zapisy nie są aktywne:
 * adres nie jest wysyłany ani zapisywany, dopóki właściciel nie wybierze
 * narzędzia wysyłki. Użytkownik dostaje tę informację wprost.
 */
export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!isValidEmail(email)) {
      setMessage('Podaj poprawny adres e-mail.');
      return;
    }
    if (!consent) {
      setMessage('Zaznacz zgodę na wysyłkę newslettera.');
      return;
    }
    setMessage(
      'Zapisy ruszają wkrótce — Twój adres nie został wysłany ani zapisany. Wróć tu, gdy formularz będzie aktywny.',
    );
  }

  return (
    <form onSubmit={onSubmit} className="premium-card mt-4 p-5" data-testid="newsletter-form" noValidate>
      <label htmlFor="newsletter-email" className="text-sm font-semibold text-white">
        Adres e-mail
      </label>
      <input
        id="newsletter-email"
        type="email"
        autoComplete="email"
        value={email}
        onChange={event => setEmail(event.target.value)}
        placeholder="twoj@email.pl"
        className="mt-2 min-h-11 w-full rounded-xl border border-white/15 bg-neutral-950/60 px-3 py-2 text-white placeholder:text-neutral-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
      />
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
