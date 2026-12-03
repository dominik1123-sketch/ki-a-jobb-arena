import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "hu" | "en" | "de";
export const LANGS: { code: Lang; label: string }[] = [
  { code: "hu", label: "Magyar" },
  { code: "en", label: "English" },
  { code: "de", label: "Deutsch" },
];

const hu = {
  nav: { cosmetics: "Kozmetikumok", news: "Hírek", more: "Továbbiak", home: "Kezdőlap", leaderboard: "Ranglista", shop: "Bolt", map: "Térkép", clips: "Klipek", search: "Játékos keresése…", settings: "Beállítások" },
  hero: { badge: "A magyar Fortnite közösség otthona", title: "Ki a jobb?", sub: "Nézd meg a statisztikáidat, mérd össze magad a legjobb magyarokkal, böngészd a boltot és a térképet – mindezt egy helyen.", cta: "Ranglista megnyitása", search: "Írd be az Epic neved" },
  tut: { title: "Így működik", s1t: "Keresd meg magad", s1: "Írd be az Epic Games neved a keresőbe, és máris látod az öléseidet, győzelmeidet és a K/D-det.", s2t: "Csatlakozz a ranglistához", s2: "A Ranglista oldalon a + gombbal felveheted magad a magyar toplistára.", s3t: "Küldj klipet", s3: "Mutasd meg a legjobb pillanataidat: küldd be a videód linkjét, és jóváhagyás után kikerül az oldalra.", s4t: "Barátkozz", s4: "Bármelyik profilon egy gombnyomással megnyithatod az Epic Gamest és bejelölheted a játékost." },
  feat: { stats: "Élő statisztika", statsD: "Ölések, meccsek, győzelmek, K/D módonként.", shop: "Napi bolt", shopD: "A mai Fortnite bolt minden skinje, áron.", map: "Aktuális térkép", mapD: "Minden helyszín a jelenlegi szezonban." },
  lb: { title: "Magyar ranglista", sub: "A legjobb magyar Fortnite játékosok győzelmek szerint.", join: "Csatlakozom", sort: "Rendezés", wins: "Győzelem", kills: "Ölés", matches: "Meccs", kd: "K/D", winRate: "Győzelmi arány", empty: "Még senki sincs a listán. Legyél te az első!", noStats: "nincs adat", noKey: "A statisztikák hamarosan érkeznek – az élő adatkapcsolat beállítás alatt áll.", joinTitle: "Felkerülök a ranglistára", joinDesc: "Add meg az Epic Games neved pontosan úgy, ahogy a játékban látszik.", name: "Epic név", submit: "Mehet", joined: "Felkerültél a ranglistára!", exists: "Ez a név már a listán van.", notFound: "Nem találtunk ilyen Epic nevet.", failed: "Valami hiba történt, próbáld újra.", addClip: "Klip küldése" },
  p: { level: "Szint", overall: "Összesítve", solo: "Szóló", duo: "Duó", squad: "Csapat", top10: "Top 10", hours: "Játékidő (óra)", addFriend: "Bejelölés Epic Gamesen", openEpic: "Epic Games megnyitása", epicProfile: "Epic profil", notFound: "Nem találtunk ilyen játékost.", private: "Ennek a játékosnak a statisztikái privátak. A játékban a Beállítások → Fiók és adatvédelem menüben lehet nyilvánossá tenni.", failed: "Most nem sikerült betölteni az adatokat. Próbáld újra később.", noKey: "Az élő statisztikák hamarosan elérhetők.", locker: "Skinek", lockerNote: "Az Epic Games nem teszi nyilvánossá a játékosok skin-gyűjteményét, ezért itt a mai bolt kínálatát mutatjuk.", copied: "Név kimásolva – illeszd be az Epic Games barátkeresőjébe!", back: "Vissza a ranglistához" },
  shop: { title: "Mai bolt", sub: "A Fortnite bolt mai kínálata, naponta frissül.", empty: "A bolt most nem érhető el.", search: "Keresés a boltban…" },
  map: { title: "Fortnite térkép", sub: "Az aktuális szezon térképe az összes nevezetes helyszínnel.", pois: "Helyszínek", empty: "A térkép most nem érhető el.", filter: "Helyszín keresése…" },
  clips: { title: "Klip beküldése", sub: "Montázs, egy brutális kill, egy TikTok videó – bármi lehet. Minden beküldést átnézünk, mielőtt kikerül.", epic: "Epic neved", ctitle: "Klip címe", url: "Videó linkje (YouTube, TikTok, Google Drive, Medal…)", note: "Megjegyzés (nem kötelező)", send: "Beküldés", sent: "Köszi! A klipedet megkaptuk, jóváhagyás után kikerül.", failed: "Nem sikerült elküldeni. Ellenőrizd a linket.", rules: "Csak saját felvételt küldj, és csak https:// kezdetű linket. Sértő tartalmat nem teszünk ki." },
  consent: { title: "Üdv a Ki a Jobb oldalon!", body: "Mielőtt továbbmész, fogadd el a Felhasználási feltételeket és az Adatvédelmi tájékoztatót. Megszámoljuk a látogatásokat anélkül, hogy azonosítanánk téged. Ha elfogadod, a kattintásokat is mérjük. Ez segít jobbá tenni az oldalt.", agree: "Elolvastam és elfogadom a", terms: "Felhasználási feltételeket", and: "és az", privacy: "Adatvédelmi tájékoztatót", reject: "Összes elutasítása", accept: "Összes elfogadása", settings: "Süti beállítások", necessary: "Szükséges", necessaryD: "Az oldal működéséhez kell, mindig be van kapcsolva.", analytics: "Statisztika, a Lovable biztosítja", analyticsD: "Megszámoljuk a látogatásokat anélkül, hogy azonosítanánk téged. Bekapcsolva a kattintásokat is mérjük.", save: "Mentés", gpc: "A böngésződ adatvédelmi jelzése érvényben van, ezért a mérés ki van kapcsolva." },
  footer: { tagline: "Rajongói oldal, nem kapcsolódik az Epic Gameshez.", terms: "Felhasználási feltételek", privacy: "Adatvédelem", cookies: "Süti beállítások", lang: "Nyelv" },
  set: { title: "Beállítások", sub: "Szabd testre az oldalt – minden a böngésződben marad.", lang: "Nyelv", langD: "Alapból a géped nyelvét használjuk.", me: "Saját Epic neved", meD: "Mentsd el, és a fejlécben egy gombbal eléred a profilod.", save: "Mentés", clear: "Törlés", saved: "Elmentve!", privacy: "Adatvédelem", privacyD: "Itt bármikor módosíthatod a süti beállításaidat.", epic: "Epic Games bejelentkezés", epicD: "Hamarosan: bejelentkezés Epic fiókkal, így nem kell beírnod a neved." },
  cos: { title: "Kozmetikumok", sub: "Böngészd a legújabb skineket, hátizsákokat, csákányokat és táncokat.", search: "Keresés név alapján…", all: "Mind", empty: "Nincs találat." },
  news: { title: "Hírek", sub: "A legfrissebb hivatalos Fortnite hírek.", empty: "Most nincsenek hírek." },
  set2: { data: "Mentett adatok", dataD: "Törli a nyelvválasztást és a süti döntést erről a gépről.", reset: "Mindent visszaállít", done: "Visszaállítva", soon: "Hamarosan" },
  ck: { kind: "Mit küldesz?", clip: "Klip", montage: "Montázs", tiktok: "TikTok", other: "Egyéb", detected: "Felismerve", preview: "Előnézet" },
  nf: { title: "Ez az oldal nem létezik", home: "Vissza a kezdőlapra" },
};

