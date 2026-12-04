import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { CARDS } from "../cards.js";
import { niveauVan, gewichten, standaardPlafond } from "../engine.js";
const lees = (f) => readFileSync(new URL("../" + f, import.meta.url), "utf8");

test("niveau: elke kaart 1-3 en in elke kleur genoeg vertrouwde kaarten voor week 1", () => {
  for (const c of CARDS) assert.ok([1, 2, 3].includes(niveauVan(c)), c.titel);
  for (const k of ["G", "O", "R"]) assert.ok(CARDS.filter((c) => c.kleur === k && niveauVan(c) === 1).length >= 10, k);
  assert.ok(CARDS.some((c) => niveauVan(c) === 3));
  assert.ok(CARDS.filter((c) => c.tags?.includes("spanning")).every((c) => niveauVan(c) >= 2));
});

test("gewichten: kaarten boven het maximum krijgen 0", () => {
  const w = gewichten(CARDS, null, {}, {}, 1);
  assert.ok(CARDS.every((c) => (niveauVan(c) > 1 ? w[c.nr] === 0 : w[c.nr] > 0)));
});

test("standaardplafond: wie het minst van verrassingen houdt bepaalt", () => {
  assert.equal(standaardPlafond({ personen: { A: { verrassing: 5 }, B: { verrassing: 2 } } }), 1);
  assert.equal(standaardPlafond({ personen: { A: { verrassing: 5 }, B: { verrassing: 5 } } }), 3);
  assert.equal(standaardPlafond(null), 2);
});

test("app: grens-check samen, gratis andere kaart, uitdaging en back-up van comfort", () => {
  const app = lees("app.js");
  for (const re of [/combineerGrens\(antw\.A, antw\.B\)/, /id="wissel"/, /verwerkUitdaging\(/, /checkNodig\(/, /"comfort"\];/]) assert.match(app, re);
  assert.ok(lees("sw.js").includes('"kern/comfort.js"'));
});
