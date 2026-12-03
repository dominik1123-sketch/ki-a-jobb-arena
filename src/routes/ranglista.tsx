import { createFileRoute, Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { queryOptions, useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { Plus, Film, Crown } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { getLeaderboard, joinLeaderboard } from "@/lib/fortnite.functions";
import { sortRows, type SortKey } from "@/lib/leaderboard";
import { useI18n } from "@/lib/i18n";
import { fmt, pageHead } from "@/lib/head";

const lbQuery = queryOptions({ queryKey: ["leaderboard"], queryFn: () => getLeaderboard(), staleTime: 60_000 });

export const Route = createFileRoute("/ranglista")({
  head: () => pageHead("Magyar ranglista", "A legjobb magyar Fortnite játékosok győzelmek, ölések és K/D szerint."),
  loader: ({ context }) => context.queryClient.ensureQueryData(lbQuery),
  component: Leaderboard,
  errorComponent: LbError,
  notFoundComponent: () => null,
});

function LbError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  const { t } = useI18n();
  return (
    <div className="py-20 text-center">
      <p>{t.lb.failed}</p>
      <Button className="mt-4" onClick={() => { router.invalidate(); reset(); }}>↻</Button>
    </div>
  );
}

function Leaderboard() {
  const { t } = useI18n();
  const { data } = useSuspenseQuery(lbQuery);
  const [sort, setSort] = useState<SortKey>("wins");
  const [open, setOpen] = useState(false);
  const rows = sortRows(data.rows, sort);
  const medal = ["text-gold", "text-silver", "text-bronze"];

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-display text-4xl"><span className="text-gradient">{t.lb.title}</span></h1>
          <p className="mt-2 text-muted-foreground">{t.lb.sub}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" asChild><Link to="/klipek"><Film />{t.lb.addClip}</Link></Button>
          <Button className="bg-gradient-primary shadow-glow" onClick={() => setOpen(true)}><Plus />{t.lb.join}</Button>
        </div>
      </div>

      {data.noKey && <p className="mt-6 rounded-xl border border-highlight/40 bg-highlight/10 p-4 text-sm">{t.lb.noKey}</p>}

      <div className="mt-6 flex flex-wrap items-center gap-2 text-sm">
        <span className="text-muted-foreground">{t.lb.sort}:</span>
        {(["wins", "kills", "kd", "matches"] as SortKey[]).map((k) => (
          <button key={k} type="button" onClick={() => setSort(k)} className={`rounded-full px-3 py-1 ${sort === k ? "bg-primary text-primary-foreground" : "bg-secondary"}`}>
            {t.lb[k]}
          </button>
        ))}
      </div>

      {rows.length > 0 && (
        <div className="mt-8 grid items-end gap-4 sm:grid-cols-3">
          {[1, 0, 2].map((idx) => {
            const r = rows[idx];
            if (!r) return <div key={idx} className="hidden sm:block" />;
            const tall = idx === 0 ? "sm:pb-10 sm:pt-10" : "sm:pt-6";
            return (
              <Link key={r.epicName} to="/jatekos/$name" params={{ name: r.epicName }}
                className={`${idx === 0 ? "order-first sm:order-none border-gold/60 shadow-glow" : "border-border"} group relative overflow-hidden rounded-3xl border bg-card/80 p-6 text-center transition hover:-translate-y-1 ${tall}`}>
                <span className={`font-display text-5xl ${medal[idx]}`}>{idx === 0 ? <Crown className="mx-auto size-12" /> : idx + 1}</span>
                <p className="mt-3 truncate font-display text-xl">{r.epicName}</p>
                <p className="mt-1 font-display text-3xl text-primary">{r.stats ? fmt(r.stats[sort], sort === "kd" ? 2 : 0) : "–"}</p>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">{t.lb[sort]}</p>
              </Link>
            );
          })}
        </div>
      )}

      {rows.length === 0 ? (
        <p className="mt-12 text-center text-muted-foreground">{t.lb.empty}</p>
      ) : (
        <ol className="mt-6 space-y-3">
          {rows.map((r, i) => i < 3 ? null : (
            <li key={r.epicName}>
              <Link to="/jatekos/$name" params={{ name: r.epicName }} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-border bg-card/70 p-4 transition hover:border-primary/60 sm:grid-cols-[auto_minmax(0,1fr)_auto]">
                <span className={`grid size-10 place-items-center font-display text-xl ${medal[i] ?? "text-muted-foreground"}`}>
                  {i === 0 ? <Crown className="size-6" /> : i + 1}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-lg font-semibold">{r.epicName}</p>
                  {r.stats && <p className="text-xs text-muted-foreground">{t.p.level} {r.stats.level}</p>}
                </div>
                <div className="col-span-2 grid grid-cols-4 gap-3 text-center sm:col-span-1">
                  {[
                    [t.lb.wins, r.stats ? fmt(r.stats.wins) : "–"],
                    [t.lb.kills, r.stats ? fmt(r.stats.kills) : "–"],
                    [t.lb.matches, r.stats ? fmt(r.stats.matches) : "–"],
                    [t.lb.kd, r.stats ? fmt(r.stats.kd, 2) : "–"],
                  ].map(([label, val]) => (
                    <div key={label}>
                      <p className="font-display text-base text-primary">{val}</p>
                      <p className="text-[10px] uppercase tracking-wide text-muted-foreground">{label}</p>
                    </div>
                  ))}
                </div>
              </Link>
            </li>
          ))}
        </ol>
      )}
      <JoinDialog open={open} onOpenChange={setOpen} />
    </div>
  );
}

function JoinDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const { t } = useI18n();
  const [name, setName] = useState("");
  const qc = useQueryClient();
  const join = useServerFn(joinLeaderboard);
  const m = useMutation({
    mutationFn: join,
    onSuccess: (r) => {
      if (r.ok) {
        toast.success(t.lb.joined);
        setName("");
        onOpenChange(false);
        void qc.invalidateQueries({ queryKey: ["leaderboard"] });
      } else toast.error(r.error === "exists" ? t.lb.exists : r.error === "not_found" ? t.lb.notFound : t.lb.failed);
    },
    onError: () => toast.error(t.lb.failed),
  });
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t.lb.joinTitle}</DialogTitle>
          <DialogDescription>{t.lb.joinDesc}</DialogDescription>
        </DialogHeader>
        <form
          className="flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (name.trim().length >= 3) m.mutate({ data: { name: name.trim() } });
          }}
        >
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder={t.lb.name} aria-label={t.lb.name} maxLength={32} minLength={3} required />
          <Button type="submit" disabled={m.isPending}>{t.lb.submit}</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
