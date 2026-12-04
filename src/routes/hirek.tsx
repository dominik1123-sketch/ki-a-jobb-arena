import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useQuery } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";
import { getNews } from "@/lib/fortnite.functions";
import { useI18n, type Lang } from "@/lib/i18n";
import { pageHead } from "@/lib/head";

const newsQuery = (lang: Lang) => queryOptions({ queryKey: ["news", lang], queryFn: () => getNews({ data: { lang } }), staleTime: 600_000 });

export const Route = createFileRoute("/hirek")({
  head: () => pageHead("Fortnite hírek", "A legfrissebb hivatalos Fortnite hírek."),
  loader: ({ context }) => context.queryClient.ensureQueryData(newsQuery("hu")),
  component: News,
  errorComponent: () => <p className="py-20 text-center">Hiba / Error</p>,
  notFoundComponent: () => null,
});

function News() {
  const { t, lang } = useI18n();
  const { data, isLoading } = useQuery(newsQuery(lang));
  const items = data ?? [];
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-display text-4xl"><span className="text-gradient">{t.news.title}</span></h1>
      <p className="mt-2 text-muted-foreground">{t.news.sub}</p>
      {isLoading ? (
        <div className="mt-6 grid gap-5 md:grid-cols-2">{Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="aspect-video" />)}</div>
      ) : items.length === 0 ? (
        <p className="mt-12 text-center text-muted-foreground">{t.news.empty}</p>
      ) : (
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {items.map((n) => (
            <article key={n.id} className="overflow-hidden rounded-2xl border border-border bg-card">
              {n.image && <img src={n.image} alt="" loading="lazy" className="aspect-video w-full object-cover" />}
              <div className="p-5"><h2 className="font-display text-lg">{n.title}</h2><p className="mt-2 text-sm text-muted-foreground">{n.body}</p></div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
