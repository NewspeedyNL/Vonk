import { tel } from "./kern/teller.js";
import { doneerHtml } from "./kern/doneer.js";
import { taalKeuzeHtml, koppelTaalKeuze } from "./kern/i18n.js";
import { esc, lokaalHtml } from "./kern/util.js";
import { CARDS, KLEUREN, TALEN } from "./cards.js";
import { maakKaart } from "./kern/kaart.js";
import { gewichten, verwerkCijfer, niveauVan, standaardPlafond } from "./engine.js";
import { nieuwComfort, inComfortWeek, maxNiveau, grensNodig, verwerkGrens, grensUitstellen, combineerGrens, checkNodig, verwerkCheck, uitdagingMogelijk, antwoordAanbod, uitdagingGetrokken, uitdagingNiveau, verwerkUitdaging, kiesVoorbeelden, kiesAlternatieven, COMFORT_DAGEN } from "./kern/comfort.js";
import { DB, kvGet, kvSet } from "./store.js";
import { VRAGEN, titel, volgende, voortgang, antwoordFout, profiel as maakProfiel } from "./vragenlijst.js";
import { QUOTA, ander, isoDag, plusDagen, resterend, jokersOver, magUitstellen, uitstellen, teLaat, kiesKaart, stats, validBackup, backupNodig } from "./logic.js";
import { UITLEG } from "./uitleg.js";

// ---------- helpers ----------
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const K = Object.fromEntries(KLEUREN.map((k) => [k.id, k]));
const TAAL = Object.fromEntries(TALEN);
const fmtDag = (d) => new Date(d + "T12:00:00").toLocaleDateString("nl-NL", { weekday: "short", day: "numeric", month: "short" });
const getProfiel = () => kvGet("profiel", null);
const allCards = async () => [...CARDS, ...(await DB.all("custom"))];
const getOpen = () => kvGet("open", []);
const getRonde = () => kvGet("ronde", 1);
const getLearned = () => kvGet("learned", { A: {}, B: {} });
async function getComfort() {
  let c = await kvGet("comfort", null);
  if (!c) { c = nieuwComfort(new Date(), await DB.all("logs")); await kvSet("comfort", c); }
  return c;
}
const setComfort = (c) => kvSet("comfort", c);
let tab = "spel";
let bezig = false;
const eenmalig = async (fn) => { if (bezig) return; bezig = true; try { await fn(); } finally { bezig = false; } };
const naam = (p, x) => p?.personen?.[x]?.naam || x;
const sterren = (n) => "★".repeat(n) + "☆".repeat(5 - n);

function shell(html, { title = "Vonk", sub = "houd het vuurtje brandend", nav = true } = {}) {
  $("#app").innerHTML = `<header class="top"><img class="hlogo" src="icons/logo.svg" alt="">
    <h1>${esc(title)}</h1><p>${esc(sub)}</p></header><main class="fade">${html}</main>
    ${nav ? `<nav class="bottom">${[["spel", "🔥", "Spel"], ["logboek", "📔", "Logboek"], ["inzicht", "📈", "Inzicht"], ["meer", "⋯", "Meer"]]
      .map(([k, i, l]) => `<button data-tab="${k}" class="${tab === k ? "on" : ""}"><span>${i}</span>${l}</button>`).join("")}</nav>` : ""}`;
  $$("[data-tab]").forEach((b) => (b.onclick = () => { tab = b.dataset.tab; route(); }));
  scrollTo(0, 0);
}
const route = () => ({ spel: screenSpel, logboek: screenLogboek, inzicht: screenInzicht, meer: screenMeer })[tab]();

const REGELS = `<ul style="margin:6px 0;padding-left:20px">
  <li>Ieder heeft per ronde <b>${QUOTA.G} groene</b> (thuis, kids op bed), <b>${QUOTA.O} oranje</b> (overdag samen) en <b>${QUOTA.R} rode</b> kaarten (avond uit, oppas).</li>
  <li>Je kaart is geheim. Alleen jij ziet wat je gaat doen.</li>
  <li>Je kiest een dag. <b>Uitstellen mag één keer, met één dag.</b></li>
  <li><b>Eén joker per maand</b> om een kaart te ruilen.</li>
  <li>Na afloop geeft de ander een cijfer van 1 tot 5. Daar leert Vonk van. Een 1 betekent: deze kaart nooit meer voor mij.</li></ul>`;

// ---------- vragenlijst (A, dan B, dan samen) ----------
function screenWelkom() {
  shell(`${lokaalHtml({ app: "Vonk", wat: "jullie profielen, opdrachten en cijfers" })}<div class="panel"><b>Welkom bij Vonk</b><p>Een spel voor jullie twee, op één telefoon. Om de beurt trek je een geheime opdracht om de ander blij te maken.</p>${REGELS}
    <p class="hint">Eerst vullen jullie allebei een paar vragen in (±3 minuten). Alles blijft op deze telefoon.</p></div>
    <button class="btn gold" id="go">Beginnen</button>`, { nav: false });
  $("#go").onclick = () => screenVraag({}, []);
}

