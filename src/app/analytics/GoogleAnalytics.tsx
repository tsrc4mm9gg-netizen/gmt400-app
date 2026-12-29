'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import {
  GA_CONSENT_STORAGE_KEY,
  GA_SETTINGS_OPEN_EVENT,
  activateGoogleAnalytics,
  activateMicrosoftClarity,
  getClarityProjectId,
  getGaCookieNames,
  getGaMeasurementId,
  parseStoredConsent,
  redactUrl,
  revokeGoogleAnalytics,
  revokeMicrosoftClarity,
  serializeConsent,
  writeStoredConsent,
} from '@/lib/ga-consent.mjs';

const BANNER_CLASSES =
  'fixed z-[94] left-3 right-3 bottom-[calc(var(--tabbar-h,0px)+var(--fab-stack-offset,0px)+env(safe-area-inset-bottom,0px)+76px)] max-h-[calc(100dvh-140px)] overflow-y-auto rounded-xl border border-white/15 bg-neutral-950 px-2.5 py-1.5 text-[11px] leading-snug text-neutral-200 shadow-lg shadow-black/50 md:left-1/2 md:right-auto md:-translate-x-1/2 md:bottom-3 md:w-[min(760px,calc(100vw-220px))] md:px-4 md:py-2';

const SETTINGS_CLASSES =
  'fixed z-[94] left-3 right-3 bottom-[calc(var(--tabbar-h,0px)+var(--fab-stack-offset,0px)+env(safe-area-inset-bottom,0px)+76px)] max-h-[calc(100dvh-140px)] overflow-y-auto rounded-xl border border-white/20 bg-neutral-950 p-3.5 text-xs text-neutral-200 shadow-lg shadow-black/60 outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-silver-400 md:left-1/2 md:right-auto md:-translate-x-1/2 md:bottom-3 md:w-[min(520px,calc(100vw-220px))] md:p-4';

const ACTION_BTN_CLASS =
  'inline-flex min-h-11 items-center justify-center rounded-lg border border-white/25 bg-neutral-900 px-3 py-1.5 text-xs font-semibold text-neutral-100 whitespace-nowrap transition hover:border-white/45 hover:bg-neutral-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver-300';

interface GoogleAnalyticsProps {
  enabled: boolean;
  measurementId?: string;
  clarityProjectId?: string;
}

const GA_CONSENT_CHANGE_EVENT = 'gmt400:ga-consent-change';
let memoryConsentRaw: string | null = null;
let memoryConsentActive = false;

function readConsentRaw(): string | null {
  if (memoryConsentActive) return memoryConsentRaw;
  try {
    return window.localStorage.getItem(GA_CONSENT_STORAGE_KEY);
  } catch {
    return null;
  }
}

function subscribeConsent(callback: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.key === GA_CONSENT_STORAGE_KEY || event.key === null) {
      callback();
    }
  };
  window.addEventListener('storage', onStorage);
  window.addEventListener(GA_CONSENT_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(GA_CONSENT_CHANGE_EVENT, callback);
  };
}

function notifyConsentChange() {
  try {
    window.dispatchEvent(new Event(GA_CONSENT_CHANGE_EVENT));
  } catch {
    /* brak window */
  }
}

const noopSubscribe = () => () => {};

