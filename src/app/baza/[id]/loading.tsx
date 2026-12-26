import { Skeleton } from "../../../components/ui/status-notice";

/** Stan ładowania wpisu bazy wiedzy (Notion) — szkielet zamiast pustego ekranu. */
export default function BazaEntryLoading() {
  return (
    <div aria-busy="true" aria-label="Ładowanie wpisu bazy wiedzy" className="mx-auto max-w-3xl px-4 py-10">
      <Skeleton className="h-5 w-40" />
      <Skeleton className="mt-4 h-10 w-full" />
      <Skeleton className="mt-3 h-5 w-2/3" />
      <div className="mt-8 space-y-3">
        {[0, 1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="h-5 w-full" />
        ))}
      </div>
    </div>
  );
}
