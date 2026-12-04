import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { CARDS, KLEUREN, TALEN } from "../cards.js";
import { QUOTA, ander, plusDagen, resterend, jokersOver, magUitstellen, uitstellen, teLaat, kiesKaart, stats, validBackup } from "../logic.js";
import { deriveTags, gewicht, gewichten, verwerkCijfer } from "../engine.js";
import { VRAGEN, titel, volgende, antwoordFout, profiel } from "../vragenlijst.js";

const lees = (f) => readFileSync(new URL("../" + f, import.meta.url), "utf8");
const rngVast = (x) => () => x;

// ---------- kaarten ----------
test("kaarten: geldige velden, unieke titels, genoeg per kleur voor twee spelers", () => {
  const kl = new Set(KLEUREN.map((k) => k.id)), tl = new Set(TALEN.map((t) => t[0]));
  assert.equal(new Set(CARDS.map((c) => c.titel)).size, CARDS.length);
  CARDS.forEach((c, i) => {
    assert.equal(c.nr, i + 1);
    assert.ok(kl.has(c.kleur) && tl.has(c.taal), c.titel);
    assert.ok(c.min > 0 && c.budgetNiv >= 0 && c.budgetNiv <= 3, c.titel);
    assert.ok(c.opdracht.length > 20, c.titel);
  });
  for (const k of KLEUREN) assert.ok(CARDS.filter((c) => c.kleur === k.id).length >= 2 * QUOTA[k.id], k.id);
});

test("kaarten: minstens 250, en elke liefdestaal heeft er minstens 15", () => {
  assert.ok(CARDS.length >= 250, `${CARDS.length}`);
  for (const [t] of TALEN) assert.ok(CARDS.filter((c) => c.taal === t).length >= 15, t);
  for (const k of KLEUREN) for (const [t] of TALEN) assert.ok(CARDS.some((c) => c.kleur === k.id && c.taal === t), `${k.id}${t}`);
});

// ---------- spelregels ----------
test("resterend: logs van deze ronde en open kaarten tellen mee, per persoon", () => {
  const logs = [{ door: "A", kleur: "G", ronde: 1 }, { door: "A", kleur: "G", ronde: 2 }, { door: "B", kleur: "G", ronde: 2 }];
  const open = [{ door: "A", kleur: "G" }];
  assert.equal(resterend("A", "G", logs, open, 2), QUOTA.G - 2);
  assert.equal(resterend("A", "R", logs, open, 2), QUOTA.R);
  assert.equal(resterend("B", "G", logs, [], 1), QUOTA.G);
  const vol = Array.from({ length: 12 }, () => ({ door: "A", kleur: "R", ronde: 1 }));
  assert.equal(resterend("A", "R", vol, [], 1), 0);
});

test("joker: één per persoon per kalendermaand", () => {
  const nu = new Date(2026, 11, 15);
  assert.equal(jokersOver("A", [], nu), 1);
  const j = [{ door: "A", datum: new Date(2026, 11, 2).toISOString() }];
  assert.equal(jokersOver("A", j, nu), 0);
  assert.equal(jokersOver("B", j, nu), 1);
  assert.equal(jokersOver("A", j, new Date(2027, 0, 1)), 1);
});

test("uitstellen: één keer, met één dag", () => {
  const item = { gepland: "2026-12-31", uitgesteld: false };
  const u = uitstellen(item);
  assert.equal(u.gepland, "2027-01-01");
  assert.ok(!magUitstellen(u));
  assert.throws(() => uitstellen(u));
  assert.equal(item.gepland, "2026-12-31");
});

test("teLaat en plusDagen", () => {
  assert.equal(plusDagen("2026-02-28", 1), "2026-03-01");
  assert.ok(teLaat({ gepland: "2026-12-02" }, new Date(2026, 11, 3)));
  assert.ok(!teLaat({ gepland: "2026-12-03" }, new Date(2026, 11, 3, 23)));
  assert.equal(ander("A"), "B");
});

