// Spelregels en pure logica, zonder DOM. Getest met node --test.

/** Kaarten per persoon per ronde. */
export const QUOTA = { G: 20, O: 20, R: 10 };
export const JOKERS_PER_MAAND = 1;
export const ander = (p) => (p === "A" ? "B" : "A");

export const isoDag = (d) => { const x = new Date(d); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };
export const plusDagen = (dag, n) => { const d = new Date(dag + "T12:00:00"); d.setDate(d.getDate() + n); return isoDag(d); };

/** Hoeveel kaarten van deze kleur mag deze persoon nog trekken in de huidige ronde. Open kaarten tellen mee. */
export function resterend(door, kleur, logs, open, ronde) {
  const n = logs.filter((l) => l.door === door && l.kleur === kleur && (l.ronde ?? 1) === ronde).length + open.filter((o) => o.door === door && o.kleur === kleur).length;
  return Math.max(0, QUOTA[kleur] - n);
}

/** Jokers die deze persoon deze kalendermaand nog heeft. */
export function jokersOver(door, jokers, now = new Date()) {
  const maand = isoDag(now).slice(0, 7);
  return Math.max(0, JOKERS_PER_MAAND - jokers.filter((j) => j.door === door && isoDag(j.datum).slice(0, 7) === maand).length);
}

/** Uitstellen mag één keer, met één dag. */
export const magUitstellen = (item) => !item.uitgesteld;
export function uitstellen(item) {
  if (!magUitstellen(item)) throw new Error("Deze kaart is al een keer uitgesteld.");
  return { ...item, gepland: plusDagen(item.gepland, 1), uitgesteld: true };
}
export const teLaat = (item, now = new Date()) => isoDag(now) > item.gepland;

/**
 * Trek een kaart van een kleur. Voorkeur: nog niet door deze persoon gedaan. Kaarten die open staan (bij wie dan ook) en overgeslagen kaarten doen niet mee.
 */
export function kiesKaart(cards, { kleur, weights = null, gedaan = [], bezet = [], skip = [], rng = Math.random } = {}) {
  const w = (c) => (weights ? weights[c.nr] ?? 1 : 1);
  const uit = new Set([...bezet, ...skip]), dn = new Set(gedaan);
  const pool = cards.filter((c) => c.kleur === kleur && !uit.has(c.nr) && w(c) > 0);
  const vers = pool.filter((c) => !dn.has(c.nr));
  const fit = vers.length ? vers : pool;
  if (!fit.length) return null;
  const ws = fit.map(w);
  let r = rng() * ws.reduce((a, b) => a + b, 0);
  for (let i = 0; i < fit.length; i++) { r -= ws[i]; if (r < 0) return fit[i]; }
  return fit[fit.length - 1];
}

/** Gemiddeld cijfer per groep (bijv. "taal" of "kleur") dat een persoon kreeg. Beste eerst. */
export function stats(logs, voor, veld) {
  const by = {};
  for (const l of logs) if (l.voor === voor && l.score != null) (by[l[veld]] ??= []).push(l.score);
  return Object.entries(by).map(([k, s]) => ({ k, n: s.length, gem: Math.round((s.reduce((a, b) => a + b, 0) / s.length) * 10) / 10 })).sort((a, b) => b.gem - a.gem || b.n - a.n);
}

export function validBackup(obj) {
  return !!obj && obj.app === "vonk" && Array.isArray(obj.logs);
}

/** Back-up-herinnering: vanaf 5 logboekregels, als er nog nooit of meer dan `dagen` geleden een back-up is gemaakt. */
export function backupNodig(aantalLogs, laatste, now = Date.now(), dagen = 30) {
  if (aantalLogs < 5) return false;
  return !laatste || now - new Date(laatste).getTime() > dagen * 864e5;
}
