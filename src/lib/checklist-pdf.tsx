import { Document, Font, Page, StyleSheet, Text, View, renderToBuffer } from '@react-pdf/renderer';
import { CHECKLIST_SECTIONS } from './monetyzacja';

/**
 * Checklista PDF z polskimi znakami (@react-pdf/renderer, MIT).
 * Font Inter (latin-ext) pobierany z CDN przy generowaniu — binarny plik
 * fontu nie przechodzi przez push konektorem GitHub (tylko UTF-8).
 * Gdy CDN jest niedostępny, trasa /checklista-gmt400.pdf wraca do
 * awaryjnej wersji ASCII, więc pobranie nigdy nie kończy się błędem 500.
 */

const FONT_BASE = 'https://cdn.jsdelivr.net/fontsource/fonts/inter@latest';

let fontRegistered = false;
function registerFont() {
  if (fontRegistered) return;
  Font.register({
    family: 'Inter',
    fonts: [
      { src: `${FONT_BASE}/latin-ext-400-normal.woff`, fontWeight: 400 },
      { src: `${FONT_BASE}/latin-ext-700-normal.woff`, fontWeight: 700 },
    ],
  });
  // Bez dzielenia wyrazów na sylaby — polskie słowa mają zostać w całości.
  Font.registerHyphenationCallback((word) => [word]);
  fontRegistered = true;
}

const styles = StyleSheet.create({
  page: { padding: 48, fontFamily: 'Inter', color: '#14273f', fontSize: 11, lineHeight: 1.45 },
  brand: { fontSize: 10, letterSpacing: 2, color: '#b97a12', fontWeight: 700, marginBottom: 6 },
  title: { fontSize: 22, fontWeight: 700, color: '#081426', marginBottom: 8 },
  subtitle: { fontSize: 11, color: '#44597a', marginBottom: 20 },
  sectionTitle: { fontSize: 15, fontWeight: 700, color: '#081426', marginTop: 18, marginBottom: 6 },
  intro: { color: '#44597a', marginBottom: 10 },
  item: { flexDirection: 'row', marginBottom: 7 },
  checkbox: {
    width: 12,
    height: 12,
    borderWidth: 1,
    borderColor: '#b97a12',
    borderRadius: 2,
    marginRight: 9,
    marginTop: 2,
  },
  itemText: { flex: 1 },
  footer: { marginTop: 24, fontSize: 10, color: '#44597a' },
});

function ChecklistDocument() {
  return (
    <Document title="GMT400.pl — checklista zakupowa" author="GMT400.pl">
      <Page size="A4" style={styles.page}>
        <Text style={styles.brand}>GMT400.PL</Text>
        <Text style={styles.title}>Checklista zakupowa GMT400</Text>
        <Text style={styles.subtitle}>
          Darmowa wersja do wydruku: oględziny przed zakupem i pierwsze 30 dni. Pełna, interaktywna
          lista jest na gmt400.pl/checklista.
        </Text>
        {CHECKLIST_SECTIONS.map((section) => (
          <View key={section.id}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <Text style={styles.intro}>{section.intro}</Text>
            {section.items.map((item) => (
              <View key={item} style={styles.item} wrap={false}>
                <View style={styles.checkbox} />
                <Text style={styles.itemText}>{item}</Text>
              </View>
            ))}
          </View>
        ))}
        <Text style={styles.footer}>
          Więcej: gmt400.pl/poradniki — 47 przewodników decyzyjnych, kody OBD i dekoder VIN/RPO.
        </Text>
      </Page>
    </Document>
  );
}

export async function buildChecklistPdfPl(): Promise<Uint8Array> {
  registerFont();
  const buffer = await renderToBuffer(<ChecklistDocument />);
  return new Uint8Array(buffer);
}