function screenVraag(a, hist) {
  const q = volgende(a);
  if (!q) return eenmalig(async () => { await kvSet("profiel", maakProfiel(a)); tel("vragenlijst-klaar"); tab = "spel"; grensNodig(await getComfort()) ? screenGrens() : route(); });
  if (q.id === "B_naam" && !a._wissel) {
    shell(`<div class="center"><div style="font-size:54px">📱➡️</div><p><b>Klaar, ${esc(a.A_naam)}!</b></p><p>Geef de telefoon aan je partner. Niet meekijken bij elkaars antwoorden.</p></div>
      <button class="btn gold" id="ok">Ik ben de partner, verder</button>`, { title: "Wisselen", sub: "nu de ander", nav: false });
    $("#ok").onclick = () => screenVraag({ ...a, _wissel: true }, hist);
    return;
  }
  const v = voortgang(a); const sel = new Set(Array.isArray(a[q.id]) ? a[q.id] : []);
  const verder = (val) => { const f = antwoordFout(q, val); if (f) return alert(f); screenVraag({ ...a, [q.id]: val }, [...hist, q.id]); };
  shell(`<div class="panel"><div class="hint">Vraag ${v.klaar + 1} van ${v.totaal}</div><b>${esc(titel(q, a))}</b>
    ${q.type === "text" ? `<input type="text" id="txt" autocomplete="given-name" style="margin-top:10px"><button class="btn" id="verder">Verder</button>`
      : `<div class="opts" style="flex-direction:column">${q.o.map(([val, l]) => `<button data-v='${JSON.stringify(val)}'>${esc(l)}</button>`).join("")}</div>
      ${q.type === "multi" ? `<button class="btn" id="verder">Verder</button>` : ""}`}</div>
    ${hist.length ? `<button class="btn ghost" id="terug">‹ Vorige vraag</button>` : ""}`,
  { title: q.p === "S" ? "Samen" : q.p === "A" ? "Persoon 1" : "Persoon 2", sub: "even kennismaken", nav: false });
  $$("[data-v]").forEach((b) => {
    const val = JSON.parse(b.dataset.v); b.classList.toggle("on", sel.has(val));
    b.onclick = () => {
      if (q.type !== "multi") return verder(val);
      if (sel.has(val)) sel.delete(val); else { if (q.max && sel.size >= q.max) return; sel.add(val); }
      b.classList.toggle("on", sel.has(val));
    };
  });
  if ($("#verder")) $("#verder").onclick = () => verder(q.type === "text" ? $("#txt").value.trim() : [...sel]);
  if ($("#terug")) $("#terug").onclick = () => { const b = { ...a }; delete b[hist.at(-1)]; if (hist.at(-1) === "B_naam") delete b._wissel; screenVraag(b, hist.slice(0, -1)); };
}

// ---------- spel ----------
async function screenSpel() {
  const p = await getProfiel(); if (!p) return screenWelkom();
  const [logs, open, ronde, jokers, banners] = [await DB.all("logs"), await getOpen(), await getRonde(), await kvGet("jokers", []), await bannersHtml()];
  const comfortHtml = await comfortPanels(p, logs);
  shell(banners + comfortHtml + ["A", "B"].map((x) => `<div class="panel"><b>${esc(naam(p, x))}</b> <span class="hint">trekt voor ${esc(naam(p, ander(x)))}</span>
      <div class="opts">${KLEUREN.map((k) => `<span class="chip" style="color:${k.kleur};border-color:${k.kleur}55">${k.icoon} nog ${resterend(x, k.id, logs, open, ronde)}/${QUOTA[k.id]}</span>`).join("")}
        <span class="chip" style="color:var(--grey);border-color:#ddd">🃏 joker: ${jokersOver(x, jokers)}</span></div>
      <button class="btn gold" data-trek="${x}">🔥 ${esc(naam(p, x))} trekt een kaart</button></div>`).join("") +
    (open.length ? `<div class="panel"><b>Geheime opdrachten</b>${open.sort((a, b) => a.gepland.localeCompare(b.gepland)).map((o) => `<div class="log" data-open="${o.id}" style="margin-top:10px">
        <div class="dot" style="background:${K[o.kleur].kleur}22">${K[o.kleur].icoon}</div>
        <div><b>Van ${esc(naam(p, o.door))}</b><div class="d">${fmtDag(o.gepland)}${o.uitgesteld ? " · uitgesteld" : ""}${teLaat(o) ? " · <b class='down'>te laat</b>" : ""}</div></div><span class="delta">›</span></div>`).join("")}</div>` : ""),
  { sub: `ronde ${ronde}` });
  bindBanners(); bindComfort();
  $$("[data-trek]").forEach((b) => (b.onclick = () => screenKleur(b.dataset.trek)));
  $$("[data-open]").forEach((b) => (b.onclick = () => screenWieBenJij(open.find((o) => o.id === b.dataset.open))));
}

