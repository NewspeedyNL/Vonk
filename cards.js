// Kaarten voor Vonk. Eén regel per kaart:
// kleur|liefdestaal|titel|opdracht|minuten|budget 0-3|nodig|tags
// Kleur: G = thuis, kids op bed · O = overdag samen zonder kids · R = avond uit (oppas).
// Liefdestaal: w = lieve woorden · t = tijd samen · c = cadeautje · d = iets voor de ander doen · a = aanraking.
// Opdrachten zijn gericht aan wie de kaart trekt; "je partner" is de ander.
// LET OP: alleen onderaan toevoegen. Het kaartnummer is de regelpositie en staat in logboeken.
export const KLEUREN = [
  { id: "G", naam: "Groen", sub: "thuis, kids op bed", kleur: "#2E7D4F", icoon: "🟢" },
  { id: "O", naam: "Oranje", sub: "overdag samen, zonder kids", kleur: "#E8751A", icoon: "🟠" },
  { id: "R", naam: "Rood", sub: "avond uit, oppas geregeld", kleur: "#C0392B", icoon: "🔴" },
];
export const TALEN = [["w", "Lieve woorden"], ["t", "Tijd samen"], ["c", "Cadeautjes"], ["d", "Iets voor me doen"], ["a", "Aanraking"]];

