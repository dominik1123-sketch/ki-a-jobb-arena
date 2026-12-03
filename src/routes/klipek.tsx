import { createFileRoute } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { Send, ShieldCheck, Clapperboard, Sparkles, Music2, Video } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitClip } from "@/lib/fortnite.functions";
import { useI18n } from "@/lib/i18n";
import { pageHead } from "@/lib/head";

export const Route = createFileRoute("/klipek")({
  head: () => pageHead("Klip beküldése", "Küldd be a legjobb Fortnite klipjeidet, montázsaidat és TikTok videóidat."),
  component: Clips,
});

type Kind = "clip" | "montage" | "tiktok" | "other";

function platformOf(url: string): string | null {
  try {
    const h = new URL(url).hostname.replace(/^www\./, "");
    if (h.includes("youtube.com") || h === "youtu.be") return "YouTube";
    if (h.includes("tiktok.com")) return "TikTok";
    if (h.includes("drive.google.com")) return "Google Drive";
    if (h.includes("medal.tv")) return "Medal";
    if (h.includes("twitch.tv")) return "Twitch";
    return h;
  } catch { return null; }
}

function youtubeId(url: string): string | null {
  const m = url.match(/(?:youtu\.be\/|v=|shorts\/)([\w-]{11})/);
  return m?.[1] ?? null;
}

function Clips() {
  const { t } = useI18n();
  const [f, setF] = useState({ epicName: "", title: "", videoUrl: "", note: "" });
  const [kind, setKind] = useState<Kind>("clip");
  const kinds: { k: Kind; label: string; icon: typeof Video }[] = [
    { k: "clip", label: t.ck.clip, icon: Clapperboard },
    { k: "montage", label: t.ck.montage, icon: Sparkles },
    { k: "tiktok", label: t.ck.tiktok, icon: Music2 },
    { k: "other", label: t.ck.other, icon: Video },
  ];
  const platform = platformOf(f.videoUrl);
  const yt = youtubeId(f.videoUrl);
  const send = useServerFn(submitClip);
  const m = useMutation({
    mutationFn: send,
    onSuccess: (r) => {
      if (r.ok) { toast.success(t.clips.sent); setF({ epicName: "", title: "", videoUrl: "", note: "" }); }
      else toast.error(t.clips.failed);
    },
    onError: () => toast.error(t.clips.failed),
  });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="font-display text-4xl"><span className="text-gradient">{t.clips.title}</span></h1>
      <p className="mt-2 text-muted-foreground">{t.clips.sub}</p>
      <form
        className="mt-8 space-y-4 rounded-3xl border border-border bg-card/70 p-6"
        onSubmit={(e) => {
          e.preventDefault();
          m.mutate({ data: { epicName: f.epicName, title: f.title, videoUrl: f.videoUrl, kind, ...(f.note ? { note: f.note } : {}) } });
        }}
      >
        <div className="space-y-2">
          <Label>{t.ck.kind}</Label>
          <div role="radiogroup" aria-label={t.ck.kind} className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {kinds.map(({ k, label, icon: Icon }) => (
              <button key={k} type="button" role="radio" aria-checked={kind === k} onClick={() => setKind(k)}
                className={`flex flex-col items-center gap-1 rounded-2xl border-2 p-3 text-sm transition ${kind === k ? "border-primary bg-primary/10 text-primary" : "border-border hover:border-primary/50"}`}>
                <Icon className="size-5" />{label}
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-2"><Label htmlFor="c-epic">{t.clips.epic}</Label><Input id="c-epic" value={f.epicName} onChange={set("epicName")} required minLength={3} maxLength={32} /></div>
        <div className="space-y-2"><Label htmlFor="c-title">{t.clips.ctitle}</Label><Input id="c-title" value={f.title} onChange={set("title")} required minLength={2} maxLength={100} /></div>
        <div className="space-y-2"><Label htmlFor="c-url">{t.clips.url}</Label><Input id="c-url" type="url" pattern="https://.*" value={f.videoUrl} onChange={set("videoUrl")} required maxLength={500} placeholder="https://" />
          {platform && <p className="text-xs text-highlight">{t.ck.detected}: {platform}</p>}
          {yt && (
            <div className="overflow-hidden rounded-xl border border-border">
              <iframe title={t.ck.preview} src={`https://www.youtube-nocookie.com/embed/${yt}`} className="aspect-video w-full" allowFullScreen loading="lazy" />
            </div>
          )}
        </div>
        <div className="space-y-2"><Label htmlFor="c-note">{t.clips.note}</Label><Textarea id="c-note" value={f.note} onChange={set("note")} maxLength={500} /></div>
        <p className="flex items-start gap-2 text-xs text-muted-foreground"><ShieldCheck className="size-4 shrink-0 text-highlight" />{t.clips.rules}</p>
        <Button type="submit" size="lg" className="w-full bg-gradient-primary" disabled={m.isPending}><Send />{t.clips.send}</Button>
      </form>
    </div>
  );
}