async function screenKleur(door) {
  const [p, logs, open, ronde] = [await getProfiel(), await DB.all("logs"), await getOpen(), await getRonde()];
  shell(KLEUREN.map((k) => { const n = resterend(door, k.id, logs, open, ronde);
    return `<button class="cat" data-k="${k.id}" ${n ? "" : "disabled"} style="width:100%;margin:8px 0;background:linear-gradient(150deg,${k.kleur},${k.kleur}cc);opacity:${n ? 1 : 0.4}">
      <span class="ic">${k.icoon}</span><span class="cnt">nog ${n}</span><b>${k.naam}</b><small>${k.sub}</small></button>`; }).join("") +
    `<button class="btn ghost" id="terug">Terug</button>`, { title: naam(p, door), sub: "welke kleur?", nav: false });
  $$("[data-k]").forEach((b) => (b.onclick = () => screenNietKijken(door, b.dataset.k)));
  $("#terug").onclick = route;
}

async function screenNietKijken(door, kleur, joker = null) {
  const p = await getProfiel();
  shell(`<div class="center"><div style="font-size:54px">🙈</div><p><b>Alleen voor ${esc(naam(p, door))}</b></p><p>Zorg dat ${esc(naam(p, ander(door)))} niet meekijkt.</p></div>
    <button class="btn gold" id="ok">Ik ben ${esc(naam(p, door))}, laat zien</button><button class="btn ghost" id="terug">Terug</button>`, { title: "Geheim", sub: K[kleur].naam, nav: false });
  $("#ok").onclick = () => trek(door, kleur, joker);
  $("#terug").onclick = route;
}

/** joker = { vervangt: open-item, skip: [nrs] } bij ruilen. */
async function trek(door, kleur, joker = null) {
  const [p, logs, open, learned, cards] = [await getProfiel(), await DB.all("logs"), await getOpen(), await getLearned(), await allCards()];
  const ontvanger = ander(door); const comfort = await getComfort(); const sp = standaardPlafond(p);
  const opts = { kleur, gedaan: logs.filter((l) => l.door === door).map((l) => l.nr), bezet: open.map((o) => o.nr), skip: joker?.skip || [] };
  const un = uitdagingNiveau(comfort, sp);
  if (un) {
    const w = gewichten(cards, p.personen[ontvanger], p.samen, learned[ontvanger], un);
    for (const k of cards) if (niveauVan(k) !== un) w[k.nr] = 0;
    const u = kiesKaart(cards, { ...opts, weights: w });
    if (u) return showCard(u, door, { ...(joker || {}), uitdaging: un });
  }
  const weights = gewichten(cards, p.personen[ontvanger], p.samen, learned[ontvanger], maxNiveau(comfort, new Date(), sp));
  const c = kiesKaart(cards, { ...opts, weights });
  if (!c) { alert(inComfortWeek(comfort) ? "In de eerste week zijn er geen kaarten meer in deze kleur. Kies een andere kleur." : "Geen kaart meer beschikbaar in deze kleur."); return route(); }
  showCard(c, door, joker);
}

const kaartHtml = (c, extra = "") => { const k = K[c.kleur];
  return `<div class="stage"><div class="flip" id="flip" data-icoon="${k.icoon}">
    <div class="face back" style="background:linear-gradient(160deg,${k.kleur},#2a0a14)"><div style="font-size:38px;color:#FFE7A3">✦</div><div class="logo">Vonk</div><div class="tap">${k.icoon} ${k.naam}</div><div class="tap">tik om te openen</div></div>
    <div class="face frontf"><div class="hd" style="background:${k.kleur}"><small>${k.icoon} ${k.naam} · ${esc(TAAL[c.taal])} · #${c.nr}</small><h2>${esc(c.titel)}</h2></div>
      <div class="bd">${esc(c.opdracht)}${extra}</div>
      <div class="chips">${[c.min >= 120 ? `${Math.round(c.min / 60)} uur` : `${c.min} min`, ["gratis", "tot €25", "tot €75", "€75+"][c.budgetNiv], "nodig: " + c.nodig].map((t) => `<span class="chip" style="color:${k.kleur};border-color:${k.kleur}55">${esc(t)}</span>`).join("")}</div></div></div></div>`; };

