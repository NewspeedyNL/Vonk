<p align="center"><img src="icons/icon-192.png" width="96" alt="Vonk-logo"></p>

# Vonk

Een spel voor twee, op één telefoon: om de beurt trek je een geheime opdracht om je partner blij te maken.

**Live: https://vonk.gelukspoor.nl** · Familie: [Gelukspoor](https://github.com/NewspeedyNL/gelukspoor) en [Slaap](https://github.com/NewspeedyNL/slaap)

## Spelregels
- 278 kaarten in drie kleuren (118 groen, 102 oranje, 58 rood): 🟢 **groen** (thuis, kids op bed), 🟠 **oranje** (overdag samen, zonder kids) en 🔴 **rood** (avond uit, met oppas).
- Per persoon per ronde 20 groen, 20 oranje en 10 rood. Een nieuwe ronde start je via Meer.
- De opdracht is **geheim**. Je plant een dag. Uitstellen mag **één keer, met één dag**.
- **Eén joker per maand** om een geplande kaart te ruilen. Nog niet gepland: gratis een andere kaart.
- **Rustig beginnen** (`kern/comfort.js`, `niveauVan` in `engine.js`): eerste week alleen vertrouwde kaarten (niveau 1); samen een grens-check met 3 voorbeeldkaarten (voorzichtigste antwoord telt); na 3 kaarten "Past dit bij jullie?"; daarna af en toe een uitdaging die bij 4-5 sterren het plafond verhoogt.
- Na afloop geeft de ander **1 tot 5 sterren**. Een 1 zet de kaart voor die persoon uit.

De volledige uitleg staat in de app (Meer → Uitleg en spelregels) en in `uitleg.js`.

## Onderzoek
De kaarten zijn gebaseerd op relatieonderzoek naar nieuwe dingen samen doen, dankbaarheid, op elkaar ingaan en goed nieuws vieren. Zie [ONDERZOEK.md](ONDERZOEK.md).

## Hoe het leert
Beide partners vullen op dezelfde telefoon een vragenlijst in: twee liefdestalen, interesses, wat liever niet en hoe ze tegenover verrassingen staan. Samen geven ze een budget op. Een kaart krijgt zijn gewicht van de **ontvanger**: de liefdestaal telt ×1,7 of ×1,4, een interesse ×1,4 en een "liever niet" maakt het gewicht 0. Elk cijfer past het gewicht aan voor die ontvanger, zowel per kaart als per kenmerk (kleur, liefdestaal, duur, tags).

## Privacy
Geen server, geen accounts, geen tracking. **Begin daarom op het apparaat waarmee je blijft werken**; overstappen kan met een back-up. Alles staat in IndexedDB op de telefoon (database `vonk`). De back-up is een JSON-bestand. De app herinnert je eraan als je laatste back-up ouder is dan 30 dagen.

## Code
Geen build-stap en geen dependencies.

| Bestand | Wat |
|---|---|
| `cards.js` | kaarten (`kleur\|taal\|titel\|opdracht\|min\|budget\|nodig\|tags`). **Alleen onderaan toevoegen**: het nummer is de regelpositie. Eigen kaarten krijgen nr ≥ 1001. |
| `logic.js` | spelregels: quota, joker, uitstel, kaart trekken, statistiek, back-up-herinnering |
| `engine.js` | profiel van de ontvanger → gewichten, leren van het cijfer |
| `vragenlijst.js` | vragen voor persoon A, persoon B en samen; profiel |
| `uitleg.js` | handleiding en spelregels in de app |
| `store.js` | IndexedDB |
| `app.js` / `app.html` | UI |

```bash
npm test   # unit tests (Node 22), draaien ook op GitHub Actions
```

Na elke wijziging: `npm run versie` (zie Onderhoud).

## Hosting
GitHub Pages vanaf `main` / `(root)`. Het bestand `CNAME` koppelt de repo aan vonk.gelukspoor.nl. De DNS staat bij TransIP: een CNAME-record `vonk` naar `newspeedynl.github.io.`

## Meedoen
Eenmansproject. Ideeën voor kaarten en feedback van stellen of relatiecoaches zijn welkom: open een issue of mail naar info@gelukspoor.nl.

## Voor professionals
Fysiotherapeuten, POH-GGZ, coaches, pedagogen en anderen mogen de apps en kaarten gratis met cliënten gebruiken, ook in een betaalde praktijk, en kaarten printen voor hun eigen cliënten. Verkopen of opnemen in een betaald product kan alleen in overleg. Uitleg: https://gelukspoor.nl/professionals.html

## Licentie
Code: MIT (`LICENSE`). Kaartteksten en uitleg: CC BY-NC-SA 4.0, met extra toestemming voor professionals om de kaarten met cliënten te gebruiken (`LICENSE-INHOUD.md`). Namen en logo's zijn niet vrijgegeven.

## Onderhoud en gedeelde kern
`kern/` is gelijk in Gelukspoor, Vonk en Slaap: kaartstijl en -interactie (`kaart.css`, `kaart.js`), basis-CSS (`basis.css`), IndexedDB (`store.js`), hulpfuncties (`util.js`), taalmotor (`i18n.js`, `taal-en.js`) en cache-versie (`swversie.mjs`). Gelukspoor heeft daarnaast `hulp.js` (crisisnummers per taal).
- Pas `kern/` alleen aan in `NewspeedyNL/gelukspoor` en kopieer het daarna naar Vonk en Slaap. Daar waarschuwt GitHub Actions (`kern-gelijk`) als een kopie afwijkt.
- Na elke wijziging: `npm run versie`. De cache-naam in `sw.js` wordt dan een hash van alle bestanden; `npm test` faalt als je het vergeet.
- Tests draaien bij elke push en maandelijks. Issues: sjablonen voor kaartideeën, feedback en fouten.

## Talen
Nederlands is de hoofdtaal. Onder Meer → Taal (en rechtsboven op de site) kies je English. Alleen de tekst op het scherm verandert: opslag (lokaal), layout en werking blijven gelijk. Vertalingen staan in `taal/en.js` (UI) en `taal/en-kaarten.js` (kaarten per nummer); de motor is `kern/i18n.js`. De test meldt kaarten zonder vertaling.
