// Engine: wat past bij de ontvanger (de partner van wie trekt), en leren van zijn of haar cijfer. Pure functies.
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

export function deriveTags(card) {
  const t = new Set([`kleur:${card.kleur}`, `taal:${card.taal}`, `bud:${card.budgetNiv ?? 0}`]);
  const m = card.min ?? 60;
  t.add(m <= 30 ? "size:kort" : m <= 120 ? "size:mid" : "size:lang");
  for (const x of card.tags || []) t.add(x);
  return t;
}

/**
 * Gewicht van een kaart voor ontvanger `ik` ({ talen, interesses, nooit, verrassing }), met gezamenlijke instellingen `samen` ({ budget }).
 * learned = het geleerde van deze ontvanger.
 */
export function gewicht(card, ik, samen = {}, learned = {}) {
  if ((learned.retired || []).includes(card.nr)) return 0;
  const tags = deriveTags(card);
  let w = 1;
  if (ik) {
    for (const n of ik.nooit || []) if (tags.has(n)) return 0;
    const ti = (ik.talen || []).indexOf(card.taal);
    if (ti === 0) w *= 1.7; else if (ti === 1) w *= 1.4;
    if ((ik.interesses || []).some((i) => tags.has(i))) w *= 1.4;
    if ((ik.verrassing ?? 3) <= 2 && tags.has("spanning")) w *= 0.5;
    if ((ik.verrassing ?? 3) >= 4 && tags.has("spanning")) w *= 1.3;
  }
  const b = samen.budget ?? 2;
  if (b === 0) { if (tags.has("bud:3")) w *= 0.2; if (tags.has("bud:2")) w *= 0.5; }
  if (b === 1 && tags.has("bud:3")) w *= 0.5;
  for (const tg of tags) if (learned.tag?.[tg]) w *= learned.tag[tg];
  if (learned.card?.[card.nr]) w *= learned.card[card.nr];
  return clamp(Math.round(w * 1000) / 1000, 0, 10);
}

export const gewichten = (cards, ik, samen, learned) => Object.fromEntries(cards.map((c) => [c.nr, gewicht(c, ik, samen, learned)]));

/** Verwerk het cijfer (1-5) van de ontvanger. Geeft een nieuw learned-object terug. Een 1 zet de kaart uit voor deze ontvanger. */
export function verwerkCijfer(learned, card, score) {
  const L = { tag: { ...(learned.tag || {}) }, card: { ...(learned.card || {}) }, retired: [...(learned.retired || [])] };
  const u = clamp((score - 3) / 2, -1, 1);
  const tags = [...deriveTags(card)].filter((t) => !t.startsWith("bud:"));
  for (const t of tags) L.tag[t] = clamp(Math.round((L.tag[t] ?? 1) * Math.exp((0.4 * u) / tags.length) * 1000) / 1000, 0.3, 3);
  L.card[card.nr] = clamp(Math.round((L.card[card.nr] ?? 1) * Math.exp(0.5 * u) * 1000) / 1000, 0.15, 3);
  if (score <= 1 && !L.retired.includes(card.nr)) L.retired.push(card.nr);
  return L;
}
