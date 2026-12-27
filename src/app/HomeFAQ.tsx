import Link from 'next/link';
import { Card } from '../components/ui/card';
import { HOME_FAQ } from '../lib/home-faq';

/**
 * Kompaktowe FAQ techniczne na dole strony głównej (DESIGN.md: ciemna
 * powierzchnia, 1px linie, ostre promienie). Treść 1:1 z JSON-LD FAQPage
 * w src/app/page.tsx — wspólne źródło: src/lib/home-faq.ts.
 */
export default function HomeFAQ() {
  return (
    <section aria-labelledby="home-faq-title" className="mt-6" data-testid="home-faq">
      <p className="tech-num text-[11px] font-bold uppercase tracking-[0.22em] text-silver-400" style={{ margin: 0 }}>
        GMT400 · 1988–2000
      </p>
      <h2 id="home-faq-title" className="text-xl font-bold text-white" style={{ margin: '0.25rem 0 0' }}>
        Częste pytania techniczne
      </h2>
      <Card className="mt-3 overflow-hidden">
        <ul className="divide-y divide-white/10" style={{ margin: 0, padding: 0, listStyle: 'none' }}>
          {HOME_FAQ.map(item => (
            <li key={item.q}>
              <details className="group">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-silver-500 [&::-webkit-details-marker]:hidden">
                  <span>{item.q}</span>
                  <span aria-hidden="true" className="shrink-0 text-silver-300 transition-transform group-open:rotate-180">▾</span>
                </summary>
                <div className="px-4 pb-3">
                  <p className="text-sm leading-relaxed text-neutral-300" style={{ margin: 0 }}>{item.a}</p>
                  <Link href={item.href} className="mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-silver-300 underline-offset-2 hover:underline">
                    {item.linkLabel} →
                  </Link>
                </div>
              </details>
            </li>
          ))}
        </ul>
      </Card>
    </section>
  );
}
