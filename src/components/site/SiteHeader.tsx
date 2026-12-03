import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Search, Trophy, ShoppingBag, Map, Film, Menu, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { LANGS, useI18n, type Lang } from "@/lib/i18n";

export function Logo() {
  return (
    <Link to="/" className="flex shrink-0 items-center gap-2">
      <span className="grid size-9 place-items-center rounded-lg bg-gradient-primary font-display text-primary-foreground">K</span>
      <span className="font-display text-lg tracking-wide">Ki a <span className="text-gradient">Jobb</span></span>
    </Link>
  );
}

export function PlayerSearch({ big = false }: { big?: boolean }) {
  const { t } = useI18n();
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  return (
    <form
      className="relative w-full"
      onSubmit={(e) => {
        e.preventDefault();
        const name = q.trim();
        if (name.length >= 3) navigate({ to: "/jatekos/$name", params: { name } });
      }}
    >
      <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={big ? t.hero.search : t.nav.search}
        aria-label={t.nav.search}
        maxLength={32}
        className={big ? "h-14 rounded-xl bg-card pl-10 text-base" : "h-9 bg-card pl-9"}
      />
    </form>
  );
}

export function SiteHeader() {
  const { t, lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const links = [
    { to: "/ranglista" as const, label: t.nav.leaderboard, icon: Trophy },
    { to: "/bolt" as const, label: t.nav.shop, icon: ShoppingBag },
    { to: "/terkep" as const, label: t.nav.map, icon: Map },
    { to: "/klipek" as const, label: t.nav.clips, icon: Film },
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/75 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4">
        <Logo />
        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground" activeProps={{ className: "bg-secondary text-foreground" }}>
              <l.icon className="size-4" />{l.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto hidden w-56 lg:block"><PlayerSearch /></div>
        <select
          aria-label={t.footer.lang}
          value={lang}
          onChange={(e) => setLang(e.target.value as Lang)}
          className="ml-auto h-9 rounded-md border border-input bg-card px-2 text-sm lg:ml-0"
        >
          {LANGS.map((l) => <option key={l.code} value={l.code}>{l.code.toUpperCase()}</option>)}
        </select>
        <button type="button" className="md:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="space-y-1 border-t border-border px-4 py-3 md:hidden">
          <PlayerSearch />
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-secondary">
              <l.icon className="size-4" />{l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
