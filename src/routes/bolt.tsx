import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { getShop } from "@/lib/fortnite.functions";
import { useI18n, type Lang } from "@/lib/i18n";
import { fmt, pageHead } from "@/lib/head";

const shopQuery = (lang: Lang) => queryOptions({ queryKey: ["shop", lang], queryFn: () => getShop({ data: { lang } }), staleTime: 600_000 });

export const Route = createFileRoute("/bolt")({
  head: () => pageHead("Mai Fortnite bolt", "A Fortnite bolt mai kínálata képekkel és árakkal."),
  loader: ({ context }) => context.queryClient.ensureQueryData(shopQuery("hu")),
  component: Shop,
  errorComponent: () => <p className="py-20 text-center">Hiba / Error</p>,
  notFoundComponent: () => null,
});

function Shop() {
  const { t, lang } = useI18n();
  const { data, isLoading } = useQuery(shopQuery(lang));
  const [q, setQ] = useState("");
  const items = (data ?? []).filter((i) => i.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <h1 className="font-display text-4xl"><span className="text-gradient">{t.shop.title}</span></h1>
      <p className="mt-2 text-muted-foreground">{t.shop.sub}</p>
      <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.shop.search} aria-label={t.shop.search} className="mt-6 max-w-sm bg-card" />
      {isLoading ? (
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-5">{Array.from({ length: 10 }, (_, i) => <Skeleton key={i} className="aspect-[3/4]" />)}</div>
      ) : items.length === 0 ? (
        <p className="mt-12 text-center text-muted-foreground">{t.shop.empty}</p>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {items.map((i) => (
            <div key={i.id} className="group overflow-hidden rounded-2xl border border-border bg-card transition hover:-translate-y-1 hover:border-primary/60">
              <div className="aspect-square overflow-hidden bg-secondary">
                <img src={i.image} alt={i.name} loading="lazy" className="size-full object-cover transition group-hover:scale-105" />
              </div>
              <div className="p-3">
                <p className="truncate font-semibold">{i.name}</p>
                <div className="mt-1 flex items-center justify-between text-xs text-muted-foreground">
                  <span className="truncate">{i.type}</span>
                  <span className="shrink-0 font-semibold text-primary">{fmt(i.price)} V</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
