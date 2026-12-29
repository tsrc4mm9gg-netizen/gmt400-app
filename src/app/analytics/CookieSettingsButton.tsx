'use client';

import { useState } from 'react';
import { GA_SETTINGS_OPEN_EVENT } from '@/lib/ga-consent.mjs';

interface CookieSettingsButtonProps {
  available?: boolean;
  className?: string;
}

export default function CookieSettingsButton({
  available = true,
  className = '',
}: CookieSettingsButtonProps) {
  const [disabledNotice, setDisabledNotice] = useState(false);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (!available) {
      setDisabledNotice(prev => !prev);
      return;
    }
    try {
      window.dispatchEvent(
        new CustomEvent(GA_SETTINGS_OPEN_EVENT, {
          detail: { opener: event.currentTarget },
        }),
      );
    } catch {
      /* brak window */
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        data-testid="cookie-settings-button"
        className={
          className ||
          'inline-flex min-h-11 min-w-11 items-center rounded text-silver-400 underline-offset-4 transition-colors hover:text-silver-300 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-silver-500'
        }
      >
        Ustawienia cookies
      </button>
      {!available && disabledNotice ? (
        <span className="ml-2 text-xs text-neutral-400" role="status">
          Pomiar statystyczny (Google Analytics i Microsoft Clarity) jest wyłączony w tej konfiguracji serwisu.
        </span>
      ) : null}
    </>
  );
}
