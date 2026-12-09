// Wspólny klient Notion API: ponawia żądania przy 429 (limit zapytań), 5xx i przekroczeniu czasu.
// Notion ogranicza ruch do ~3 zapytań/s na integrację, więc pojedyncze 429 podczas buildu jest normalne.
// Treści z Notion są czytane wyłącznie podczas buildu (strony statyczne). Brak rewalidacji w runtime = brak ISR Writes.
export const NOTION_VERSION = '2022-06-28';

const RETRY_STATUS = new Set([429, 500, 502, 503, 504]);
const sleep = (ms: number): Promise<void> => new Promise<void>(resolve => setTimeout(resolve, ms));

export class NotionUnavailableError extends Error {
  constructor(message = 'Baza wiedzy jest chwilowo niedostępna.') {
    super(message);
    this.name = 'NotionUnavailableError';
  }
}

type NotionInit = Omit<RequestInit, 'headers' | 'signal'> & {
  token: string;
  /** @deprecated Ignorowane: odpowiedzi Notion są cache'owane na stałe w buildzie (revalidate: false). Zachowane dla zgodności wywołań. */
  revalidate?: number | false;
  attempts?: number;
  timeoutMs?: number;
  sleep?: (ms: number) => Promise<void>;
};

/** Retry-After: sekundy albo data HTTP; bez skracania zalecenia serwera. */
export function retryDelay(attempt: number, retryAfter: string | null, now = Date.now()): number {
  const value = retryAfter?.trim() ?? '';
  let delay: number | null = null;
  if (/^\d+$/.test(value)) delay = Number(value) * 1000;
  else if (/^[A-Za-z]{3},/.test(value)) {
    const date = Date.parse(value);
    if (Number.isFinite(date)) delay = Math.max(0, date - now);
  }
  if (delay !== null) {
    if (!Number.isFinite(delay) || delay > 2_147_483_647) {
      throw new NotionUnavailableError('Retry-After przekracza bezpieczny zakres timera; nie ponawiamy przed zalecanym terminem.');
    }
    return delay;
  }
  return Math.min(400 * 2 ** attempt, 3000) + Math.floor(Math.random() * 200);
}

/** fetch do api.notion.com z ponawianiem. Zwraca ostatnią odpowiedź dla statusów bez ponawiania (np. 404 — o nim decyduje wywołujący). Gdy status do ponawiania (429/5xx) utrzymuje się po wszystkich próbach, rzuca NotionUnavailableError. */
export async function notionFetch(
  url: string,
  {
    token,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    revalidate: _deprecatedRevalidate,
    attempts = 5,
    timeoutMs = 15000,
    sleep: sleepFn = sleep,
    ...init
  }: NotionInit,
): Promise<Response> {
  let lastError: unknown;
  for (let attempt = 0; attempt < attempts; attempt++) {
    try {
      const response = await fetch(url, {
        ...init,
        headers: {
          Authorization: `Bearer ${token}`,
          'Notion-Version': NOTION_VERSION,
          ...(init.body ? { 'Content-Type': 'application/json' } : {}),
        },
        // Stały cache z buildu; żadna odpowiedź Notion nie planuje rewalidacji (ISR) w runtime.
        next: { revalidate: false },
        signal: AbortSignal.timeout(timeoutMs),
      });
      if (!RETRY_STATUS.has(response.status)) return response;
      if (attempt === attempts - 1) {
        // Wszystkie próby wyczerpane, a usługa dalej odpowiada 429/5xx:
        // nie zwracamy takiej odpowiedzi jak zwykłej — baza jest niedostępna.
        // Wywołujący i tak traktują odpowiedź bez ok jako niedostępność.
        throw new NotionUnavailableError(`Baza wiedzy jest chwilowo niedostępna (Notion HTTP ${response.status}).`);
      }
      const delay = retryDelay(attempt, response.headers.get('retry-after'));
      await response.body?.cancel();
      await sleepFn(delay);
    } catch (error) {
      if (error instanceof NotionUnavailableError) throw error;
      lastError = error;
      if (attempt === attempts - 1) {
        console.error(`[notion-fetch] Nie udało się pobrać ${url} po ${attempts} próbach.`, error);
        break;
      }
      await sleepFn(retryDelay(attempt, null));
    }
  }
  throw new NotionUnavailableError(
    lastError instanceof Error
      ? `Baza wiedzy jest chwilowo niedostępna (${lastError.name}).`
      : undefined,
  );
}