async function showCard(c, door, joker) {
  const vandaag = isoDag(new Date());
  shell(`${kaartHtml(c)}<div id="acts" style="visibility:hidden"><div class="panel"><b>Wanneer ga je dit doen?</b>
      <div class="opts"><button data-d="${vandaag}">Vandaag</button><button data-d="${plusDagen(vandaag, 1)}">Morgen</button></div>
      <label class="l">Of kies een dag</label><input type="date" id="dag" min="${vandaag}" max="${plusDagen(vandaag, 30)}" style="width:100%;padding:12px;border:1.5px solid #ddd;border-radius:12px;font:15px system-ui"></div>
    ${joker?.uitdaging ? `<div class="panel hint">⚡ Uitdaging: deze kaart is spannender dan jullie gewend zijn.</div>` : ""}
    <button class="btn ghost" id="wissel">🔄 Andere kaart (nog niet gepland, kost geen joker)</button></div>`,
  { title: "Jouw opdracht", sub: "geheim", nav: false });
  maakKaart($("#flip"), { onOpen: () => ($("#acts").style.visibility = "visible") });
  const plan = (dag) => eenmalig(async () => {
    if (!dag) return;
    const item = { id: "o" + Date.now(), nr: c.nr, kleur: c.kleur, door, gepland: dag, uitgesteld: false, getrokken: new Date().toISOString(), ...(joker?.uitdaging ? { uitdaging: joker.uitdaging } : {}) };
    if (joker?.uitdaging) await setComfort(uitdagingGetrokken(await getComfort()));
    const open = (await getOpen()).filter((o) => o.id !== joker?.vervangt?.id);
    await kvSet("open", [...open, item]);
    shell(`<div class="center"><div style="font-size:54px">🔥</div><p>Gepland op <b>${fmtDag(dag)}</b>. Mondje dicht!</p></div><button class="btn gold" id="ok">Klaar</button>`, { title: "Gepland", sub: K[c.kleur].naam, nav: false });
    $("#ok").onclick = () => { tab = "spel"; route(); };
  });
  $$("[data-d]").forEach((b) => (b.onclick = () => plan(b.dataset.d)));
  $("#dag").onchange = (e) => plan(e.target.value);
  $("#wissel").onclick = () => trek(door, c.kleur, { vervangt: joker?.vervangt, skip: [...(joker?.skip || []), c.nr] });
}

// ---------- comfortzone ----------
const NIV_ANTW = [["ja", "✅ Ja"], ["later", "🤔 Later"], ["nee", "❌ Nee"]];
const miniKaart = (c, extra = "") => { const k = K[c.kleur];
  return `<div class="panel" style="border-left:6px solid ${k.kleur}"><small class="d">${k.icoon} ${k.naam} · ${esc(TAAL[c.taal] || "")}</small><br><b>${esc(c.titel)}</b>
    <p style="margin:6px 0">${esc(c.opdracht)}</p>${extra}</div>`; };

/** Grens-check samen: drie voorbeeldkaarten, allebei zeggen of het past. Het voorzichtigste antwoord telt. */
async function screenGrens() {
  const p = await getProfiel(); if (!p) return route();
  const cards = await allCards();
  const w = Object.fromEntries(cards.map((c) => [c.nr, Math.min(...["A", "B"].map((x) => gewichten([c], p.personen[x], p.samen, {})[c.nr]))]));
  const vb = kiesVoorbeelden(cards, niveauVan, { weights: w });
  const antw = { A: { 1: "ja" }, B: { 1: "ja" } };
  const render = () => {
    shell(`<div class="panel"><b>Wat past bij jullie?</b><p class="hint" style="margin:6px 0">Bekijk samen drie voorbeelden: vertrouwd, wat spannender en bijzonder.
      <b>Deze hoeven jullie niet te doen.</b> Zo weet Vonk hoe ver kaarten mogen gaan. Het voorzichtigste antwoord telt. De eerste week krijgen jullie hoe dan ook vertrouwde kaarten.</p></div>
      ${vb.map((c, i) => (!c ? "" : i === 0 ? miniKaart(c, `<div class="hint">🌱 Vertrouwd: zo zien de eerste kaarten eruit.</div>`) : miniKaart(c, ["A", "B"].map((x) =>
        `<b style="display:block;margin-top:8px">${esc(naam(p, x))}: zou je dit willen?</b><div class="opts">${NIV_ANTW.map(([v, l]) =>
        `<button data-p="${x}" data-n="${i + 1}" data-a="${v}" class="${antw[x][i + 1] === v ? "on" : ""}">${l}</button>`).join("")}</div>`).join("")))).join("")}
      <button class="btn gold" id="ok">Klaar</button><button class="btn ghost" id="later">Nu niet, later vragen</button>`, { title: "Grens-check", sub: "samen, 1 minuut", nav: false });
    $$("[data-p]").forEach((b) => (b.onclick = () => { const y = scrollY; antw[b.dataset.p][b.dataset.n] = b.dataset.a; render(); scrollTo(0, y); }));
    $("#ok").onclick = () => eenmalig(async () => {
      if (vb.some((c, i) => c && i > 0 && (!antw.A[i + 1] || !antw.B[i + 1]))) return alert("Geef allebei bij elk voorbeeld een antwoord.");
      await setComfort(verwerkGrens(await getComfort(), combineerGrens(antw.A, antw.B))); tab = "spel"; route();
    });
    $("#later").onclick = () => eenmalig(async () => { await setComfort(grensUitstellen(await getComfort())); tab = "spel"; route(); });
  };
  render();
}

