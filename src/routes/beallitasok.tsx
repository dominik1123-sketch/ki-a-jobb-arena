import { createFileRoute } from "@tanstack/react-router";
import { Check, Globe, Cookie, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CookieSettingsLink } from "@/components/site/SiteFooter";
import { LANGS, useI18n } from "@/lib/i18n";
import { pageHead } from "@/lib/head";

const FLAGS: Record<string, string> = { hu: "🇭🇺", en: "🇬🇧", de: "🇩🇪" };

export const Route = createFileRoute("/beallitasok")({
  head: () => pageHead("Beállítások", "Nyelv, saját profil és süti beállítások."),
  component: SettingsPage,
});

function Card({ icon: Icon, title, desc, children }: { icon: typeof Globe; title: string; desc: string; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl border border-border bg-card/70 p-6">
      <div className="flex items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary text-primary"><Icon className="size-5" /></span>
        <div className="min-w-0"><h2 className="font-semibold">{title}</h2><p className="text-sm text-muted-foreground">{desc}</p></div>
      </div>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function SettingsPage() {
  const { t, lang, setLang } = useI18n();
  return (
    <div className="mx-auto max-w-3xl space-y-5 px-4 py-12">
      <div>
        <h1 className="font-display text-4xl"><span className="text-gradient">{t.set.title}</span></h1>
        <p className="mt-2 text-muted-foreground">{t.set.sub}</p>
      </div>
      <Card icon={Globe} title={t.set.lang} desc={t.set.langD}>
        <div role="radiogroup" aria-label={t.set.lang} className="grid gap-3 sm:grid-cols-3">
          {LANGS.map((l) => {
            const active = l.code === lang;
            return (
              <button key={l.code} type="button" role="radio" aria-checked={active} onClick={() => setLang(l.code)}
                className={`relative flex items-center gap-3 rounded-2xl border-2 p-4 text-left transition ${active ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"}`}>
                <span className="text-3xl">{FLAGS[l.code]}</span>
                <span className="font-semibold">{l.label}</span>
                {active && <Check className="absolute right-3 top-3 size-4 text-primary" />}
              </button>
            );
          })}
        </div>
      </Card>
      <Card icon={LogIn} title={t.set.epic} desc={t.set.epicD}>
        <Button disabled variant="secondary">Epic Games</Button>
      </Card>
      <Card icon={Cookie} title={t.set.privacy} desc={t.set.privacyD}>
        <CookieSettingsLink className="rounded-md bg-secondary px-4 py-2 text-sm hover:text-primary" />
      </Card>
    </div>
  );
}
