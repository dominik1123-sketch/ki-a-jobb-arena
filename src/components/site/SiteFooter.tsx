import { Link } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import { OPEN_SETTINGS_EVENT } from "./ConsentDialog";

export function CookieSettingsLink({ className }: { className?: string }) {
  const { t } = useI18n();
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))}>
      {t.footer.cookies}
    </button>
  );
}

export function SiteFooter() {
  const { t } = useI18n();
  return (
    <footer className="mt-24 border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Ki a Jobb · {t.footer.tagline}</p>
        <div className="flex flex-wrap gap-4">
          <Link to="/feltetelek" className="hover:text-foreground">{t.footer.terms}</Link>
          <Link to="/adatvedelem" className="hover:text-foreground">{t.footer.privacy}</Link>
          <CookieSettingsLink className="hover:text-foreground" />
        </div>
      </div>
    </footer>
  );
}