/** "Niet ons ding": drie voorbeelden met een andere liefdestaal. Wat jullie kiezen, komt vaker (voor allebei). */
async function screenAlternatieven() {
  const [p, cards, logs, comfort] = [await getProfiel(), await allCards(), await DB.all("logs"), await getComfort()];
  const alt = kiesAlternatieven(cards.filter((c) => c.nr < 1000), niveauVan, (c) => c.taal, { vermijd: logs.map((l) => l.taal), max: maxNiveau(comfort, new Date(), standaardPlafond(p)) });
  shell(`<div class="panel"><b>Dan iets anders</b><p class="hint" style="margin:6px 0">Welke spreekt jullie aan? Dat soort kaarten komt daarna vaker. Het blijft een verrassing wie wat trekt.</p></div>
    ${alt.map((c, i) => miniKaart(c, `<button class="btn ghost" data-alt="${i}" style="margin-top:8px">Meer zoals deze</button>`)).join("")}
    <button class="btn ghost" id="terug">Geen van deze</button>`, { title: "Andere soort", sub: "samen kiezen", nav: false });
  $$("[data-alt]").forEach((b) => (b.onclick = () => eenmalig(async () => {
    const c = alt[+b.dataset.alt]; const L = await getLearned(); const t = `taal:${c.taal}`;
    for (const x of ["A", "B"]) { const l = L[x] || {}; L[x] = { ...l, tag: { ...(l.tag || {}), [t]: Math.min(3, Math.round((l.tag?.[t] ?? 1) * 1.3 * 1000) / 1000) } }; }
    await kvSet("learned", L); tab = "spel"; route();
  })));
  $("#terug").onclick = route;
}

async function comfortPanels(p, logs) {
  const c = await getComfort(); const sp = standaardPlafond(p);
  if (grensNodig(c)) return `<div class="panel" style="border-left:6px solid var(--gold)"><b>Grens-check samen (1 minuut)</b>
    <p class="hint" style="margin:6px 0">Bekijk samen drie voorbeeldkaarten en zeg allebei wat past. Zo gaat Vonk nooit verder dan jullie willen.</p><button class="btn ghost" id="c-grens">Doe de grens-check</button></div>`;
  if (checkNodig(c, logs.length)) return `<div class="panel" style="border-left:6px solid var(--gold)"><b>Past dit bij jullie?</b>
    <p class="hint" style="margin:6px 0">Jullie deden ${logs.length} kaarten. Hoe bevalt het tot nu toe?</p>
    <div class="opts"><button data-chk="ja">👍 Ja, ga zo door</button><button data-chk="makkelijk">🚀 Te makkelijk</button><button data-chk="niet">🙅 Niet ons ding</button></div></div>`;
  if (uitdagingMogelijk(c, new Date(), sp)) return `<div class="panel" style="border-left:6px solid var(--gold)"><b>Zin in een uitdaging?</b>
    <p class="hint" style="margin:6px 0">Zeggen jullie allebei ja? Dan is de volgende kaart die iemand trekt iets spannender. Bevalt hij (4 of 5 sterren), dan komen zulke kaarten vaker.</p>
    <div class="opts"><button data-uit="1">⚡ Allebei ja</button><button data-uit="0">Nu even niet</button></div></div>`;
  if (c.uitdagingOpen) return `<div class="panel hint">⚡ De volgende kaart is een uitdaging.</div>`;
  if (inComfortWeek(c)) { const d = Math.max(1, Math.ceil(COMFORT_DAGEN - (Date.now() - new Date(c.start)) / 864e5));
    return `<div class="panel hint">🌱 Jullie eerste week: vertrouwde kaarten. Over ${d} dag${d === 1 ? "" : "en"} komt er meer bij.</div>`; }
  return "";
}
function bindComfort() {
  if ($("#c-grens")) $("#c-grens").onclick = screenGrens;
  $$("[data-chk]").forEach((b) => (b.onclick = () => eenmalig(async () => {
    await setComfort(verwerkCheck(await getComfort(), b.dataset.chk));
    b.dataset.chk === "niet" ? screenAlternatieven() : route();
  })));
  $$("[data-uit]").forEach((b) => (b.onclick = () => eenmalig(async () => { await setComfort(antwoordAanbod(await getComfort(), b.dataset.uit === "1")); route(); })));
}

// ---------- open opdracht ----------
async function screenWieBenJij(o) {
  const p = await getProfiel();
  shell(`<div class="center"><div style="font-size:54px">🤫</div><p>Deze opdracht is van <b>${esc(naam(p, o.door))}</b>.</p></div>
    <button class="btn gold" id="ok">Ik ben ${esc(naam(p, o.door))}</button><button class="btn ghost" id="terug">Terug</button>`, { title: "Geheim", sub: fmtDag(o.gepland), nav: false });
  $("#ok").onclick = () => screenOpen(o);
  $("#terug").onclick = route;
}

