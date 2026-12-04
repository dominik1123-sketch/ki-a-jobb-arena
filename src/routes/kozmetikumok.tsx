import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { getCosmetics } from "@/lib/fortnite.functions";
import { useI18n, type Lang } from "@/lib/i18n";
import { pageHead } from "@/lib/head";

const cosQuery = (lang: Lang) => queryOptions({ queryKey: ["cosmetics", lang], queryFn: () => getCosmetics({ data: { lang } }), staleTime: 600_000 });

export const Route = createFileRoute("/kozmetikumok")({
  head: () => pageHead("Kozmetikumok", "A legújabb Fortnite skinek, csákányok és táncok."),
  loader: ({ context }) => context.queryClient.ensureQueryData(cosQuery("hu")),
  component: Cosmetics,
  errorComponent: () => <p className="py-20 text-center">Hiba / Error</p>,
  notFoundComponent: () => null,
});

function Cosmetics() {
  const { t, lang } = useI18n();
  const { data, isLoading } = useQuery(cosQuery(lang));
  const [q, setQ] = useState("");
  const [type, setType] = useState("all");
  const all = data ?? [];
  const types = Array.from(new Map(all.map((c) => [c.type, c.typeLabel])).entries());
  const items = all.filter((c) => (type === "all" || c.type === type) && c.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <h1 className="font-display text-4xl"><span className="text-gradient">{t.cos.title}</span></h1>
      <p className="mt-2 text-muted-foreground">{t.cos.sub}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.cos.search} aria-label={t.cos.search} className="max-w-sm bg-card" />
        {[["all", t.cos.all] as const, ...types].map(([v, l]) => (
          <button key={v} type="button" onClick={() => setType(v)} className={`rounded-lg px-3 py-2 text-sm ${type === v ? "bg-primary text-primary-foreground" : "bg-secondary hover:text-primary"}`}>{l}</button>
        ))}
      </div>
      {isLoading ? (
        <div className="mt-6 grid grid-cols-3 gap-3 md:grid-cols-6">{Array.from({ length: 12 }, (_, i) => <Skeleton key={i} className="aspect-square" />)}</div>
      ) : items.length === 0 ? (
        <p className="mt-12 text-center text-muted-foreground">{t.cos.empty}</p>
      ) : (
        <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
          {items.map((c) => (
            <div key={c.id} className="group overflow-hidden rounded-xl border border-border bg-card transition hover:-translate-y-1 hover:border-primary/60">
              <div className="aspect-square bg-secondary"><img src={c.image} alt={c.name} loading="lazy" className="size-full object-cover" /></div>
              <div className="p-2"><p className="truncate text-sm font-semibold">{c.name}</p><p className="truncate text-xs text-muted-foreground">{c.typeLabel}</p></div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