export default function GoogleAnalytics({ enabled, measurementId, clarityProjectId }: GoogleAnalyticsProps) {
  const resolvedId = getGaMeasurementId(measurementId);
  const resolvedClarityId = getClarityProjectId(clarityProjectId);
  const cookieNames = useMemo(() => getGaCookieNames(resolvedId), [resolvedId]);
  const [, streamCookieName] = cookieNames;
  const hydrated = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const rawConsent = useSyncExternalStore(subscribeConsent, readConsentRaw, () => null);
  const consent = useMemo(
    () => (hydrated ? parseStoredConsent(rawConsent) : null),
    [hydrated, rawConsent],
  );

  const [settingsOpen, setSettingsOpen] = useState(false);
  const settingsPanelRef = useRef<HTMLElement | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!enabled || !hydrated) return;
    if (consent?.choice === 'granted') {
      activateGoogleAnalytics({ measurementId: resolvedId, redact: redactUrl });
      activateMicrosoftClarity({ projectId: resolvedClarityId });
    }
  }, [enabled, hydrated, consent?.choice, resolvedId, resolvedClarityId]);

  useEffect(() => {
    if (!enabled) return;
    const handleOpenSettings = (event: Event) => {
      const custom = event as CustomEvent<{ opener?: HTMLElement | null }>;
      openerRef.current =
        custom.detail?.opener ??
        (document.activeElement instanceof HTMLElement ? document.activeElement : null);
      setSettingsOpen(true);
    };
    window.addEventListener(GA_SETTINGS_OPEN_EVENT, handleOpenSettings);
    return () => window.removeEventListener(GA_SETTINGS_OPEN_EVENT, handleOpenSettings);
  }, [enabled]);

  useEffect(() => {
    if (settingsOpen) {
      settingsPanelRef.current?.focus();
    }
  }, [settingsOpen]);

  if (!enabled || !hydrated) {
    return null;
  }

  const persistChoice = (choice: 'granted' | 'rejected') => {
    const now = Date.now();
    const persisted = writeStoredConsent(
      typeof window !== 'undefined' ? window.localStorage : null,
      choice,
      now,
    );
    if (persisted) {
      memoryConsentActive = false;
      memoryConsentRaw = null;
    } else {
      memoryConsentActive = true;
      memoryConsentRaw = serializeConsent(choice, now);
    }
    notifyConsentChange();
  };

  const closeSettings = () => {
    setSettingsOpen(false);
    const opener = openerRef.current;
    openerRef.current = null;
    if (opener && typeof opener.focus === 'function') {
      opener.focus();
    }
  };

  const handleAccept = () => {
    persistChoice('granted');
    activateGoogleAnalytics({ measurementId: resolvedId, redact: redactUrl });
    activateMicrosoftClarity({ projectId: resolvedClarityId });
    if (settingsOpen) {
      closeSettings();
    }
  };

  const handleReject = () => {
    persistChoice('rejected');
  };

  const handleRevoke = () => {
    const now = Date.now();
    memoryConsentActive = false;
    memoryConsentRaw = null;
    revokeMicrosoftClarity();
    revokeGoogleAnalytics({
      measurementId: resolvedId,
      now,
    });
    notifyConsentChange();
    setSettingsOpen(false);
  };

  const showBanner = consent === null && !settingsOpen;

  if (settingsOpen) {
    const statusLabel =
      consent?.choice === 'granted'
        ? 'Aktualny stan: wyrażono zgodę na pomiar Google Analytics i Microsoft Clarity.'
        : consent?.choice === 'rejected'
          ? 'Aktualny stan: pomiar Google Analytics i Microsoft Clarity wyłączony (zgoda odrzucona lub wycofana).'
          : 'Aktualny stan: brak zapisanej decyzji (pomiar wyłączony).';

    return (
      <section
        ref={settingsPanelRef}
        tabIndex={-1}
        role="dialog"
        aria-labelledby="ga-settings-title"
        aria-describedby="ga-settings-desc"
        data-testid="ga-settings-panel"
        onKeyDown={event => {
          if (event.key === 'Escape') {
            event.stopPropagation();
            closeSettings();
          }
        }}
        className={SETTINGS_CLASSES}
      >
        <div className="flex items-center justify-between gap-2">
          <h2 id="ga-settings-title" className="m-0 text-sm font-semibold text-white">
            Ustawienia cookies (Google Analytics i Microsoft Clarity)
          </h2>
          <button
            type="button"
            onClick={closeSettings}
            aria-label="Zamknij ustawienia cookies"
            data-testid="ga-settings-close"
            className="-mr-1 inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full text-base text-neutral-300 hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-silver-400"
          >
            ×
          </button>
        </div>
        <p id="ga-settings-desc" className="mt-1.5 mb-2.5 text-xs leading-relaxed text-neutral-300">
          {statusLabel} Pomiar używa cookies <code>_ga</code> oraz <code>{streamCookieName}</code>{' '}
          ważnych do 2 lat, a Microsoft Clarity cookies <code>_clck</code> (ok. 1 rok) i{' '}
          <code>_clsk</code> (ok. 1 doba) do heatmap i nagrań sesji.{' '}
          <Link
            href="/polityka-prywatnosci"
            onClick={() => setSettingsOpen(false)}
            className="font-medium text-silver-200 underline underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-silver-400"
          >
            Polityka prywatności
          </Link>
          .
        </p>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleRevoke}
            data-testid="ga-settings-revoke"
            className={ACTION_BTN_CLASS}
          >
            Wycofuję zgodę
          </button>
          <button
            type="button"
            onClick={handleAccept}
            data-testid="ga-settings-accept"
            className={ACTION_BTN_CLASS}
          >
            Akceptuję pomiar
          </button>
        </div>
      </section>
    );
  }

  if (!showBanner) {
    return null;
  }

  return (
    <section
      role="dialog"
      aria-labelledby="ga-consent-banner-title"
      aria-describedby="ga-consent-banner-desc"
      data-testid="ga-consent-banner"
      className={`${BANNER_CLASSES} flex flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-4`}
    >
      <div className="min-w-0">
        <h2 id="ga-consent-banner-title" className="sr-only">
          Statystyka odwiedzin (Google Analytics i Microsoft Clarity)
        </h2>
        <p id="ga-consent-banner-desc" className="m-0 leading-snug text-neutral-300">
          Statystyka odwiedzin (Google Analytics i Microsoft Clarity — heatmapy i nagrania sesji) włącza się dopiero po Twojej zgodzie. Szczegóły:{' '}
          <Link
            href="/polityka-prywatnosci"
            className="font-medium text-silver-200 underline underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-silver-400"
          >
            Polityka prywatności
          </Link>
          .
        </p>
      </div>
      <div className="grid shrink-0 grid-cols-2 gap-1.5 md:gap-2">
        <button
          type="button"
          onClick={handleReject}
          data-testid="ga-consent-reject"
          className={ACTION_BTN_CLASS}
        >
          Odrzucam
        </button>
        <button
          type="button"
          onClick={handleAccept}
          data-testid="ga-consent-accept"
          className={ACTION_BTN_CLASS}
        >
          Akceptuję
        </button>
      </div>
    </section>
  );
}
