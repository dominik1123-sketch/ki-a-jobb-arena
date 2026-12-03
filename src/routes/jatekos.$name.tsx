import { createFileRoute, Link } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { ArrowLeft, Copy, ExternalLink, Gamepad2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { getPlayer, getShop } from "@/lib/fortnite.functions";
import type { ModeStats } from "@/lib/fortnite.server";
import { useI18n } from "@/lib/i18n";
import { fmt } from "@/lib/head";

const playerQuery = (name: string) => queryOptions({ queryKey: ["player", name.toLowerCase()], queryFn: () => getPlayer({ data: { name } }), staleTime: 60_000 });
const shopQuery = (lang: "hu" | "en" | "de") => queryOptions({ queryKey: ["shop", lang], queryFn: () => getShop({ data: { lang } }), staleTime: 600_000 });

export const Route = createFileRoute("/jatekos/$name")({
  loader: ({ context, params }) => context.queryClient.ensureQueryData(playerQuery(params.name)),
  head: ({ params }) => {
    const title = `${params.name} Fortnite statisztikái · Ki a Jobb`;
    const desc = `${params.name} ölései, győzelmei, meccsei és K/D aránya.`;
    return { meta: [{ title }, { name: "description", content: desc }, { property: "og:title", content: title }, { property: "og:description", content: desc }, { property: "og:type", content: "profile" }, { name: "twitter:card", content: "summary_large_image" }] };
  },
  component: Player,
  errorComponent: () => <p className="py-20 text-center">Hiba / Error</p>,
  notFoundComponent: () => null,
});

function Player() {
  const { name } = Route.useParams();
  const { t } = useI18n();
  const { data } = useSuspenseQuery(playerQuery(name));
  const s = data.ok ? data.stats : null;
  const displayName = s?.name ?? name;

  const addFriend = async () => {
    try { await navigator.clipboard.writeText(displayName); toast.success(t.p.copied); } catch { /* clipboard blocked */ }
    window.location.href = "com.epicgames.launcher://";
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <Link to="/ranglista" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" />{t.p.back}</Link>
      <div className="mt-6 flex flex-col gap-6 rounded-3xl border border-border bg-card/70 p-6 md:flex-row md:items-center md:justify-between">
        <div className="flex min-w-0 items-center gap-4">
          <div className="grid size-16 shrink-0 place-items-center rounded-2xl bg-gradient-primary font-display text-3xl text-primary-foreground">{displayName.charAt(0).toUpperCase()}</div>
          <div className="min-w-0">
            <h1 className="truncate font-display text-3xl">{displayName}</h1>
            {s && <p className="text-sm text-muted-foreground">{t.p.level} {s.level}</p>}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button onClick={addFriend} className="bg-gradient-primary"><Copy />{t.p.addFriend}</Button>
          <Button variant="secondary" asChild><a href="com.epicgames.launcher://"><Gamepad2 />{t.p.openEpic}</a></Button>
          {s && <Button variant="secondary" asChild><a href={`https://store.epicgames.com/u/${s.accountId}`} target="_blank" rel="noreferrer"><ExternalLink />{t.p.epicProfile}</a></Button>}
        </div>
      </div>

      {!data.ok && (
        <p className="mt-6 rounded-xl border border-border bg-card/70 p-6 text-center">
          {data.error === "not_found" ? t.p.notFound : data.error === "private" ? t.p.private : data.error === "no_key" ? t.p.noKey : t.p.failed}
        </p>
      )}

      {s && (
        <>
          <h2 className="mt-10 font-display text-xl">{t.p.overall}</h2>
          <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
            <Stat label={t.lb.wins} value={fmt(s.wins)} />
            <Stat label={t.lb.kills} value={fmt(s.kills)} />
            <Stat label={t.lb.matches} value={fmt(s.matches)} />
            <Stat label={t.lb.kd} value={fmt(s.kd, 2)} />
            <Stat label={t.lb.winRate} value={`${fmt(s.winRate, 1)}%`} />
            <Stat label={t.p.top10} value={fmt(s.top10)} />
            <Stat label={t.p.hours} value={fmt(s.minutesPlayed / 60)} />
            <Stat label={t.p.level} value={fmt(s.level)} />
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <Mode title={t.p.solo} m={s.solo} />
            <Mode title={t.p.duo} m={s.duo} />
            <Mode title={t.p.squad} m={s.squad} />
          </div>
        </>
      )}
      <Locker />
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card/70 p-4">
      <p className="font-display text-2xl text-primary">{value}</p>
      <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
    </div>
  );
}

function Mode({ title, m }: { title: string; m: ModeStats | null }) {
  const { t } = useI18n();
  return (
    <div className="rounded-2xl border border-border bg-card/70 p-5">
      <h3 className="font-semibold text-accent">{title}</h3>
      {m ? (
        <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
          <dt className="text-muted-foreground">{t.lb.wins}</dt><dd className="text-right">{fmt(m.wins)}</dd>
          <dt className="text-muted-foreground">{t.lb.kills}</dt><dd className="text-right">{fmt(m.kills)}</dd>
          <dt className="text-muted-foreground">{t.lb.matches}</dt><dd className="text-right">{fmt(m.matches)}</dd>
          <dt className="text-muted-foreground">{t.lb.kd}</dt><dd className="text-right">{fmt(m.kd, 2)}</dd>
        </dl>
      ) : <p className="mt-3 text-sm text-muted-foreground">{t.lb.noStats}</p>}
    </div>
  );
}

function Locker() {
  const { t, lang } = useI18n();
  const { data } = useSuspenseQuery(shopQuery(lang));
  return (
    <section className="mt-12">
      <h2 className="font-display text-xl">{t.p.locker}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{t.p.lockerNote}</p>
      <div className="mt-4 grid grid-cols-3 gap-3 md:grid-cols-6">
        {data.slice(0, 12).map((i) => (
          <div key={i.id} className="overflow-hidden rounded-xl border border-border bg-secondary">
            <img src={i.image} alt={i.name} loading="lazy" className="aspect-square w-full object-cover" />
            <p className="truncate px-2 py-1 text-xs">{i.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