const RAW = `
G|t|Kaarslichtdiner op de bank|Dek de salontafel met kaarsjes en een kleedje. Haal of maak iets lekkers en eet samen zonder tv of telefoon.|90|1|kaarsjes|eten
G|w|Liefdesbrief|Schrijf met de hand wat je aan je partner waardeert, een mooie herinnering en iets waar je naar uitkijkt. Leg de brief op het kussen.|30|0|papier, pen|
G|a|Voetmassage|Geef je partner een voetmassage van een kwartier met warme olie of crème, zonder dat er iets terug hoeft.|20|0|massageolie|
G|t|Fotoavond|Zoek 20 foto's van jullie samen, van vroeger tot nu. Kijk ze samen en vertel bij elke foto wat jij je herinnert.|60|0|telefoon of laptop|
G|t|Spelletjesavond voor twee|Kies een spel voor twee en speel een avond. Wie verliest, zet thee.|60|0|spel|spel
G|c|Favoriete snack|Haal ongemerkt de favoriete snack of drank van je partner in huis en serveer die vanavond met een briefje.|10|1|snack|eten
G|t|Thuisbioscoop|Kies een film die je partner al lang wil zien. Popcorn, dekens, licht uit, telefoons in een andere kamer.|120|0|film, popcorn|film
G|w|Twaalf vragen|Stel elkaar om de beurt 12 vragen uit de lijst "36 vragen om verliefd te worden". Zoek de lijst van tevoren op.|60|0|vragenlijst|
G|d|Klusje overnemen|Neem een klusje over waar je partner tegen opziet, zoals strijken, administratie of de afwas. Zeg het pas als het klaar is.|60|0|-|
G|a|Dansen in de woonkamer|Zet jullie nummer op en dans samen in de woonkamer. Licht gedimd.|10|0|muziek|dansen,muziek
G|t|Samen koken|Kook samen een gerecht dat jullie nog nooit maakten. Jij doet de boodschappen.|90|1|ingrediënten|koken
G|w|Drie complimenten|Geef vanavond drie oprechte, concrete complimenten. Niet over uiterlijk, maar over wie je partner is.|5|0|-|
G|t|Sterren kijken|Pak twee dekens en ga in de tuin of op het balkon liggen. Zoek sterrenbeelden met een app en praat over dromen.|45|0|dekens|natuur
G|t|Puzzelavond|Leg samen een puzzel met iets lekkers erbij.|120|1|puzzel|spel
G|w|Toekomstlijst|Maak samen een lijst van 10 dingen die jullie de komende 5 jaar samen willen doen. Hang hem op.|45|0|papier, pen|
G|a|Warm bad|Laat een bad vol lopen met kaarsjes en badschuim voor je partner. Jij ruimt daarna op.|45|0|badschuim, kaarsjes|
G|t|Blinde proeverij|Koop drie soorten van iets (chocolade, kaas of thee) en proef ze blind. Geef elk een cijfer.|45|1|3 soorten|eten
G|w|Voorlezen|Lees je partner een hoofdstuk of kort verhaal voor dat jij mooi vindt.|30|0|boek|lezen
G|t|Herinneringenpot|Schrijf elk 10 mooie herinneringen op briefjes. Doe ze in een pot en trek er om de beurt één.|45|0|pot, briefjes|
G|c|Playlist voor jou|Maak een playlist van 10 nummers die je aan je partner doen denken. Luister hem samen en vertel bij elk nummer waarom.|60|0|telefoon|muziek
G|t|Weekend plannen|Plan samen het perfecte weekend met z'n tweeën: waar, wat eten, wat doen? Schrijf het op.|30|0|-|reizen
G|t|Karaoke voor twee|Zing samen een paar nummers mee via YouTube. Hoe valser, hoe beter.|30|0|tv of laptop|zingen,muziek
G|d|Uitslapen|Regel dat je partner morgen mag uitslapen: jij doet de kinderen en het ontbijt.|10|0|-|
G|t|Quiz over jezelf|Schrijf 10 vragen over jezelf. Hoeveel weet je partner? Daarna andersom.|45|0|papier|spel
G|a|Hoofdmassage|Geef je partner een rustige hoofd- en nekmassage op de bank.|15|0|-|
G|t|Warm drankje bij kaarslicht|Maak het gezellig met kaarsjes en iets warms te drinken. Praat over de vraag: wat maakte je deze week blij?|45|1|-|
G|c|Zelfgemaakt cadeautje|Maak iets kleins voor je partner: een tekening, een kaart, een gedicht of een collage.|45|0|knutselspullen|creatief
G|t|Samen iets leren|Volg samen een online les van een halfuur: salsa, Italiaanse woordjes, tekenen of goochelen.|45|0|laptop|creatief
G|w|Hoe ik verliefd werd|Vertel je partner hoe jij verliefd werd. Met details die hij of zij misschien niet weet.|20|0|-|
G|t|Landenavond|Kies een land. Eet iets uit dat land, luister de muziek en kijk een korte reisvlog.|120|1|eten|eten,reizen
G|d|Verwenavond|Zet thee, leg een deken klaar, zet de favoriete serie aan en zorg dat je partner niets hoeft te doen.|60|0|-|film
G|t|Grote dromen|Vertel elkaar je 3 grootste dromen, ook de onrealistische. Vraag door: wat zou je dan voelen?|45|0|-|
G|a|Serie tegen elkaar aan|Kijk samen een aflevering van iets lichts, lekker tegen elkaar aan en zonder telefoon.|45|0|-|film
G|t|Dekenfort|Bouw van kussens en dekens een fort in de woonkamer en drink daar iets. Kinderachtig mag.|60|0|kussens, dekens|
G|w|Dankjewel-lijst|Schrijf 10 dingen op die je partner doet waar je nooit dankjewel voor zegt. Geef hem de lijst.|20|0|papier|
G|t|Portretwedstrijd|Teken elkaars portret in 5 minuten. Lach erom en hang de beste op.|20|0|papier, potlood|creatief
G|c|Lievelingseten bestellen|Bestel ongevraagd het lievelingseten van je partner. Tafel dekken, telefoon weg.|60|2|-|eten
G|t|Escape game thuis|Speel samen een escape room in een doos of een online escape game.|90|1|spel|spel
G|w|Voice memo|Neem een voice memo op die je partner morgen onderweg kan luisteren: lief, grappig of allebei.|10|0|telefoon|
G|t|Film van toen|Kijk de film die jullie keken toen jullie net samen waren, of een film over jullie favoriete plek.|120|0|film|film
O|t|Ontbijt buiten de deur|Ga samen ontbijten of brunchen op een plek waar jullie nog nooit waren.|90|1|-|eten
O|t|Wandeling met vragen|Maak een boswandeling en neem 5 vragen mee die je partner verrassen, zoals: waar was je als kind het gelukkigst?|120|0|wandelschoenen|natuur
O|t|Fietstocht met picknick|Fiets een rondje van 20 tot 30 km en neem een picknick mee.|240|1|fiets, picknick|fietsen,natuur,sport
O|t|Museum met een twist|Ga naar een museum en kies elk het kunstwerk dat het meest over jullie relatie zegt. Leg uit waarom.|180|2|museumkaart of kaartjes|cultuur
O|t|Terug naar het begin|Ga naar de plek van jullie eerste date of eerste kus en doe het nog eens.|120|1|-|
O|t|Samen sporten|Doe samen een proefles: boulderen, padel, yoga of spinning.|90|2|sportkleding|sport
O|c|Marktcadeau|Ga naar een markt. Jullie krijgen elk €10 om iets voor de ander te kopen. Pas thuis uitpakken.|120|1|€20|
O|t|Sauna|Ga samen een dagdeel naar een sauna of wellness.|240|3|badspullen|
O|t|Zonsopkomst|Sta vroeg op, ga naar een mooi punt en kijk samen naar de zonsopkomst, met koffie uit een thermoskan.|90|0|thermoskan|natuur
O|t|Workshop samen|Doe samen een workshop: pottenbakken, koken, cocktails maken of houtbewerken.|180|3|aanmelding|creatief,koken
O|t|Toerist in eigen stad|Bezoek je eigen stad als toerist: een stadswandeling, iets typisch eten en een selfie op de bekendste plek.|180|1|-|cultuur
O|c|Verrassingsuitje|Plan een uitje waarvan je partner alleen de vertrektijd en de kleding weet.|240|2|-|spanning
O|t|Toerrit|Maak een mooie rit door een gebied waar jullie nooit komen, met een stop voor koffie en taart.|180|1|auto of motor|reizen
O|t|Kano of sup|Huur een kano of sup en peddel samen een uurtje.|120|2|-|water,sport
O|t|Lelijkste cadeau|Ga naar een kringloopwinkel of rommelmarkt. Opdracht: vind het lelijkste cadeau voor de ander onder €3.|120|1|-|
O|t|Strandwandeling|Ga naar het strand of een meer, ook als het koud is. Wandel, eet iets warms en praat.|180|1|-|natuur
O|d|Samen een klus|Pak samen een klus aan die al lang ligt, zoals de tuin of een kast. Daarna samen lunchen.|180|1|-|
O|t|Lange lunch|Neem een lange lunch op een zonnig terras. Geen haast, geen lijstjes.|120|2|-|eten
O|t|Pretpark voor volwassenen|Ga samen naar een pretpark, trampolinepark of karting, zonder kinderen.|300|3|kaartjes|spanning,hoogte
O|t|Fotowandeling|Wandel samen en maak elk 10 foto's bij een thema: rood, liefde, iets ronds. Vergelijk ze thuis.|120|0|telefoon|foto,natuur
O|w|Briefje onderweg|Verstop een liefdesbriefje op een plek waar jullie gaan wandelen en leid je partner ernaartoe.|60|0|papier|
O|t|Dierentuin|Ga met z'n tweeën naar een dierentuin. Kies elk een dier dat bij de ander past.|240|2|kaartjes|dieren
O|t|Middagfilm|Ga overdag naar een film die jullie allebei willen zien, met popcorn en na afloop een drankje.|180|2|kaartjes|film
O|c|Boekhandel|Ga samen naar een boekhandel. Kies elk een boek voor de ander en lees er bij de koffie het eerste hoofdstuk van.|120|2|-|lezen
O|t|Geocachen|Zoek samen een paar geocaches in de buurt met de app. Avontuur in het klein.|120|0|telefoon|natuur,spel
O|t|Samen zwemmen|Ga samen naar een (buiten)zwembad of het meer en zwem een rondje. Daarna friet.|120|1|zwemspullen|water,sport
O|t|Proeflokaal|Bezoek een brouwerij, wijngaard, kaasboerderij of koffiebranderij met een rondleiding.|180|2|-|eten,alcohol
O|t|Boottocht|Maak een rondvaart of huur een sloepje voor een paar uur.|180|3|-|water
O|c|Pluktuin|Ga naar een pluktuin en pluk een boeket voor elkaar.|90|1|-|natuur
O|t|Klimbos|Ga samen naar een klimbos of klimhal.|180|2|-|hoogte,sport,spanning
O|t|Dagje andere stad|Ga naar een stad waar jullie nooit samen waren en dwaal rond zonder plan.|300|2|vervoer|reizen,cultuur
O|c|Verrassingspicknick|Neem een lunchpakket mee en eet op een mooie plek die jij hebt uitgezocht.|90|1|picknick|eten
O|t|Iets nieuws proberen|Doe samen iets wat geen van jullie ooit deed: boogschieten, golf, paardrijden of lasergamen.|120|2|-|sport,spanning
O|t|Toekomstlijst afvinken|Kies één ding van jullie wensenlijst en doe het vandaag.|240|2|-|
O|t|Chocomelk met uitzicht|Wandel naar een mooi uitzicht en drink daar warme chocomelk uit een thermoskan.|120|0|thermoskan|natuur
O|w|Complimentenwandeling|Maak een wandeling en noem bij elke bank of kruising iets wat je aan je partner waardeert.|60|0|-|natuur
O|c|Kringloopoutfit|Geef elkaar €15 en 30 minuten in een kringloopwinkel. Koop een outfit voor de ander en draag die bij een kop koffie.|120|1|€30|
O|t|Matinee|Ga naar een middagconcert, een theatervoorstelling of een open repetitie.|180|2|kaartjes|muziek,cultuur
O|t|Meezingrit|Maak een autorit met jullie favoriete muziek van vroeger keihard aan en zing mee.|90|0|auto|muziek,zingen
O|c|Plant voor ons|Ga samen naar een tuincentrum en kies een plant die jullie relatie voorstelt.|90|1|-|natuur
R|t|Verrassingsrestaurant|Reserveer bij een restaurant waar jullie nog nooit waren. Vertel pas onderweg waar het is.|180|3|reservering|eten,spanning
R|t|Cocktailbar|Ga naar een cocktailbar en bestel om de beurt voor de ander, zonder dat die mag kiezen.|150|2|-|alcohol,uitgaan
R|t|Comedy of theater|Ga samen naar een comedyshow of theatervoorstelling.|180|3|kaartjes|cultuur,uitgaan
R|t|Uit dansen|Ga samen dansen: een salsa-avond, een feest of een kroeg met muziek.|180|2|-|dansen,uitgaan,drukte
R|t|Concert|Ga samen naar een concert van een band die jullie allebei leuk vinden.|240|3|kaartjes|muziek,uitgaan,drukte
R|t|Lichtjes en dessert|Wandel 's avonds door de stad en eindig met een dessert op een terras.|120|1|-|eten
R|t|Pubquiz|Doe samen mee aan een pubquiz. Kies een teamnaam die alleen jullie snappen.|180|1|-|spel,uitgaan,drukte
R|t|Nachtje weg|Boek een hotel of B&B in de buurt voor één nacht, zonder kids.|720|3|oppas voor de nacht|reizen
R|t|Late film|Ga naar de late film en drink daarna nog iets om erover te praten.|210|2|kaartjes|film
R|t|Bowlen of poolen|Ga bowlen, poolen of darten. Wie wint, kiest het toetje.|150|2|-|spel,uitgaan
R|t|Verrassingsmenu|Ga uit eten met een verrassingsmenu of aan de chef's table.|210|3|reservering|eten
R|t|Sterrenwacht|Bezoek een publieksavond van een sterrenwacht of planetarium.|150|1|-|natuur,cultuur
R|t|Escape room|Doe samen een escape room. Teamwork in een uur.|120|2|reservering|spel,spanning
R|t|Uitzicht bij nacht|Rijd naar een plek met uitzicht over de lichtjes, neem warme chocomelk mee en blijf even zitten.|120|0|auto|reizen
R|t|Karaokebar|Ga naar een karaokebar en zing minstens één duet.|180|2|-|zingen,uitgaan,drukte,alcohol
R|t|Avondworkshop koken|Volg samen een avondworkshop koken, zoals sushi, pasta of Thais.|180|3|aanmelding|koken
R|t|Live muziek|Ga naar een café met live muziek en neem de tijd.|180|2|-|muziek,uitgaan
R|c|Eerste date opnieuw|Doe jullie eerste date zo precies mogelijk opnieuw, als het kan in dezelfde kleding.|180|2|-|
R|t|Avondsauna|Ga 's avonds naar een sauna of wellness met avondopenstelling.|210|3|badspullen|
R|d|Alles geregeld|Plan een avond waarvan je partner alleen weet: "trek iets leuks aan". Jij regelt alles, ook de oppas.|240|2|oppas|spanning
`;

export const CARDS = RAW.trim().split("\n").map((r, i) => {
  const [kleur, taal, titel, opdracht, min, bud, nodig, tags] = r.split("|");
  return { nr: i + 1, kleur, taal, titel, opdracht, min: +min, budgetNiv: +bud, nodig: nodig || "-", tags: tags ? tags.split(",") : [] };
});
