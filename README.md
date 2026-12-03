# Vonk ✦

Een spel voor twee, op één telefoon: om de beurt trek je een geheime opdracht om je partner blij te maken. Een aftakking van [Gelukspoor](https://gelukspoor.nl).

Live: **https://vonk.gelukspoor.nl** (onderdeel van [Gelukspoor](https://gelukspoor.nl))

## Spelregels
- 100 kaarten: 🟢 groen (thuis, kids op bed), 🟠 oranje (overdag samen, zonder kids), 🔴 rood (avond uit, oppas).
- Per persoon per ronde 20 groen, 20 oranje en 10 rood. Een nieuwe ronde start je via Meer.
- De opdracht is geheim. Je plant een dag; uitstellen mag één keer met één dag. Eén joker per maand om te ruilen.
- Na afloop geeft de ander 1 tot 5 sterren. Vonk leert per persoon (liefdestaal, interesses, kaart). Een 1 zet de kaart voor die persoon uit.

## Code (geen build, geen dependencies)
| Bestand | Wat |
|---|---|
| `cards.js` | kaarten (`kleur\|taal\|titel\|opdracht\|min\|budget\|nodig\|tags`). **Alleen onderaan toevoegen**: het nummer is de regelpositie. |
| `logic.js` | spelregels: quota, joker, uitstel, kaart trekken, statistiek |
| `engine.js` | profiel van de ontvanger → gewichten, leren van het cijfer |
| `vragenlijst.js` | vragen voor persoon A, B en samen; profiel |
| `store.js` | IndexedDB (`vonk`) |
| `app.js` / `app.html` | UI |

`npm test` draait de unit tests (Node 22), ook automatisch op GitHub Actions. Verhoog na elke wijziging `CACHE` in `sw.js` (`vonk-v2`, …).

### Eigen domein
Het bestand `CNAME` koppelt deze repo aan vonk.gelukspoor.nl. DNS (bij TransIP): CNAME-record `vonk` → `newspeedynl.github.io.`
