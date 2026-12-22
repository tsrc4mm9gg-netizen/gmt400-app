// Wspólny helper drzewek decyzyjnych przewodników (GuideTree).
//
// Dlaczego: na wolnym runnerze CI klik w odpowiedź potrafił nie przesunąć
// węzła przez 30 s (run 50924254710, 6 testów webkit-mobile). Trace pokazał,
// że klik z timeoutem 2000 ms ginął na etapie akcyjności (element jeszcze
// niestabilny / strona w ruchu po hydratacji i focusie nagłówka), a stary
// helper połykał ten błąd przez .catch(() => {}), więc raport nie pokazywał
// przyczyny, tylko brak zmiany tytułu.
//
// Zasady tego helpera:
// - czekamy na hydratację przycisku (obsługa zdarzeń Reacta podpięta),
// - przewijamy przycisk do widoku przed klikiem (sticky nagłówek),
// - klik ma długi timeout akcyjności (15 s), nie 2 s,
// - błędów kliku NIE połykamy: zbieramy ostatni i rzucamy go w raporcie,
// - po kliku czekamy, aż tytuł węzła faktycznie się zmieni (albo osiągnie
//   oczekiwany fragment), zanim test pójdzie dalej.
const { expect } = require('@playwright/test');
const { hydrated } = require('./hydration.cjs');

async function clickGuideButton(page, testId, expectedTitle) {
  const titleLocator = page.getByTestId('guide-node-title');
  const before = (await titleLocator.textContent().catch(() => '')) || '';
  if (expectedTitle && before.includes(expectedTitle)) return;

  const deadline = Date.now() + 45000;
  let lastError = null;
  for (let attempt = 1; attempt <= 3 && Date.now() < deadline; attempt += 1) {
    const btn = page.getByTestId(testId).first();
    try {
      await btn.waitFor({ state: 'visible', timeout: 15000 });
      await hydrated(btn, 15000);
      await btn.scrollIntoViewIfNeeded({ timeout: 10000 });
      await btn.click({ timeout: 15000 });
    } catch (error) {
      lastError = error;
      // Klik mógł mimo błędu akcyjności dojść do skutku z opóźnieniem —
      // najpierw sprawdź tytuł, dopiero potem ponawiaj.
      const now = (await titleLocator.textContent().catch(() => '')) || '';
      if (expectedTitle ? now.includes(expectedTitle) : now !== before) return;
      continue;
    }
    try {
      if (expectedTitle) {
        await expect(titleLocator).toContainText(expectedTitle, { timeout: 10000 });
      } else {
        await expect
          .poll(async () => (await titleLocator.textContent().catch(() => '')) || '', {
            timeout: 10000,
            message: `Tytuł węzła nie zmienił się po kliknięciu ${testId}`,
          })
          .not.toBe(before);
      }
      return;
    } catch (error) {
      lastError = error;
    }
  }
  throw new Error(
    `Klik w ${testId} nie przesunął drzewka` +
      (expectedTitle ? ` do węzła „${expectedTitle}”` : '') +
      `. Ostatni błąd: ${lastError ? lastError.message : 'brak'}`,
  );
}

// answer(page, 'A1', 'Miękki pedał') — tytuł opcjonalny; bez niego helper
// czeka na dowolną zmianę tytułu węzła.
const answer = (page, id, title) => clickGuideButton(page, `guide-answer-${id}`, title);
const back = (page, title) => clickGuideButton(page, 'guide-back', title);

module.exports = { answer, back };