type Dict = typeof hu;

const en: Dict = {
  nav: { cosmetics: "Cosmetics", news: "News", more: "More", home: "Home", leaderboard: "Leaderboard", shop: "Shop", map: "Map", clips: "Clips", search: "Search player…", settings: "Settings" },
  hero: { badge: "Home of the Hungarian Fortnite community", title: "Who's better?", sub: "Check your stats, compete with the best Hungarian players, browse the shop and the map – all in one place.", cta: "Open leaderboard", search: "Enter your Epic name" },
  tut: { title: "How it works", s1t: "Find yourself", s1: "Type your Epic Games name into the search and see your kills, wins and K/D instantly.", s2t: "Join the leaderboard", s2: "On the Leaderboard page, use the + button to add yourself to the Hungarian ranking.", s3t: "Send a clip", s3: "Show your best moments: send a link to your video and it goes live after approval.", s4t: "Make friends", s4: "On any profile, open Epic Games with one tap and add the player." },
  feat: { stats: "Live stats", statsD: "Kills, matches, wins and K/D per mode.", shop: "Daily shop", shopD: "Every skin in today's Fortnite shop, with prices.", map: "Current map", mapD: "Every location this season." },
  lb: { title: "Hungarian leaderboard", sub: "The best Hungarian Fortnite players by wins.", join: "Join", sort: "Sort by", wins: "Wins", kills: "Kills", matches: "Matches", kd: "K/D", winRate: "Win rate", empty: "Nobody is on the list yet. Be the first!", noStats: "no data", noKey: "Stats are coming soon – the live data connection is being set up.", joinTitle: "Join the leaderboard", joinDesc: "Enter your Epic Games name exactly as it appears in game.", name: "Epic name", submit: "Go", joined: "You're on the leaderboard!", exists: "This name is already on the list.", notFound: "We couldn't find that Epic name.", failed: "Something went wrong, try again.", addClip: "Send clip" },
  p: { level: "Level", overall: "Overall", solo: "Solo", duo: "Duo", squad: "Squad", top10: "Top 10", hours: "Playtime (hours)", addFriend: "Add on Epic Games", openEpic: "Open Epic Games", epicProfile: "Epic profile", notFound: "We couldn't find that player.", private: "This player's stats are private. They can be made public in game under Settings → Account and Privacy.", failed: "Couldn't load the data right now. Try again later.", noKey: "Live stats are coming soon.", locker: "Skins", lockerNote: "Epic Games doesn't make players' skin collections public, so here's today's shop instead.", copied: "Name copied – paste it into the Epic Games friend search!", back: "Back to leaderboard" },
  shop: { title: "Today's shop", sub: "Today's Fortnite item shop, updated daily.", empty: "The shop is unavailable right now.", search: "Search the shop…" },
  map: { title: "Fortnite map", sub: "This season's map with every named location.", pois: "Locations", empty: "The map is unavailable right now.", filter: "Search locations…" },
  clips: { title: "Send a clip", sub: "A montage, a crazy kill, a TikTok – anything goes. We review every submission before it goes live.", epic: "Your Epic name", ctitle: "Clip title", url: "Video link (YouTube, TikTok, Google Drive, Medal…)", note: "Note (optional)", send: "Submit", sent: "Thanks! We got your clip; it goes live after approval.", failed: "Couldn't submit. Check the link.", rules: "Only send your own footage, with a link starting with https://. Offensive content won't be published." },
  consent: { title: "Welcome to Ki a Jobb!", body: "Before you continue, please accept the Terms of Use and the Privacy Policy. We count visits without identifying you. If you accept, we also measure clicks. This helps us improve the site.", agree: "I have read and accept the", terms: "Terms of Use", and: "and the", privacy: "Privacy Policy", reject: "Reject all", accept: "Accept all", settings: "Cookie settings", necessary: "Necessary", necessaryD: "Needed for the site to work, always on.", analytics: "Analytics, provided by Lovable", analyticsD: "We count visits without identifying you. When on, we also measure clicks.", save: "Save", gpc: "Your browser's privacy signal applies, so measuring is off." },
  footer: { tagline: "Fan site, not affiliated with Epic Games.", terms: "Terms of Use", privacy: "Privacy", cookies: "Cookie settings", lang: "Language" },
  set: { title: "Settings", sub: "Customize the site – everything stays in your browser.", lang: "Language", langD: "By default we use your computer's language.", me: "Your Epic name", meD: "Save it to reach your profile from the header in one click.", save: "Save", clear: "Clear", saved: "Saved!", privacy: "Privacy", privacyD: "Change your cookie choices any time here.", epic: "Epic Games sign-in", epicD: "Coming soon: sign in with your Epic account instead of typing your name." },
  cos: { title: "Cosmetics", sub: "Browse the newest skins, back blings, pickaxes and emotes.", search: "Search by name…", all: "All", empty: "No results." },
  news: { title: "News", sub: "The latest official Fortnite news.", empty: "No news right now." },
  set2: { data: "Saved data", dataD: "Clears your language choice and cookie decision on this device.", reset: "Reset everything", done: "Reset done", soon: "Coming soon" },
  ck: { kind: "What are you sending?", clip: "Clip", montage: "Montage", tiktok: "TikTok", other: "Other", detected: "Detected", preview: "Preview" },
  nf: { title: "This page doesn't exist", home: "Back home" },
};

