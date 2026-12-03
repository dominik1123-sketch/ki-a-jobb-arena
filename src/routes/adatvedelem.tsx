import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/head";
import { CookieSettingsLink } from "@/components/site/SiteFooter";

export const Route = createFileRoute("/adatvedelem")({
  head: () => pageHead("Adatvédelmi tájékoztató", "Milyen adatokat kezel a Ki a Jobb oldal, és milyen sütiket használ."),
  component: Privacy,
});

function Privacy() {
  return (
    <article className="mx-auto max-w-3xl space-y-4 px-4 py-12 text-muted-foreground">
      <h1 className="font-display text-3xl text-foreground">Adatvédelmi tájékoztató</h1>
      <h2 className="text-lg font-semibold text-foreground">Milyen adatokat tárolunk?</h2>
      <p>Ha felkerülsz a ranglistára, az Epic neved tároljuk. Klip beküldésekor az Epic neved, a klip címét, linkjét és a megjegyzésedet tároljuk. Jelszót vagy fizetési adatot nem kérünk.</p>
      <h2 className="text-lg font-semibold text-foreground">Látogatásmérés és sütik</h2>
      <p>Megszámoljuk a látogatásokat anélkül, hogy azonosítanánk téged. Ha elfogadod, a kattintásokat is mérjük. Az oldal működéséhez szükséges tárhely-sütit a tárhelyszolgáltató mindig beállítja. A választásod (nyelv, süti beállítás, feltételek elfogadása) a böngésződben tároljuk.</p>
      <p>A döntésed bármikor megváltoztathatod: <CookieSettingsLink className="text-primary underline" />.</p>
      <h2 className="text-lg font-semibold text-foreground">Külső szolgáltatások</h2>
      <p>A statisztikákat, a boltot és a térképet a fortnite-api.com szolgáltatásból töltjük be.</p>
      <h2 className="text-lg font-semibold text-foreground">Jogaid</h2>
      <p>Kérheted az adataid törlését vagy módosítását; ilyenkor a nevedet és a klipjeidet eltávolítjuk.</p>
    </article>
  );
}
