// Handleiding en spelregels, getoond in de app (Meer → Uitleg en spelregels). Vaste tekst, geen gebruikersdata.
import { QUOTA, JOKERS_PER_MAAND } from "./logic.js";

export const UITLEG = [
  { titel: "Wat is Vonk?", html: `<p>Vonk is een spel voor jullie twee, op één telefoon. Om de beurt trek je een geheime opdracht om je partner blij te maken. De ander weet niet wat er komt, alleen dát er iets komt.</p>
    <p>Na afloop geeft je partner een cijfer. Zo leert Vonk wat ieder van jullie het fijnst vindt.</p>` },
  { titel: "De spelregels", html: `<ul>
    <li>Ieder heeft per ronde <b>${QUOTA.G} groene</b>, <b>${QUOTA.O} oranje</b> en <b>${QUOTA.R} rode</b> kaarten.</li>
    <li>🟢 <b>Groen</b>: thuis, als de kinderen op bed liggen. 🟠 <b>Oranje</b>: overdag samen, zonder kinderen. 🔴 <b>Rood</b>: een avond uit, met oppas.</li>
    <li>Je opdracht is <b>geheim</b>. Alleen jij ziet hem.</li>
    <li>Je kiest zelf een dag. <b>Uitstellen mag één keer, met één dag.</b></li>
    <li>Je hebt <b>${JOKERS_PER_MAAND} joker per maand</b> om een geplande kaart te ruilen voor een andere van dezelfde kleur. Nog niet gepland? Dan kun je gratis een andere kaart trekken.</li>
    <li>Na afloop geeft de ander <b>1 tot 5 sterren</b>. Een 1 betekent: deze kaart nooit meer voor mij.</li></ul>` },
  { titel: "Beginnen", html: `<ol>
    <li>Persoon 1 vult de vragenlijst in: naam, hoe je je geliefd voelt (kies er 2), waar je blij van wordt, wat liever niet en hoe je tegenover verrassingen staat.</li>
    <li>Geef de telefoon door. Persoon 2 doet hetzelfde, zonder mee te kijken.</li>
    <li>Samen kies je nog hoeveel jullie per maand aan uitjes uitgeven. Dure kaarten komen dan minder vaak.</li></ol>` },
  { titel: "Een kaart trekken", html: `<ol>
    <li>Tik op <b>[naam] trekt een kaart</b> en kies een kleur. Het getal laat zien hoeveel je er deze ronde nog hebt.</li>
    <li>Zorg dat je partner niet meekijkt en tik op <b>laat zien</b>. Tik op de kaart om hem om te draaien.</li>
    <li>Kies een dag: vandaag, morgen of een datum tot 30 dagen vooruit. Past de kaart niet? Tik op <b>Andere kaart</b>.</li></ol>
    <p class="hint">Vonk kiest kaarten die passen bij je partner: de liefdestaal, de interesses en wat hij of zij liever niet wil. Kaarten die je al deed komen pas terug als de rest op is.</p>` },
  { titel: "Rustig beginnen", html: `<ul>
    <li><b>Eerste week:</b> alleen vertrouwde kaarten. Spannendere kaarten komen daarna.</li>
    <li><b>Grens-check:</b> jullie bekijken samen drie voorbeeldkaarten en zeggen allebei wat past. Het voorzichtigste antwoord telt. Opnieuw doen kan via Meer.</li>
    <li>Na 3 kaarten vraagt Vonk of het bij jullie past. Te makkelijk? Dan komt er eerder meer bij. Niet jullie ding? Dan kiezen jullie een ander soort kaart.</li>
    <li><b>Uitdaging:</b> af en toe vraagt Vonk of jullie zin hebben in een spannendere kaart. Krijgt die 4 of 5 sterren, dan komen zulke kaarten vaker.</li></ul>` },
  { titel: "Je opdracht doen", html: `<p>Onder <b>Geheime opdrachten</b> zie je van wie een opdracht is en wanneer, maar niet wat. Tik erop en bevestig wie je bent om hem te zien. Daar kun je:</p>
    <ul><li><b>Gedaan</b> tikken: geef de telefoon aan je partner voor het cijfer.</li>
    <li><b>Uitstellen</b> naar de volgende dag. Dat kan één keer per kaart.</li>
    <li>Je <b>joker</b> inzetten om de kaart te ruilen.</li></ul>
    <p>Is de geplande dag voorbij, dan staat er <b>te laat</b>. Er is geen straf, maar je partner ziet het wel.</p>` },
  { titel: "Rondes, eigen kaarten en inzicht", html: `<ul>
    <li>Zijn je kaarten van een kleur op, start dan via <b>Meer</b> een nieuwe ronde. Het logboek blijft.</li>
    <li>Voeg via <b>Meer</b> je eigen kaarten toe, met kleur en liefdestaal.</li>
    <li>Onder <b>Inzicht</b> zie je per persoon welke liefdestaal en welke kleur de hoogste cijfers krijgt, en de toppers.</li></ul>` },
  { titel: "Tips", html: `<ul>
    <li>Houd het geheim, ook als je iets moet regelen. De verrassing is de helft van het plezier.</li>
    <li>Klein is ook goed. Een briefje of een kop thee telt net zo goed als een avond uit.</li>
    <li>Plan rode kaarten op tijd: oppas en reservering kosten vaak een paar dagen.</li></ul>` },
  { titel: "Jullie gegevens", html: `<p>Alles staat alleen op deze telefoon. Er is geen account en niets gaat naar een server. Maak af en toe een <b>back-up</b> via Meer, zeker voordat je van telefoon wisselt.</p>` },
];