const de: Dict = {
  nav: { cosmetics: "Kosmetik", news: "News", more: "Mehr", home: "Start", leaderboard: "Rangliste", shop: "Shop", map: "Karte", clips: "Clips", search: "Spieler suchen…", settings: "Einstellungen" },
  hero: { badge: "Die Heimat der ungarischen Fortnite-Community", title: "Wer ist besser?", sub: "Sieh dir deine Statistiken an, miss dich mit den besten Ungarn, stöbere im Shop und auf der Karte – alles an einem Ort.", cta: "Rangliste öffnen", search: "Epic-Namen eingeben" },
  tut: { title: "So funktioniert's", s1t: "Finde dich", s1: "Gib deinen Epic-Games-Namen ein und sieh sofort Kills, Siege und K/D.", s2t: "Tritt der Rangliste bei", s2: "Auf der Ranglisten-Seite trägst du dich mit dem +-Knopf ein.", s3t: "Schick einen Clip", s3: "Zeig deine besten Momente: Schick den Link zu deinem Video, nach Prüfung geht er online.", s4t: "Freunde finden", s4: "Öffne auf jedem Profil Epic Games mit einem Klick und füge den Spieler hinzu." },
  feat: { stats: "Live-Statistiken", statsD: "Kills, Matches, Siege und K/D pro Modus.", shop: "Täglicher Shop", shopD: "Jeder Skin im heutigen Shop, mit Preisen.", map: "Aktuelle Karte", mapD: "Alle Orte dieser Saison." },
  lb: { title: "Ungarische Rangliste", sub: "Die besten ungarischen Fortnite-Spieler nach Siegen.", join: "Beitreten", sort: "Sortieren", wins: "Siege", kills: "Kills", matches: "Matches", kd: "K/D", winRate: "Siegquote", empty: "Noch niemand auf der Liste. Sei der Erste!", noStats: "keine Daten", noKey: "Statistiken folgen bald – die Live-Verbindung wird eingerichtet.", joinTitle: "Der Rangliste beitreten", joinDesc: "Gib deinen Epic-Games-Namen genau wie im Spiel ein.", name: "Epic-Name", submit: "Los", joined: "Du bist auf der Rangliste!", exists: "Dieser Name ist schon auf der Liste.", notFound: "Diesen Epic-Namen gibt es nicht.", failed: "Etwas ist schiefgelaufen, versuch es erneut.", addClip: "Clip senden" },
  p: { level: "Stufe", overall: "Gesamt", solo: "Solo", duo: "Duo", squad: "Squad", top10: "Top 10", hours: "Spielzeit (Std.)", addFriend: "Auf Epic Games hinzufügen", openEpic: "Epic Games öffnen", epicProfile: "Epic-Profil", notFound: "Spieler nicht gefunden.", private: "Die Statistiken dieses Spielers sind privat. Im Spiel unter Einstellungen → Konto und Datenschutz kann man sie öffentlich machen.", failed: "Daten konnten nicht geladen werden. Versuch es später.", noKey: "Live-Statistiken folgen bald.", locker: "Skins", lockerNote: "Epic Games veröffentlicht die Skin-Sammlungen nicht, daher zeigen wir den heutigen Shop.", copied: "Name kopiert – füge ihn in die Epic-Freundessuche ein!", back: "Zurück zur Rangliste" },
  shop: { title: "Heutiger Shop", sub: "Der heutige Fortnite-Shop, täglich aktualisiert.", empty: "Der Shop ist gerade nicht verfügbar.", search: "Im Shop suchen…" },
  map: { title: "Fortnite-Karte", sub: "Die Karte dieser Saison mit allen Orten.", pois: "Orte", empty: "Die Karte ist gerade nicht verfügbar.", filter: "Orte suchen…" },
  clips: { title: "Clip einsenden", sub: "Montage, krasser Kill, TikTok – alles geht. Wir prüfen jede Einsendung.", epic: "Dein Epic-Name", ctitle: "Clip-Titel", url: "Video-Link (YouTube, TikTok, Google Drive, Medal…)", note: "Notiz (optional)", send: "Senden", sent: "Danke! Wir haben deinen Clip, nach Prüfung geht er online.", failed: "Senden fehlgeschlagen. Prüfe den Link.", rules: "Nur eigene Aufnahmen und nur Links mit https://. Beleidigende Inhalte veröffentlichen wir nicht." },
  consent: { title: "Willkommen bei Ki a Jobb!", body: "Bitte akzeptiere die Nutzungsbedingungen und die Datenschutzerklärung. Wir zählen Besuche, ohne dich zu identifizieren. Wenn du zustimmst, messen wir auch Klicks. Das hilft uns, die Seite zu verbessern.", agree: "Ich habe gelesen und akzeptiere die", terms: "Nutzungsbedingungen", and: "und die", privacy: "Datenschutzerklärung", reject: "Alle ablehnen", accept: "Alle akzeptieren", settings: "Cookie-Einstellungen", necessary: "Notwendig", necessaryD: "Für den Betrieb nötig, immer an.", analytics: "Statistik, bereitgestellt von Lovable", analyticsD: "Wir zählen Besuche, ohne dich zu identifizieren. Wenn an, messen wir auch Klicks.", save: "Speichern", gpc: "Das Datenschutzsignal deines Browsers gilt, daher ist die Messung aus." },
  footer: { tagline: "Fanseite, nicht mit Epic Games verbunden.", terms: "Nutzungsbedingungen", privacy: "Datenschutz", cookies: "Cookie-Einstellungen", lang: "Sprache" },
  set: { title: "Einstellungen", sub: "Pass die Seite an – alles bleibt in deinem Browser.", lang: "Sprache", langD: "Standardmäßig nutzen wir die Sprache deines Computers.", me: "Dein Epic-Name", meD: "Speichere ihn, um dein Profil mit einem Klick zu öffnen.", save: "Speichern", clear: "Löschen", saved: "Gespeichert!", privacy: "Datenschutz", privacyD: "Hier kannst du deine Cookie-Auswahl jederzeit ändern.", epic: "Epic-Games-Anmeldung", epicD: "Bald: Anmeldung mit deinem Epic-Konto statt Namen eintippen." },
  cos: { title: "Kosmetik", sub: "Stöbere in den neuesten Skins, Rücken-Accessoires, Spitzhacken und Emotes.", search: "Nach Namen suchen…", all: "Alle", empty: "Keine Treffer." },
  news: { title: "News", sub: "Die neuesten offiziellen Fortnite-News.", empty: "Gerade keine News." },
  set2: { data: "Gespeicherte Daten", dataD: "Löscht Sprachwahl und Cookie-Entscheidung auf diesem Gerät.", reset: "Alles zurücksetzen", done: "Zurückgesetzt", soon: "Demnächst" },
  ck: { kind: "Was sendest du?", clip: "Clip", montage: "Montage", tiktok: "TikTok", other: "Sonstiges", detected: "Erkannt", preview: "Vorschau" },
  nf: { title: "Diese Seite gibt es nicht", home: "Zur Startseite" },
};

const DICTS: Record<Lang, Dict> = { hu, en, de };
const KEY = "kiajobb_lang";

export function detectLang(languages: readonly string[]): Lang {
  for (const l of languages) {
    const code = l.toLowerCase().slice(0, 2);
    if (code === "hu" || code === "en" || code === "de") return code;
  }
  return "en";
}

const Ctx = createContext<{ lang: Lang; t: Dict; setLang: (l: Lang) => void }>({ lang: "hu", t: hu, setLang: () => {} });

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("hu");
  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    const l = saved === "hu" || saved === "en" || saved === "de" ? saved : detectLang(navigator.languages ?? [navigator.language]);
    setLangState(l);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const setLang = (l: Lang) => {
    localStorage.setItem(KEY, l);
    setLangState(l);
  };
  return <Ctx.Provider value={{ lang, t: DICTS[lang], setLang }}>{children}</Ctx.Provider>;
}

export const useI18n = () => useContext(Ctx);
