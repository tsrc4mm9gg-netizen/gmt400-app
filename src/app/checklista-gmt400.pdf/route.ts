import { CHECKLIST_SECTIONS } from '@/lib/monetyzacja';
import { buildChecklistPdfPl } from '@/lib/checklist-pdf';

/**
 * Darmowa checklista PDF generowana z tych samych danych co strona
 * /checklista — jedno źródło prawdy, bez binarnego pliku w repo.
 * Wersja główna (@react-pdf/renderer) ma polskie znaki; gdyby font
 * z CDN był niedostępny, wraca awaryjna wersja ASCII poniżej, więc
 * pobranie nigdy nie kończy się błędem.
 */

function ascii(text: string): string {
  return text
    .replace(/[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/g, (c) =>
      ({ ą: 'a', ć: 'c', ę: 'e', ł: 'l', ń: 'n', ó: 'o', ś: 's', ź: 'z', ż: 'z', Ą: 'A', Ć: 'C', Ę: 'E', Ł: 'L', Ń: 'N', Ó: 'O', Ś: 'S', Ź: 'Z', Ż: 'Z' })[c] ?? c,
    )
    .replace(/[—–]/g, '-')
    .replace(/[„”"]/g, '"')
    .replace(/[^ -~]/g, '');
}

function wrap(text: string, width = 92): string[] {
  const words = ascii(text).split(/\s+/);
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    if ((line + ' ' + word).trim().length > width) {
      lines.push(line.trim());
      line = word;
    } else {
      line += ' ' + word;
    }
  }
  if (line.trim()) lines.push(line.trim());
  return lines;
}

function esc(text: string): string {
  return text.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

/** Awaryjna wersja ASCII (font standardowy PDF, bez polskich znaków). */
export function buildChecklistPdf(): Uint8Array {
  const lines: { text: string; size: number; gap: number }[] = [
    { text: 'GMT400.pl - checklista zakupowa (darmowa)', size: 18, gap: 26 },
    { text: 'Pelna wersja z polskimi znakami: gmt400.pl/checklista', size: 11, gap: 22 },
  ];
  for (const section of CHECKLIST_SECTIONS) {
    lines.push({ text: ascii(section.title), size: 14, gap: 20 });
    for (const l of wrap(section.intro)) lines.push({ text: l, size: 11, gap: 14 });
    lines.push({ text: '', size: 11, gap: 8 });
    section.items.forEach((item, i) => {
      const wrapped = wrap(`${i + 1}. ${item}`);
      wrapped.forEach((l, j) => lines.push({ text: j === 0 ? l : '    ' + l, size: 11, gap: 14 }));
    });
    lines.push({ text: '', size: 11, gap: 12 });
  }

  const pages: string[] = [];
  let y = 800;
  let content = '';
  const flush = () => {
    pages.push(content);
    content = '';
    y = 800;
  };
  for (const line of lines) {
    if (y - line.gap < 50) flush();
    y -= line.gap;
    if (line.text) {
      content += `BT /F1 ${line.size} Tf 50 ${y} Td (${esc(line.text)}) Tj ET\n`;
    }
  }
  flush();

  const objects: string[] = [];
  const pageIds = pages.map((_, i) => 4 + i * 2);
  objects[1] = '<< /Type /Catalog /Pages 2 0 R >>';
  objects[2] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pages.length} >>`;
  objects[3] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>';
  pages.forEach((pageContent, i) => {
    const pageId = pageIds[i];
    objects[pageId] =
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents ${pageId + 1} 0 R >>`;
    objects[pageId + 1] = `<< /Length ${pageContent.length} >>\nstream\n${pageContent}endstream`;
  });

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (let i = 1; i < objects.length; i++) {
    offsets[i] = pdf.length;
    pdf += `${i} 0 obj\n${objects[i]}\nendobj\n`;
  }
  const xref = pdf.length;
  pdf += `xref\n0 ${objects.length}\n0000000000 65535 f \n`;
  for (let i = 1; i < objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return new TextEncoder().encode(pdf);
}

export async function GET() {
  let pdf: Uint8Array;
  try {
    pdf = await buildChecklistPdfPl();
  } catch {
    pdf = buildChecklistPdf();
  }
  return new Response(pdf as BodyInit, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename="checklista-gmt400.pdf"',
    },
  });
}
