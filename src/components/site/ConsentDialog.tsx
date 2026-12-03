import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { needsAnswer, onConsentChange, readChoice, saveChoices } from "@/lib/consent";
import { useI18n } from "@/lib/i18n";

const TERMS_KEY = "kiajobb_terms_v1";
export const OPEN_SETTINGS_EVENT = "open-cookie-settings";
const POLICY_PATHS = ["/feltetelek", "/adatvedelem"];

export function ConsentDialog() {
  const { t } = useI18n();
  const c = t.consent;
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [terms, setTerms] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [gpc, setGpc] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const onPolicy = POLICY_PATHS.includes(pathname);

  useEffect(() => {
    const accepted = localStorage.getItem(TERMS_KEY) === "1";
    setTerms(accepted);
    setGpc((navigator as unknown as { globalPrivacyControl?: boolean }).globalPrivacyControl === true);
    void needsAnswer(["analytics"]).then((need) => setOpen(need || !accepted));
    const openSettings = () => {
      setAnalytics(readChoice("analytics") === "granted");
      setSettings(true);
      setOpen(true);
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, openSettings);
    const off = onConsentChange(() => setAnalytics(readChoice("analytics") === "granted"));
    return () => {
      window.removeEventListener(OPEN_SETTINGS_EVENT, openSettings);
      off();
    };
  }, []);

  const modal = open && !onPolicy;
  useEffect(() => {
    const site = document.getElementById("site");
    if (!site) return;
    if (modal) {
      site.setAttribute("inert", "");
      document.body.style.overflow = "hidden";
      ref.current?.querySelector<HTMLElement>("button, [role=checkbox], a")?.focus();
    } else {
      site.removeAttribute("inert");
      document.body.style.overflow = "";
    }
    document.body.style.paddingBottom = open && onPolicy && ref.current ? `${ref.current.offsetHeight}px` : "";
  }, [modal, open, onPolicy, settings]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") e.preventDefault();
    if (!modal || e.key !== "Tab" || !ref.current) return;
    const items = Array.from(ref.current.querySelectorAll<HTMLElement>("button:not([disabled]), a, [role=checkbox], [role=switch]:not([disabled])"));
    const first = items[0];
    const last = items[items.length - 1];
    if (!first || !last) return;
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };

  const finish = (choice: "granted" | "denied") => {
    localStorage.setItem(TERMS_KEY, "1");
    saveChoices({ analytics: choice });
    setSettings(false);
    setOpen(false);
  };

  if (!open) return null;
  const needTerms = !terms;

  const panel = (
    <div
      ref={ref}
      role="dialog"
      aria-modal={modal ? "true" : undefined}
      aria-labelledby="consent-title"
      onKeyDown={onKeyDown}
      className={
        modal
          ? "w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-glow"
          : "fixed inset-x-0 bottom-0 z-50 border-t border-border bg-card p-4 shadow-glow"
      }
    >
      <div className={modal ? "" : "mx-auto max-w-3xl"}>
        <h2 id="consent-title" className="font-display text-xl text-primary">{c.title}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{c.body}</p>
        {needTerms && (
          <label className="mt-4 flex items-start gap-3 text-sm">
            <Checkbox checked={terms} onCheckedChange={(v) => setTerms(v === true)} aria-label={`${c.agree} ${c.terms}`} className="mt-0.5" />
            <span>
              {c.agree} <Link to="/feltetelek" className="text-primary underline">{c.terms}</Link> {c.and}{" "}
              <Link to="/adatvedelem" className="text-primary underline">{c.privacy}</Link>.
            </span>
          </label>
        )}
        {settings && (
          <div className="mt-4 space-y-3 rounded-xl border border-border p-4">
            {gpc && <p className="text-xs text-highlight">{c.gpc}</p>}
            <div>
              <p className="font-semibold">{c.necessary}</p>
              <p className="text-xs text-muted-foreground">{c.necessaryD}</p>
            </div>
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="font-semibold">{c.analytics}</p>
                <p className="text-xs text-muted-foreground">{c.analyticsD}</p>
              </div>
              <Switch checked={gpc ? false : analytics} disabled={gpc} onCheckedChange={setAnalytics} aria-label={c.analytics} />
            </div>
            <Button className="w-full" disabled={!terms} onClick={() => finish(analytics && !gpc ? "granted" : "denied")}>{c.save}</Button>
          </div>
        )}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <Button variant="secondary" size="lg" disabled={!terms} onClick={() => finish("denied")}>{c.reject}</Button>
          <Button variant="secondary" size="lg" disabled={!terms} onClick={() => finish("granted")}>{c.accept}</Button>
        </div>
        {!settings && (
          <button type="button" className="mt-3 w-full text-center text-xs text-muted-foreground underline" onClick={() => { setAnalytics(readChoice("analytics") === "granted"); setSettings(true); }}>
            {c.settings}
          </button>
        )}
      </div>
    </div>
  );

  if (!modal) return panel;
  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm">{panel}</div>;
}
