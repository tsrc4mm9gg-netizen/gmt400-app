export type EntryBadgeTone = 'accent' | 'neutral' | 'danger' | 'warning';

export type EntryBadge = {
  label: string;
  tone?: EntryBadgeTone;
  testId?: string;
};

const TONE_CLASS: Record<EntryBadgeTone, string> = {
  accent: 'border-silver-600/40 bg-silver-600/10 text-silver-300',
  neutral: 'border-white/20 bg-white/5 text-neutral-200',
  danger: 'border-danger-500/50 bg-danger-500/10 text-danger-200',
  warning: 'border-silver-600/50 bg-silver-600/10 text-silver-200',
};

/**
 * Standardowy wiersz odznak karty wpisu (model/lata, waga, układ, źródło itd.).
 * Renderuje wyłącznie odznaki przekazane przez szablon — brak danych = brak odznaki,
 * komponent niczego nie dopowiada. Pusta lista nie renderuje pustego wiersza.
 */
export default function EntryBadges({ badges, testId, label = 'Informacje o wpisie' }: { badges: EntryBadge[]; testId?: string; label?: string }) {
  const visible = badges.filter(badge => badge.label.trim());
  if (!visible.length) return null;
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label={label} data-testid={testId}>
      {visible.map(badge => (
        <li
          key={badge.label}
          data-testid={badge.testId}
          className={`inline-flex max-w-full items-center rounded-sm border px-2.5 py-0.5 text-xs font-medium leading-4 ${TONE_CLASS[badge.tone ?? 'neutral']}`}
        >
          {badge.label}
        </li>
      ))}
    </ul>
  );
}