async function screenOpen(o) {
  const [p, jokers] = [await getProfiel(), await kvGet("jokers", [])];
  const c = (await allCards()).find((k) => k.nr === o.nr);
  if (!c) { alert("Deze kaart bestaat niet meer."); await kvSet("open", (await getOpen()).filter((x) => x.id !== o.id)); return route(); }
  shell(`${kaartHtml(c, `<p class="hint" style="margin-top:10px">Gepland: ${fmtDag(o.gepland)}${o.uitgesteld ? " (al uitgesteld)" : ""}${teLaat(o) ? " · te laat!" : ""}</p>`)}
    <button class="btn gold" id="klaar">Gedaan! Nu ${esc(naam(p, ander(o.door)))} een cijfer laten geven</button>
    ${magUitstellen(o) ? `<button class="btn ghost" id="uitstel">Uitstellen naar ${fmtDag(plusDagen(o.gepland, 1))} (kan één keer)</button>` : ""}
    ${jokersOver(o.door, jokers) ? `<button class="btn ghost" id="joker">🃏 Joker: ruil deze kaart</button>` : ""}
    <button class="btn ghost" id="terug">Terug</button>`, { title: "Jouw opdracht", sub: K[o.kleur].naam, nav: false });
  maakKaart($("#flip"), { open: true });
  $("#terug").onclick = route;
  $("#klaar").onclick = () => screenCijfer(o, c);
  if ($("#uitstel")) $("#uitstel").onclick = () => eenmalig(async () => {
    const open = await getOpen(); await kvSet("open", open.map((x) => (x.id === o.id ? uitstellen(x) : x))); route();
  });
  if ($("#joker")) $("#joker").onclick = () => eenmalig(async () => {
    if (!confirm("Je joker van deze maand inzetten en deze kaart ruilen?")) return;
    await kvSet("jokers", [...jokers, { door: o.door, datum: new Date().toISOString(), nr: o.nr }]);
    trek(o.door, o.kleur, { vervangt: o, skip: [o.nr] });
  });
}

async function screenCijfer(o, c) {
  const p = await getProfiel(); const voor = ander(o.door);
  let score = null;
  const render = () => {
    shell(`<div class="panel"><p>${esc(naam(p, voor))}, dit deed ${esc(naam(p, o.door))} voor je:</p><b>${esc(c.titel)}</b></div>
      <div class="panel"><b>Hoeveel sterren?</b><div class="scores">${[1, 2, 3, 4, 5].map((n) => `<button data-s="${n}" class="${score === n ? "on" : ""}">${n}</button>`).join("")}</div>
        <div class="hint">${score ? sterren(score) : "1 = niets voor mij · 5 = geweldig"}</div></div>
      <div class="panel"><b>Wil je iets terugzeggen?</b><textarea id="not" placeholder="Dank je, want..."></textarea></div>
      <button class="btn gold" id="ok">Opslaan</button><button class="btn ghost" id="terug">Terug</button>`, { title: "Cijfer", sub: `door ${naam(p, voor)}`, nav: false });
    $$("[data-s]").forEach((b) => (b.onclick = () => { const t = $("#not").value; score = +b.dataset.s; render(); $("#not").value = t; }));
    $("#terug").onclick = () => screenOpen(o);
    $("#ok").onclick = () => eenmalig(async () => {
      if (!score) return alert("Geef eerst een cijfer.");
      tel("kaart-klaar"); await DB.put("logs", { nr: c.nr, kleur: c.kleur, taal: c.taal, titel: c.titel, door: o.door, voor, score, notitie: $("#not").value.trim(),
        gepland: o.gepland, uitgesteld: o.uitgesteld, datum: new Date().toISOString(), ronde: await getRonde() });
      const L = await getLearned(); L[voor] = verwerkCijfer(L[voor] || {}, c, score); await kvSet("learned", L);
      if (o.uitdaging) await setComfort(verwerkUitdaging(await getComfort(), o.uitdaging, score >= 4, new Date(), standaardPlafond(p)));
      await kvSet("open", (await getOpen()).filter((x) => x.id !== o.id));
      shell(`<div class="center"><div style="font-size:54px">${score >= 4 ? "❤️‍🔥" : score >= 3 ? "🔥" : "🕯️"}</div><div class="big">${sterren(score)}</div>
        <p>${score <= 1 ? "Deze kaart komt niet meer terug." : "Vonk onthoudt wat werkt."}</p></div><button class="btn gold" id="ok2">Klaar</button>`, { title: "Opgeslagen", sub: c.titel, nav: false });
      $("#ok2").onclick = () => { tab = "spel"; route(); };
    });
  };
  render();
}

// ---------- logboek en inzicht ----------
async function screenLogboek() {
  const [p, logs] = [await getProfiel(), (await DB.all("logs")).sort((x, y) => y.datum.localeCompare(x.datum))];
  shell(logs.length ? logs.map((l) => `<div class="panel log" data-log="${l.id}"><div class="dot" style="background:${K[l.kleur].kleur}22">${K[l.kleur].icoon}</div>
      <div><b>${esc(l.titel)}</b><div class="d">${new Date(l.datum).toLocaleDateString("nl-NL", { day: "numeric", month: "short", year: "numeric" })} · ${esc(naam(p, l.door))} → ${esc(naam(p, l.voor))} · ${sterren(l.score)}</div>
      ${l.notitie ? `<div class="d" style="white-space:pre-wrap">"${esc(l.notitie)}"</div>` : ""}</div></div>`).join("")
    : `<div class="panel hint">Nog leeg. Trek je eerste kaart.</div>`, { title: "Logboek", sub: `${logs.length} vonken` });
  $$("[data-log]").forEach((b) => (b.onclick = async () => { if (confirm("Deze vonk uit het logboek verwijderen?")) { await DB.del("logs", +b.dataset.log); route(); } }));
}

