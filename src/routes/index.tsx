import { createFileRoute, Link } from "@tanstack/react-router";
import { BarChart3, ShoppingBag, Map, Search, Trophy, Film, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlayerSearch } from "@/components/site/SiteHeader";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ki a Jobb – Fortnite statisztikák és magyar ranglista" },
      { name: "description", content: "Nézd meg a Fortnite statisztikáidat és mérd össze magad a legjobb magyar játékosokkal." },
      { property: "og:title", content: "Ki a Jobb – Fortnite statisztikák és magyar ranglista" },
      { property: "og:description", content: "Nézd meg a Fortnite statisztikáidat és mérd össze magad a legjobb magyar játékosokkal." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { t } = useI18n();
  const steps = [
    { icon: Search, title: t.tut.s1t, text: t.tut.s1 },
    { icon: Trophy, title: t.tut.s2t, text: t.tut.s2 },
    { icon: Film, title: t.tut.s3t, text: t.tut.s3 },
    { icon: UserPlus, title: t.tut.s4t, text: t.tut.s4 },
  ];
  const features = [
    { icon: BarChart3, title: t.feat.stats, text: t.feat.statsD, to: "/ranglista" as const },
    { icon: ShoppingBag, title: t.feat.shop, text: t.feat.shopD, to: "/bolt" as const },
    { icon: Map, title: t.feat.map, text: t.feat.mapD, to: "/terkep" as const },
  ];
  return (
    <div className="mx-auto max-w-7xl px-4">
      <section className="py-20 text-center md:py-28">
        <span className="inline-block rounded-full border border-border bg-card/60 px-4 py-1 text-xs uppercase tracking-widest text-highlight">{t.hero.badge}</span>
        <h1 className="mt-6 font-display text-5xl leading-tight md:text-7xl">
          <span className="text-gradient">{t.hero.title}</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">{t.hero.sub}</p>
        <div className="mx-auto mt-8 max-w-xl"><PlayerSearch big /></div>
        <Button asChild size="lg" className="mt-6 bg-gradient-primary shadow-glow">
          <Link to="/ranglista"><Trophy />{t.hero.cta}</Link>
        </Button>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {features.map((f) => (
          <Link key={f.to} to={f.to} className="group rounded-2xl border border-border bg-card/70 p-6 transition hover:-translate-y-1 hover:border-primary/60">
            <f.icon className="size-8 text-primary" />
            <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{f.text}</p>
          </Link>
        ))}
      </section>

      <section className="mt-20">
        <h2 className="font-display text-3xl">{t.tut.title}</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="relative rounded-2xl border border-border bg-card/70 p-6">
              <span className="absolute right-4 top-3 font-display text-4xl text-muted">{i + 1}</span>
              <s.icon className="size-7 text-accent" />
              <h3 className="mt-4 font-semibold">{s.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
