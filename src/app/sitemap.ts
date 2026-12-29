import { BODY_STYLES } from '../lib/body-styles';
import { GUIDES } from '../lib/guides';
import { DIAG_GUIDES } from '../lib/diagnosis-guides';
import type { MetadataRoute } from 'next'
import { OBD_CODES } from '@/lib/obd-codes'
import { getKnowledgeSlugs } from '@/lib/knowledge-slugs'
import { getListEntries } from '@/lib/notion-entries'
import { ENGINE_CARDS, GEARBOX_CARDS } from '../lib/powertrain-cards'
import { DECISION_GUIDES, guideHref } from '../lib/guide-index'
import { stories } from '../lib/gmt400-stories'
import { getNewsletterSignupAction } from '../lib/monetyzacja'

const BASE = 'https://www.gmt400.pl'
// Bez lastModified tam, gdzie nie znamy prawdziwej daty edycji:
// data buildu udająca świeżość każdej strony jest ignorowana przez Google.

// Sitemap generowana statycznie w buildzie (bez ISR).
export const dynamic = 'force-static'
export const revalidate = false

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE, changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE}/baza`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/diagnoza`, changeFrequency: 'weekly', priority: 0.9 },
    ...DIAG_GUIDES.map(g => ({ url: `${BASE}/diagnoza/${g.slug}`, changeFrequency: 'monthly' as const, priority: 0.7 })),
    { url: `${BASE}/usterki`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/diy`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/diy/kodowanie-pilota`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/odpowietrzanie-hamulcow`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/procedury`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-alternatora`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-amortyzatorow`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-czujnika-abs`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-czujnika-ect`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-czujnika-map`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-czujnika-o2`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-czujnika-vss`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-filtra-atf`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-filtra-powietrza`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-klockow-hamulcowych`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-koncowek-drazkow`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-oleju-silnikowego`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-paska-klinowego`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-pompy-paliwa`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-pompy-wody`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-przekaznika-pompy`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-rozrusznika`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-silnika-dmuchawy`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-swiec-zaplonowych`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-termostatu`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-uszczelki-kolektora`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-wlacznika-stop`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-zaworu-egr`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/poradniki`, changeFrequency: 'weekly', priority: 0.9 },
    ...DECISION_GUIDES.map(guide => ({ url: `${BASE}${guideHref(guide)}`, changeFrequency: 'monthly' as const, priority: 0.8 })),
    { url: `${BASE}/kody-obd`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/kody-obd/obd1`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/kody-obd/mode-06`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/modele`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/schematy`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/vin`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/przeglady`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/pojemnosci`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/momenty-dokrecania`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/poradnik-kupujacego`, changeFrequency: 'monthly', priority: 0.7 },
    ...BODY_STYLES.map(body => ({ url: `${BASE}/modele/${body.id}`, changeFrequency: 'monthly' as const, priority: 0.7 })),
    { url: `${BASE}/dla-wlasciciela`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/porady-wlasciciela`, changeFrequency: 'monthly', priority: 0.8 },
    ...GUIDES.map(guide => ({ url: `${BASE}/dla-wlasciciela/${guide.slug}`, changeFrequency: 'monthly' as const, priority: 0.8 })),
    { url: `${BASE}/polityka-prywatnosci`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE}/narzedzia`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/narzedzia/rpo`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/narzedzia/diagnostyka`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/narzedzia/czesci`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/narzedzia/historia-vin`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/narzedzia/kalkulatory`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/narzedzia/przelozenia-rpm`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/narzedzia/czy-ta-czesc-pasuje`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/narzedzia/dane-pojazdu`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/katalog-czesci`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/historia`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/holowanie`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/porownanie`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/skrzynie`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/silniki`, changeFrequency: 'monthly', priority: 0.8 },
    ...ENGINE_CARDS.map(card => ({ url: `${BASE}/silniki/${card.slug}`, changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...GEARBOX_CARDS.map(card => ({ url: `${BASE}/skrzynie/${card.slug}`, changeFrequency: 'monthly' as const, priority: 0.7 })),
    { url: `${BASE}/swiece`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/swiat-gmt400`, changeFrequency: 'monthly', priority: 0.6 },
    ...stories.map(story => ({ url: `${BASE}/swiat-gmt400/${story.slug}`, changeFrequency: 'monthly' as const, priority: 0.5 })),
    { url: `${BASE}/kontakt`, changeFrequency: 'monthly', priority: 0.3 },
    { url: `${BASE}/o-projekcie`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/checklista`, changeFrequency: 'monthly', priority: 0.6 },
    // /newsletter tylko gdy zapisy aktywne — inaczej strona ma noindex i nie zgłaszamy jej w sitemap.
    ...(getNewsletterSignupAction(process.env.NEXT_PUBLIC_BUTTONDOWN_USERNAME) !== null ? [{ url: `${BASE}/newsletter`, changeFrequency: 'monthly' as const, priority: 0.5 }] : []),
  ]

  const obdRoutes: MetadataRoute.Sitemap = OBD_CODES.map(code => ({
    url: `${BASE}/kody-obd/${code.code.toLowerCase()}`,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  // Kanoniczne, trwałe adresy wpisów.
  const knowledgeSlugs = await getKnowledgeSlugs()
  const entries = await getListEntries()
  const normalizeId = (id: string) => id.replace(/-/g, '').toLowerCase()
  // getListEntries zwraca kompletną listę bez zastąpionych wpisów albo null.
  // Przy awarii Notion zachowujemy rejestr zamiast usuwać wszystkie adresy.
  const activeIds = entries === null ? null : new Set(entries.map(entry => normalizeId(entry.id)))
  const activeSlugs = activeIds === null ? knowledgeSlugs : knowledgeSlugs.filter(({ id }) => activeIds.has(normalizeId(id)))
  const editedById = new Map<string, string>()
  for (const entry of entries ?? []) {
    if (entry.lastEditedTime) editedById.set(normalizeId(entry.id), entry.lastEditedTime)
  }
  const knowledgeRoutes: MetadataRoute.Sitemap = activeSlugs.map(({ id, slug }) => ({
    url: `${BASE}/baza/${encodeURIComponent(slug)}`,
     ...(editedById.has(normalizeId(id)) ? { lastModified: editedById.get(normalizeId(id)) } : {}),
    changeFrequency: 'monthly' as const,
    priority: 0.5,
  }))

  const all = [...staticRoutes, ...obdRoutes, ...knowledgeRoutes]
  return [...new Map(all.map(route => [route.url, route])).values()]
}