async function screenInzicht() {
  const [p, logs] = [await getProfiel(), await DB.all("logs")];
  if (!p) return screenWelkom();
  shell(["A", "B"].map((x) => {
    const taal = stats(logs, x, "taal"), kleur = stats(logs, x, "kleur"), mijn = logs.filter((l) => l.voor === x);
    const top = [...mijn].sort((a, b) => b.score - a.score).slice(0, 3);
    return `<div class="panel"><b>Waar ${esc(naam(p, x))} blij van wordt</b>
      <p class="d">Zelf gekozen: ${(p.personen[x].talen || []).map((t) => esc(TAAL[t])).join(" en ") || "-"}</p>
      ${mijn.length ? `<p class="d">${mijn.length} keer verrast · gemiddeld ${(mijn.reduce((a, l) => a + l.score, 0) / mijn.length).toFixed(1)} ★</p>
        ${taal.map((s) => `<div class="d">${esc(TAAL[s.k])}: ${s.gem} ★ <span class="hint">(${s.n}x)</span></div>`).join("")}
        ${kleur.map((s) => `<div class="d">${K[s.k].icoon} ${K[s.k].naam}: ${s.gem} ★</div>`).join("")}
        ${top.length ? `<p style="margin:8px 0 4px"><b>Toppers</b></p>${top.map((l) => `<div class="d">${esc(l.titel)} ${sterren(l.score)}</div>`).join("")}` : ""}`
      : `<p class="hint">Nog geen cijfers.</p>`}</div>`;
  }).join(""), { title: "Inzicht", sub: "wat werkt bij wie" });
}

// ---------- uitleg en herinneringen ----------
function screenUitleg() {
  shell(UITLEG.map((s, i) => `<details class="panel"${i === 0 ? " open" : ""}><summary>${s.titel}</summary>${s.html}</details>`).join("") +
    `<button class="btn gold" id="uitleg-ok">Begrepen</button>`, { title: "Uitleg", sub: "zo werkt het", nav: false });
  $("#uitleg-ok").onclick = async () => { await kvSet("uitlegGezien", true); route(); };
}
async function bannersHtml() {
  const [gezien, logs, laatste] = [await kvGet("uitlegGezien", false), await DB.all("logs"), await kvGet("laatsteBackup", null)];
  return (gezien ? "" : `<div class="panel" style="border-left:6px solid var(--gold)"><b>Nieuw hier?</b><p class="hint" style="margin:6px 0">Lees in 2 minuten hoe het werkt.</p><button class="btn ghost" id="b-uitleg">Uitleg lezen</button></div>`)
    + (backupNodig(logs.length, laatste) ? `<div class="panel" style="border-left:6px solid var(--gold)"><b>Tijd voor een back-up</b><p class="hint" style="margin:6px 0">${laatste ? "Je laatste back-up is meer dan een maand oud." : "Je hebt nog geen back-up."} Alles staat alleen op deze telefoon.</p><button class="btn ghost" id="b-backup">Back-up downloaden</button></div>` : "");
}
function bindBanners() {
  if ($("#b-uitleg")) $("#b-uitleg").onclick = screenUitleg;
  if ($("#b-backup")) $("#b-backup").onclick = async () => { await exportBackup(); route(); };
}

