// Vragenlijst voor twee op één telefoon: eerst persoon A, dan persoon B, dan samen.
import { TALEN } from "./cards.js";

const INTERESSES = [["eten", "Lekker eten"], ["koken", "Koken"], ["natuur", "Natuur en wandelen"], ["film", "Films en series"], ["muziek", "Muziek"],
  ["spel", "Spelletjes en quiz"], ["cultuur", "Museum en theater"], ["sport", "Sporten"], ["creatief", "Creatief bezig zijn"], ["reizen", "Reizen en ritjes"],
  ["lezen", "Lezen"], ["dieren", "Dieren"], ["foto", "Fotografie"], ["fietsen", "Fietsen"]];
const NOOIT = [["spanning", "Grote verrassingen"], ["sport", "Sport"], ["drukte", "Drukte en grote groepen"], ["dansen", "Dansen"], ["zingen", "Zingen"],
  ["hoogte", "Hoogtes"], ["water", "Water en zwemmen"], ["alcohol", "Alcohol"], ["niets", "Alles mag"]];

const naamVan = (a, p) => String(a[`${p}_naam`] || (p === "A" ? "persoon 1" : "persoon 2")).trim();
const persoon = (p) => [
  { id: `${p}_naam`, p, t: () => (p === "A" ? "Hoe heet jij?" : "En hoe heet jij?"), type: "text" },
  { id: `${p}_talen`, p, t: (a) => `${naamVan(a, p)}, waar voel jij je het meest geliefd door? Kies er 2.`, type: "multi", max: 2, min: 2, o: TALEN },
  { id: `${p}_interesses`, p, t: (a) => `${naamVan(a, p)}, waar word jij blij van? (meerdere mogelijk)`, type: "multi", o: INTERESSES },
  { id: `${p}_nooit`, p, t: (a) => `${naamVan(a, p)}, wat liever niet? (meerdere mogelijk)`, type: "multi", o: NOOIT },
  { id: `${p}_verrassing`, p, t: (a) => `${naamVan(a, p)}, hoe sta je tegenover verrassingen?`, type: "choice",
    o: [[1, "Liever niet, ik wil weten wat er komt"], [2, "Kleine verrassingen zijn leuk"], [3, "Prima"], [4, "Leuk!"], [5, "Hoe groter, hoe beter"]] },
];

export const VRAGEN = [
  ...persoon("A"), ...persoon("B"),
  { id: "budget", p: "S", t: () => "Hoeveel geven jullie samen per maand uit aan uitjes?", type: "choice", o: [[0, "Bijna niets"], [1, "Tot €50"], [2, "€50-150"], [3, "Meer"]] },
];

export const titel = (q, a) => q.t(a);
export const volgende = (a) => VRAGEN.find((q) => !(q.id in a)) || null;
export const voortgang = (a) => ({ klaar: VRAGEN.filter((q) => q.id in a).length, totaal: VRAGEN.length });

/** Controleer een antwoord. Geeft een foutmelding of null. */
export function antwoordFout(q, v) {
  if (q.type === "text") return String(v || "").trim() ? null : "Vul je naam in.";
  if (q.type === "multi") {
    if (!Array.isArray(v) || !v.length) return "Kies minstens één optie.";
    if (q.min && v.length < q.min) return `Kies er ${q.min}.`;
    if (q.max && v.length > q.max) return `Kies er maximaal ${q.max}.`;
  }
  return null;
}

export function profiel(a, datum = new Date().toISOString()) {
  const p = (x) => ({
    naam: naamVan(a, x), talen: a[`${x}_talen`] || [], interesses: a[`${x}_interesses`] || [],
    nooit: (a[`${x}_nooit`] || []).filter((n) => n !== "niets"), verrassing: Number(a[`${x}_verrassing`] ?? 3),
  });
  return { app: "vonk", type: "profiel", versie: 1, datum, personen: { A: p("A"), B: p("B") }, samen: { budget: Number(a.budget ?? 2) } };
}
