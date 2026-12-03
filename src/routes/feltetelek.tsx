import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/head";

export const Route = createFileRoute("/feltetelek")({
  head: () => pageHead("Felhasználási feltételek", "A Ki a Jobb oldal felhasználási feltételei."),
  component: Terms,
});

function Terms() {
  return (
    <article className="mx-auto max-w-3xl space-y-4 px-4 py-12 text-muted-foreground">
      <h1 className="font-display text-3xl text-foreground">Felhasználási feltételek</h1>
      <p>A Ki a Jobb egy független rajongói oldal. Nem áll kapcsolatban az Epic Games-szel; a Fortnite az Epic Games védjegye.</p>
      <h2 className="text-lg font-semibold text-foreground">1. Statisztikák</h2>
      <p>A megjelenített statisztikák a játékosok nyilvános Fortnite adataiból származnak. Ha a ranglistára felveszed a neved, beleegyezel, hogy az Epic neved és a nyilvános statisztikáid az oldalon mindenki számára láthatók legyenek.</p>
      <h2 className="text-lg font-semibold text-foreground">2. Klipek</h2>
      <p>Csak olyan videót küldj be, amit te készítettél, vagy amihez engedélyed van. A beküldött tartalmakat jóváhagyás előtt átnézzük, és a sértő, csaló vagy jogsértő anyagokat nem tesszük közzé. Beküldéssel engedélyt adsz, hogy a klipet az oldalon megjelenítsük.</p>
      <h2 className="text-lg font-semibold text-foreground">3. Tiltott viselkedés</h2>
      <p>Tilos az oldal feltörésére, túlterhelésére vagy más nevében való fellépésre tett kísérlet. Az ilyen beküldéseket és neveket eltávolítjuk.</p>
      <h2 className="text-lg font-semibold text-foreground">4. Eltávolítás</h2>
      <p>Ha szeretnéd, hogy a neved vagy a klipeid lekerüljenek az oldalról, vedd fel velünk a kapcsolatot, és töröljük őket.</p>
    </article>
  );
}