// ---------- meer ----------
async function screenMeer() {
  const [ronde, open, custom] = [await getRonde(), await getOpen(), await DB.all("custom")];
  const nieuw = { kleur: "G", taal: "t" };
  shell(`<div class="panel" style="display:flex;justify-content:space-between;align-items:center"><b>🌐 Taal</b>${taalKeuzeHtml()}</div><button class="btn" id="uitleg">📖 Uitleg en spelregels</button>
    <div class="panel"><b>Ronde ${ronde}</b><p class="hint">Een nieuwe ronde zet de tellers weer op ${QUOTA.G}/${QUOTA.O}/${QUOTA.R}. Het logboek blijft.${open.length ? " Open opdrachten blijven staan." : ""}</p>
      <button class="btn ghost" id="ronde">Nieuwe ronde starten</button></div>
    <div class="panel"><b>💛 Eigen kaart</b><p class="hint" style="margin:4px 0">Let op: je partner kan eigen kaarten hier zien.</p>
      <label class="l">Titel</label><input type="text" id="t"><label class="l">Opdracht</label><textarea id="o"></textarea>
      <label class="l">Kleur</label><div class="opts">${KLEUREN.map((k) => `<button data-kl="${k.id}" class="${k.id === nieuw.kleur ? "on" : ""}">${k.icoon} ${k.naam}</button>`).join("")}</div>
      <label class="l">Liefdestaal</label><div class="opts">${TALEN.map(([id, l]) => `<button data-tl="${id}" class="${id === nieuw.taal ? "on" : ""}">${esc(l)}</button>`).join("")}</div>
      <label class="l">Minuten</label><input type="text" id="mi" inputmode="numeric" value="30">
      <button class="btn gold" id="add">Toevoegen</button>
      ${custom.map((c) => `<div class="log" style="margin-top:10px"><div class="dot" style="background:${K[c.kleur].kleur}22">${K[c.kleur].icoon}</div><div><b>${esc(c.titel)}</b><div class="d">${esc(TAAL[c.taal])}</div></div>
        <button class="btn ghost small delta" data-delc="${c.nr}">✕</button></div>`).join("")}</div>
    <button class="btn ghost" id="vragen">Vragenlijst opnieuw invullen</button>
    <button class="btn ghost" id="grens">Grens-check opnieuw doen</button>
    <div class="panel"><b>Back-up</b><div class="hint">Alles staat alleen op deze telefoon.</div>
      <button class="btn ghost" id="exp">⬇️ Back-up downloaden</button>
      <label class="btn ghost" style="text-align:center">⬆️ Back-up terugzetten<input id="imp" type="file" accept="application/json" hidden></label></div>
    <button class="btn ghost" id="reset" style="color:#C62828">Geleerde voorkeuren wissen</button>
    ${doneerHtml((await DB.all("logs")).length)}`, { title: "Meer", sub: "regels en beheer" });
  koppelTaalKeuze(); $("#uitleg").onclick = screenUitleg;
  $$("[data-kl]").forEach((b) => (b.onclick = () => { nieuw.kleur = b.dataset.kl; $$("[data-kl]").forEach((x) => x.classList.toggle("on", x === b)); }));
  $$("[data-tl]").forEach((b) => (b.onclick = () => { nieuw.taal = b.dataset.tl; $$("[data-tl]").forEach((x) => x.classList.toggle("on", x === b)); }));
  $("#add").onclick = async () => {
    const t = $("#t").value.trim(), o = $("#o").value.trim(), mi = +$("#mi").value;
    if (!t || !o) return alert("Vul titel en opdracht in.");
    if (!(mi > 0)) return alert("Vul het aantal minuten in.");
    const nr = Math.max(1000, ...custom.map((c) => c.nr)) + 1;
    await DB.put("custom", { nr, kleur: nieuw.kleur, taal: nieuw.taal, titel: t, opdracht: o, min: mi, budgetNiv: 0, nodig: "-", tags: [] }); route();
  };
  $$("[data-delc]").forEach((b) => (b.onclick = async () => { if (confirm("Eigen kaart verwijderen?")) { await DB.del("custom", +b.dataset.delc); route(); } }));
  $("#ronde").onclick = async () => { if (confirm(`Ronde ${ronde + 1} starten?`)) { await kvSet("ronde", ronde + 1); tab = "spel"; route(); } };
  $("#vragen").onclick = () => { if (confirm("Vragenlijst opnieuw? Logboek en geleerde voorkeuren blijven.")) screenVraag({}, []); };
  $("#grens").onclick = screenGrens;
  $("#exp").onclick = exportBackup;
  $("#imp").onchange = (e) => importBackup(e.target.files[0]);
  $("#reset").onclick = async () => { if (confirm("Alles wat Vonk geleerd heeft wissen? Het logboek blijft.")) { await kvSet("learned", { A: {}, B: {} }); route(); } };
}

const KV = ["profiel", "learned", "open", "ronde", "jokers", "comfort"];
async function exportBackup() {
  const data = { app: "vonk", versie: 1, datum: new Date().toISOString(), logs: await DB.all("logs"), custom: await DB.all("custom") };
  for (const k of KV) data[k] = await kvGet(k, null);
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: "application/json" }));
  a.download = `vonk-backup-${new Date().toISOString().slice(0, 10)}.json`; a.click();
  await kvSet("laatsteBackup", new Date().toISOString());
}
async function importBackup(file) {
  try {
    const data = JSON.parse(await file.text());
    if (!validBackup(data)) throw new Error("geen Vonk-back-up");
    if (!confirm(`Back-up met ${data.logs.length} vonken terugzetten? Huidige gegevens worden vervangen.`)) return;
    await DB.clear("logs"); await DB.clear("custom");
    for (const l of data.logs) await DB.put("logs", l);
    for (const c of data.custom || []) await DB.put("custom", c);
    for (const k of KV) if (data[k] != null) await kvSet(k, data[k]);
    alert("Back-up teruggezet."); route();
  } catch (e) { alert("Terugzetten mislukt: " + e.message); }
}

if (matchMedia("(pointer:coarse)").matches && screen.width && innerWidth > screen.width * 1.3) document.documentElement.style.zoom = (innerWidth / screen.width).toFixed(3);
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
navigator.storage?.persist?.();
route();
