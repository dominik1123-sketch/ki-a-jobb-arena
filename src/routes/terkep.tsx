import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { getMap } from "@/lib/fortnite.functions";
import { useI18n, type Lang } from "@/lib/i18n";
import { pageHead } from "@/lib/head";

const mapQuery = (lang: Lang) => queryOptions({ queryKey: ["map", lang], queryFn: () => getMap({ data: { lang } }), staleTime: 3_600_000 });

export const Route = createFileRoute("/terkep")({
  head: () => pageHead("Fortnite térkép", "Az aktuális Fortnite szezon térképe az összes helyszínnel."),
  loader: ({ context }) => context.queryClient.ensureQueryData(mapQuery("hu")),
  component: MapPage,
  errorComponent: () => <p className="py-20 text-center">Hiba / Error</p>,
  notFoundComponent: () => null,
});

function MapPage() {
  const { t, lang } = useI18n();
  const { data, isLoading } = useQuery(mapQuery(lang));
  const [q, setQ] = useState("");
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <h1 className="font-display text-4xl"><span className="text-gradient">{t.map.title}</span></h1>
      <p className="mt-2 text-muted-foreground">{t.map.sub}</p>
      {isLoading ? <Skeleton className="mt-6 aspect-square w-full max-w-3xl" /> : !data ? (
        <p className="mt-12 text-center text-muted-foreground">{t.map.empty}</p>
      ) : (
        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
          <a href={data.image} target="_blank" rel="noreferrer" className="overflow-hidden rounded-3xl border border-border">
            <img src={data.image} alt={t.map.title} className="w-full" fetchPriority="high" />
          </a>
          <aside className="rounded-3xl border border-border bg-card/70 p-4">
            <h2 className="font-semibold">{t.map.pois} ({data.pois.length})</h2>
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.map.filter} aria-label={t.map.filter} className="mt-3 bg-background" />
            <ul className="mt-3 max-h-[600px] space-y-1 overflow-auto text-sm">
              {data.pois.filter((p) => p.toLowerCase().includes(q.toLowerCase())).map((p) => (
                <li key={p} className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-secondary"><MapPin className="size-4 shrink-0 text-primary" />{p}</li>
              ))}
            </ul>
          </aside>
        </div>
      )}
    </div>
  );
}
