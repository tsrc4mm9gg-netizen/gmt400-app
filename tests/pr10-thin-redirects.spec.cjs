const { test, expect } = require('@playwright/test');
const BASE = process.env.UX_BASE || 'http://127.0.0.1:3100';

// Etap 10: 4 cienkie wpisy /baza/* dublujące pełniejsze strony
// przekierowane trwale (308) na docelowe adresy, bez łańcuchów.
const REDIRECTS = [
  ['/baza/wymiana-filtrow-powietrza-szczegoly', '/diy/wymiana-filtra-powietrza'],
  ['/baza/wymiana-filtrow-powietrza-gmt400-tipy', '/diy/wymiana-filtra-powietrza'],
  ['/baza/wymiana-filtrow-kabinowych-tipy', '/baza/wymiana-filtrow-kabinowych-powietrza'],
  ['/baza/plyny-rekomendacje-gmt400', '/pojemnosci'],
];

test('PR10: cienkie wpisy bazy zwracają 308 na pełniejsze strony', async ({ request }) => {
  for (const [source, destination] of REDIRECTS) {
    const response = await request.get(BASE + source, { maxRedirects: 0 });
    expect(response.status(), source).toBe(308);
    expect(response.headers()['location'], source).toContain(destination);
  }
});

test('PR10: stare adresy nie występują w sitemap', async ({ request }) => {
  const sitemap = await (await request.get(BASE + '/sitemap.xml')).text();
  for (const [source] of REDIRECTS) {
    expect(sitemap).not.toContain(source);
  }
});
