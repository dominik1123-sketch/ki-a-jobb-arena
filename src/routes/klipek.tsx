import { createFileRoute } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { Send, ShieldCheck } from "lucide-react";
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

function Clips() {
  const { t } = useI18n();
  const [f, setF] = useState({ epicName: "", title: "", videoUrl: "", note: "" });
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
          m.mutate({ data: { epicName: f.epicName, title: f.title, videoUrl: f.videoUrl, ...(f.note ? { note: f.note } : {}) } });
        }}
      >
        <div className="space-y-2"><Label htmlFor="c-epic">{t.clips.epic}</Label><Input id="c-epic" value={f.epicName} onChange={set("epicName")} required minLength={3} maxLength={32} /></div>
        <div className="space-y-2"><Label htmlFor="c-title">{t.clips.ctitle}</Label><Input id="c-title" value={f.title} onChange={set("title")} required minLength={2} maxLength={100} /></div>
        <div className="space-y-2"><Label htmlFor="c-url">{t.clips.url}</Label><Input id="c-url" type="url" pattern="https://.*" value={f.videoUrl} onChange={set("videoUrl")} required maxLength={500} placeholder="https://" /></div>
        <div className="space-y-2"><Label htmlFor="c-note">{t.clips.note}</Label><Textarea id="c-note" value={f.note} onChange={set("note")} maxLength={500} /></div>
        <p className="flex items-start gap-2 text-xs text-muted-foreground"><ShieldCheck className="size-4 shrink-0 text-highlight" />{t.clips.rules}</p>
        <Button type="submit" size="lg" className="w-full bg-gradient-primary" disabled={m.isPending}><Send />{t.clips.send}</Button>
      </form>
    </div>
  );
}