test("kiesKaart: juiste kleur, niet bezet, liefst nog niet gedaan", () => {
  const rood = CARDS.filter((c) => c.kleur === "R");
  const gedaan = rood.slice(1).map((c) => c.nr);
  for (const x of [0, 0.5, 0.99]) assert.equal(kiesKaart(CARDS, { kleur: "R", gedaan, rng: rngVast(x) }).nr, rood[0].nr);
  const bezet = rood.slice(0, -1).map((c) => c.nr);
  assert.equal(kiesKaart(CARDS, { kleur: "R", bezet, gedaan: rood.map((c) => c.nr), rng: rngVast(0.5) }).nr, rood.at(-1).nr);
  assert.equal(kiesKaart(CARDS, { kleur: "R", bezet: rood.map((c) => c.nr) }), null);
});

test("kiesKaart: gewicht 0 komt nooit", () => {
  const weights = Object.fromEntries(CARDS.map((c) => [c.nr, c.tags.includes("alcohol") ? 10 : 0]));
  for (const x of [0, 0.5, 0.99]) assert.ok(kiesKaart(CARDS, { kleur: "R", weights, rng: rngVast(x) }).tags.includes("alcohol"));
});

// ---------- engine ----------
test("gewicht: liefdestaal en interesses van de ontvanger tellen, 'liever niet' zet op 0", () => {
  const woorden = CARDS.find((c) => c.taal === "w" && !c.tags.length), tijd = CARDS.find((c) => c.taal === "t" && !c.tags.length);
  const ik = { talen: ["w", "a"], interesses: [], nooit: [] };
  assert.ok(gewicht(woorden, ik) > gewicht(tijd, ik));
  const dans = CARDS.find((c) => c.tags.includes("dansen"));
  assert.equal(gewicht(dans, { ...ik, nooit: ["dansen"] }), 0);
  const film = CARDS.find((c) => c.tags.includes("film"));
  assert.ok(gewicht(film, { ...ik, interesses: ["film"] }) > gewicht(film, ik));
});

test("gewicht: klein budget dempt dure kaarten, verrassingen volgen de ontvanger", () => {
  const duur = CARDS.find((c) => c.budgetNiv === 3);
  assert.ok(gewicht(duur, null, { budget: 0 }) < gewicht(duur, null, { budget: 3 }));
  const sp = CARDS.find((c) => deriveTags(c).has("spanning"));
  assert.ok(gewicht(sp, { verrassing: 1 }) < gewicht(sp, { verrassing: 5 }));
});

test("verwerkCijfer: 5 omhoog, 1 uitgezet, geleerde is per ontvanger", () => {
  const c = CARDS[0];
  const hoog = verwerkCijfer({}, c, 5);
  assert.ok(hoog.card[c.nr] > 1 && hoog.tag[`taal:${c.taal}`] > 1);
  const laag = verwerkCijfer({}, c, 1);
  assert.ok(laag.retired.includes(c.nr));
  assert.equal(gewichten([c], null, {}, laag)[c.nr], 0);
  assert.equal(gewichten([c], null, {}, {})[c.nr], 1);
});

// ---------- vragenlijst ----------
test("vragenlijst: eerst A, dan B, dan samen; profiel met twee personen", () => {
  let a = {}, volgorde = [];
  for (let q = volgende(a); q; q = volgende(a)) {
    volgorde.push(q.p);
    assert.ok(titel(q, a).length > 5);
    a[q.id] = q.type === "text" ? (q.p === "A" ? "Nico" : "Sam") : q.type === "multi" ? q.o.slice(0, q.min || 1).map((o) => o[0]) : q.o[0][0];
    assert.equal(antwoordFout(q, a[q.id]), null, q.id);
  }
  assert.equal(volgorde.join("").replace(/(.)\1+/g, "$1"), "ABS");
  const p = profiel(a);
  assert.equal(p.personen.A.naam, "Nico");
  assert.equal(p.personen.B.naam, "Sam");
  assert.equal(p.personen.A.talen.length, 2);
  assert.ok(titel(VRAGEN.find((q) => q.id === "B_talen"), a).startsWith("Sam"));
});

