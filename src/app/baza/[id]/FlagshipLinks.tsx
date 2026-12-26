import { Badge } from '../../../components/ui/badge';
import { Card, CardContent, CardHeader } from '../../../components/ui/card';
import type { FlagshipLink } from '../../../lib/baza-flagship-links';

// Kompaktowy moduł linkowania wewnętrznego (etap 7B): z wpisu bazy do
// flagowych tras statycznych. Renderowany tylko przy pewnym dopasowaniu.
export default function FlagshipLinks({ links }: { links: FlagshipLink[] }) {
  if (!links.length) return null;
  return (
    <Card aria-label="Powiązane narzędzia i pełne opracowania" data-testid="flagship-links">
      <CardHeader>
        <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#a9bcd4]">
          Powiązane narzędzia i pełne opracowania
        </h2>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {links.map(link => (
            <li key={link.href}>
              <a
                href={link.href}
                className="flex min-h-11 items-center justify-between gap-3 rounded-md border border-white/10 px-3 py-2 text-neutral-100 hover:border-white/25"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <Badge className="shrink-0">{link.badge}</Badge>
                  <span className="truncate">{link.label}</span>
                </span>
                <span aria-hidden="true" className="shrink-0 text-[#a9bcd4]">→</span>
              </a>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
