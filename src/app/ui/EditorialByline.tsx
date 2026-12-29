import Link from 'next/link';

/** Podpis redakcyjny zgodny z author/publisher w JSON-LD (Redakcja GMT400.pl). */
export default function EditorialByline() {
  return (
    <p className="mx-auto w-full max-w-5xl px-4 pb-10 pt-2 text-sm text-slate-400">
      Opracowanie:{' '}
      <Link href="/o-projekcie" className="font-medium text-amber-300 underline-offset-4 hover:underline">
        Redakcja GMT400.pl
      </Link>
    </p>
  );
}
