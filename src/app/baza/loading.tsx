import { Skeleton } from "../../components/ui/status-notice";

/** Stan ładowania bazy wiedzy (Notion) — szkielet zamiast pustego ekranu. */
export default function BazaLoading() {
  return (
    <div aria-busy="true" aria-label="Ładowanie bazy wiedzy" className="mx-auto max-w-5xl px-4 py-10">
      <Skeleton className="h-9 w-64 max-w-full" />
      <Skeleton className="mt-3 h-5 w-96 max-w-full" />
      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {[0, 1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-28 w-full" />
        ))}
      </div>
    </div>
  );
}