test("antwoordFout: naam verplicht, precies 2 talen", () => {
  const naam = VRAGEN.find((q) => q.id === "A_naam"), talen = VRAGEN.find((q) => q.id === "A_talen");
  assert.ok(antwoordFout(naam, " "));
  assert.ok(antwoordFout(talen, ["w"]));
  assert.ok(antwoordFout(talen, ["w", "t", "a"]));
  assert.equal(antwoordFout(talen, ["w", "t"]), null);
});

// ---------- inzicht en site ----------
test("stats: gemiddelde per liefdestaal voor de ontvanger", () => {
  const logs = [{ voor: "A", taal: "w", score: 5 }, { voor: "A", taal: "w", score: 3 }, { voor: "A", taal: "t", score: 2 }, { voor: "B", taal: "t", score: 5 }];
  assert.deepEqual(stats(logs, "A", "taal").map((s) => [s.k, s.gem]), [["w", 4], ["t", 2]]);
});

test("back-up: alleen Vonk-back-ups", () => {
  assert.ok(validBackup({ app: "vonk", logs: [] }));
  assert.ok(!validBackup({ app: "slaap", logs: [] }));
});

test("service worker en manifest: bestanden bestaan", () => {
  const sw = lees("sw.js");
  const files = JSON.parse(sw.match(/const FILES = (\[[^\]]*\])/)[1]);
  for (const f of files) if (f !== "./") assert.ok(existsSync(new URL("../" + f, import.meta.url)), f);
  for (const m of ["app.js", "store.js", "engine.js", "logic.js", "cards.js", "vragenlijst.js", "app.html"]) assert.ok(files.includes(m), m);
  assert.match(sw, /const CACHE = "vonk-[0-9a-z]+"/);
  const m = JSON.parse(lees("manifest.webmanifest"));
  assert.equal(m.name, "Vonk");
  for (const i of m.icons) assert.ok(existsSync(new URL("../" + i.src, import.meta.url)), i.src);
  assert.match(lees("store.js"), /DB_NAAM = "vonk"/);
  for (const f of ["app.html", "privacy.html", "app.js", "manifest.webmanifest"]) assert.ok(!/gelukspoor|slaap/i.test(lees(f).replaceAll("info@gelukspoor.nl", "")), f);
});

test("eigen domein: CNAME en link naar de familie", () => {
  assert.equal(lees("CNAME").trim(), "vonk.gelukspoor.nl");
  assert.match(lees("index.html"), /https:\/\/gelukspoor\.nl\//);
});

test("uitleg: secties met titel en tekst, en de app toont hem", async () => {
  const { UITLEG } = await import("../uitleg.js");
  assert.ok(UITLEG.length >= 6);
  for (const s of UITLEG) assert.ok(s.titel && s.html.length > 60, s.titel);
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  assert.match(app, /screenUitleg/);
  assert.match(app, /uitlegGezien/);
});

test("backupNodig: pas vanaf 5 regels, en na 30 dagen opnieuw", async () => {
  const { backupNodig } = await import("../logic.js");
  const nu = Date.parse("2026-12-03T12:00:00Z");
  assert.equal(backupNodig(4, null, nu), false);
  assert.equal(backupNodig(5, null, nu), true);
  assert.equal(backupNodig(9, "2026-11-20T12:00:00Z", nu), false);
  assert.equal(backupNodig(9, "2026-10-01T12:00:00Z", nu), true);
});

test("logo en iconen bestaan en staan in de pagina's", () => {
  for (const f of ["icons/logo.svg", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"]) assert.ok(existsSync(new URL("../" + f, import.meta.url)), f);
  for (const f of ["index.html", "app.html"]) assert.match(readFileSync(new URL("../" + f, import.meta.url), "utf8"), /apple-touch-icon\.png/);
  assert.match(readFileSync(new URL("../sw.js", import.meta.url), "utf8"), /"uitleg\.js"/);
});

test("uitleg noemt de echte spelregels", async () => {
  const { UITLEG } = await import("../uitleg.js");
  const tekst = UITLEG.map((s) => s.html).join(" ");
  assert.match(tekst, new RegExp(`${QUOTA.G} groene`));
  assert.match(tekst, new RegExp(`${QUOTA.R} rode`));
  assert.match(tekst, /één keer, met één dag/);
});
