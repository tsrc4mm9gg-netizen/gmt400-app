import { BODY_STYLES } from '../lib/body-styles';
import { GUIDES } from '../lib/guides';
import { DIAG_GUIDES } from '../lib/diagnosis-guides';
import type { MetadataRoute } from 'next'
import { OBD_CODES } from '@/lib/obd-codes'
import { getKnowledgeSlugs } from '@/lib/knowledge-slugs'
import { getListEntries } from '@/lib/notion-entries'
import { ENGINE_CARDS, GEARBOX_CARDS } from '../lib/powertrain-cards'

const BASE = 'https://www.gmt400.pl'
const UPDATED = new Date()

// Sitemap generowana statycznie w buildzie (bez ISR).
export const dynamic = 'force-static'
export const revalidate = false

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE, lastModified: UPDATED, changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE}/baza`, lastModified: UPDATED, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/diagnoza`, lastModified: UPDATED, changeFrequency: 'weekly', priority: 0.9 },
    ...DIAG_GUIDES.map(g => ({ url: `${BASE}/diagnoza/${g.slug}`, lastModified: UPDATED, changeFrequency: 'monthly' as const, priority: 0.7 })),
    { url: `${BASE}/usterki`, lastModified: UPDATED, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/diy`, lastModified: UPDATED, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/diy/kodowanie-pilota`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/odpowietrzanie-hamulcow`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/procedury`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-alternatora`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-amortyzatorow`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-czujnika-abs`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-czujnika-ect`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-czujnika-map`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-czujnika-o2`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-czujnika-vss`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-filtra-atf`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-filtra-powietrza`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-klockow-hamulcowych`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-koncowek-drazkow`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-oleju-silnikowego`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-paska-klinowego`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-pompy-paliwa`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-pompy-wody`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-przekaznika-pompy`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-rozrusznika`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-silnika-dmuchawy`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-swiec-zaplonowych`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-termostatu`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-uszczelki-kolektora`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-wlacznika-stop`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/diy/wymiana-zaworu-egr`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/poradniki`, lastModified: UPDATED, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${BASE}/poradniki/skrzynia-4l60e`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/poradniki/chlodzenie`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/poradniki/uszczelki-kolektora`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/poradniki/zaplon`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/poradniki/paliwo-csfi`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/poradniki/egr`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/poradniki/rozruch-ladowanie`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/poradniki/hamulce-abs`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/poradniki/naped-4x4`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/poradniki/tylny-most`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/poradniki/konwersja-mpfi`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/poradniki/wnetrze`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/poradniki/zamiennosc`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/poradniki/gdzie-kupic`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/poradniki/hvac`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/poradniki/drzwi`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/poradniki/swiatla-4hi`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/poradniki/kierownica-zawieszenie`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/poradniki/pcm-0411`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/poradniki/wycieraczki`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/poradniki/przewody-chlodnicy-oleju`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/poradniki/drac-vssb`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/poradniki/korozja-progow`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/poradniki/felgi-opony`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/poradniki/tuning`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/poradniki/ls-swap`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/poradniki/tips-tricks`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/kody-obd`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/kody-obd/obd1`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/modele`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/schematy`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/vin`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/moj-samochod`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/przeglady`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/pojemnosci`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/momenty-dokrecania`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/poradnik-kupujacego`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    ...BODY_STYLES.map(body => ({ url: `${BASE}/modele/${body.id}`, lastModified: UPDATED, changeFrequency: 'monthly' as const, priority: 0.7 })),
    { url: `${BASE}/dla-wlasciciela`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/porady-wlasciciela`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.8 },
    ...GUIDES.map(guide => ({ url: `${BASE}/dla-wlasciciela/${guide.slug}`, lastModified: UPDATED, changeFrequency: 'monthly' as const, priority: 0.8 })),
    { url: `${BASE}/polityka-prywatnosci`, lastModified: UPDATED, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE}/narzedzia`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/narzedzia/rpo`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/narzedzia/diagnostyka`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/narzedzia/czesci`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/narzedzia/historia-vin`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/narzedzia/kalkulatory`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/narzedzia/czy-ta-czesc-pasuje`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/narzedzia/dane-pojazdu`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/eksploatacja`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/historia`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/holowanie`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/porownanie`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/polecane`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/skrzynie`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/silniki`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.8 },
    ...ENGINE_CARDS.map(card => ({ url: `${BASE}/silniki/${card.slug}`, lastModified: UPDATED, changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...GEARBOX_CARDS.map(card => ({ url: `${BASE}/skrzynie/${card.slug}`, lastModified: UPDATED, changeFrequency: 'monthly' as const, priority: 0.7 })),
    { url: `${BASE}/swiece`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/swiat-gmt400`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/kontakt`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.3 },
  ]

  const obdRoutes: MetadataRoute.Sitemap = OBD_CODES.map(code => ({
    url: `${BASE}/kody-obd/${code.code.toLowerCase()}`,
    lastModified: UPDATED,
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
    lastModified: editedById.get(normalizeId(id)) ?? UPDATED,
    changeFrequency: 'monthly' as const,
    priority: 0.5,
  }))

  return [...staticRoutes, ...obdRoutes, ...knowledgeRoutes]
}
