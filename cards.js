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
G|w|Goed-nieuws-avond|Vraag je partner naar het beste moment van deze week. Reageer enthousiast, vraag door en vier het met iets lekkers.|30|0|-|gesprek
G|w|Dankjewel met waarom|Bedank je partner voor iets concreets van deze week en zeg erbij wat het over hem of haar zegt: "Dat was zo attent van je."|5|0|-|dank
G|a|Zes-seconden-kus|Geef je partner vanavond een kus van minstens zes seconden. Zonder reden en zonder haast.|1|0|-|
G|t|Twintig minuten echt praten|Ga zitten zonder telefoon en praat 20 minuten over hoe het met jullie gaat, niet over planning of de kinderen.|20|0|-|gesprek
G|t|Kaartenhuis|Bouw samen het hoogste kaartenhuis dat lukt. Wie hem laat vallen, schenkt in.|30|0|speelkaarten|spel,nieuw
G|t|Blind natekenen|Beschrijf een tekening die alleen jij ziet. Je partner tekent hem na zonder te kijken. Daarna wisselen.|30|0|papier, pen|creatief,spel
G|c|Bewaardoosje|Maak een doosje met kleine herinneringen aan jullie samen: kaartjes, tickets en foto's. Geef het vanavond.|60|0|doosje|creatief
G|w|Brief voor over tien jaar|Schrijf samen een brief aan jullie zelf over tien jaar. Wat hopen jullie dan te zien? Verstop hem goed.|45|0|papier, envelop|
G|t|Wereldkaart van dromen|Pak een (online) wereldkaart en zet elk drie stippen waar je samen ooit heen wilt. Vertel waarom.|30|0|kaart of laptop|reizen
G|a|Handmassage|Geef je partner een rustige handmassage met crème, vinger voor vinger.|15|0|handcrème|
G|d|Lunch voor morgen|Maak stiekem de lunch van je partner voor morgen klaar, met een briefje erin.|15|0|-|eten
G|t|Nieuwe dans leren|Leer samen via een filmpje de basispassen van een dans die jullie nog niet kennen.|30|0|laptop|dansen,nieuw
G|t|Leer mij jouw spel|Leer de ander een spel dat jij goed kent, of leer samen een nieuw spel zoals backgammon of go.|60|0|spel|spel,nieuw
G|w|Wat ik van je leerde|Vertel je partner drie dingen die je van hem of haar hebt geleerd sinds jullie samen zijn.|15|0|-|gesprek,dank
G|t|Mini-filmfestival|Kijk twee kortfilms online en kies samen een winnaar met een zelfverzonnen prijs.|60|0|laptop|film,nieuw
G|c|Zelfgebakken|Bak iets wat je partner lekker vindt, ook als het mislukt. Het gaat om de moeite.|60|1|ingrediënten|koken,eten
G|t|Tijdcapsule|Stop samen vijf dingen van nu in een doos en spreek af wanneer jullie hem openen.|45|0|doos|
G|t|Recept uit je jeugd|Kook samen iets wat een van jullie vroeger thuis at en vertel er verhalen bij.|90|1|ingrediënten|koken,eten
G|w|Hoe gaat het echt?|Stel de vraag "Hoe gaat het echt met je?" en luister tien minuten zonder advies te geven.|15|0|-|gesprek
G|t|Podcast over iets nieuws|Luister samen een podcastaflevering over iets waar geen van jullie iets van weet. Praat erna verder.|60|0|telefoon|nieuw
G|t|Ons sterrenbeeld|Teken samen een eigen sterrenbeeld van jullie relatie en verzin er een verhaal bij.|30|0|papier|creatief
G|a|Warme nek|Leg tijdens de serie een warme kruik of opgewarmd kussen in de nek van je partner.|5|0|kruik|
G|t|Fotoboek van het jaar|Kies samen de mooiste foto's van het afgelopen jaar en maak er een fotoboek of album van.|90|2|laptop|foto,creatief
G|w|Complimentenjacht|Schrijf tien complimenten op losse briefjes. Verstop ze de komende week op plekken waar je partner ze vindt.|20|0|briefjes|
G|t|Snacks van de wereld|Haal drie snacks uit drie landen bij een toko of supermarkt en proef ze samen.|45|1|snacks|eten,nieuw
G|t|Samen stil worden|Doe samen een begeleide meditatie of ademoefening van tien minuten. Praat erna over hoe het voelde.|15|0|telefoon|
G|t|Wie kent wie|Raad om de beurt het antwoord van de ander: favoriete snoep als kind, eerste concert, grootste angst.|30|0|-|spel,gesprek
G|d|Bed opwarmen|Maak het bed klaar met schone lakens of een warme kruik en zet een kaarsje aan.|20|0|-|
G|t|Docu over iets groots|Kijk samen een documentaire over iets groots: de ruimte, de oceaan of het menselijk lichaam.|60|0|tv|film,nieuw
G|t|Dertig dromen|Maak samen een lijst van 30 dingen die je ooit samen wilt doen, van klein tot gek.|45|0|papier|
G|t|Moppenwedstrijd|Zoek elk vijf moppen op. Wie de ander het hardst laat lachen, wint.|20|0|-|spel
G|c|Lievelingsdrankje|Maak het lievelingsdrankje van je partner zo mooi mogelijk, met glas, garnering en rietje.|15|1|-|eten
G|t|Puzzel van jullie foto|Laat een puzzel maken van een foto van jullie samen en leg hem samen.|120|2|puzzel|spel
G|w|Een gedicht voor jou|Schrijf een kort gedicht of rijmpje voor je partner. Lees het voor bij kaarslicht.|30|0|papier|creatief
G|t|Om de beurt één lijn|Maak samen één tekening: om de beurt één lijn, zonder te praten.|20|0|papier, stiften|creatief
G|t|Quiz over ons|Stel elkaar vragen over jullie geschiedenis: waar was jullie eerste vakantie? Wat aten jullie op de eerste date?|30|0|-|spel,gesprek
G|a|Rugmassage|Geef je partner een rugmassage van een kwartier met een beetje olie.|20|0|massageolie|
G|d|Samen de stapel weg|Werk samen een uur de stapel post of mail weg die al lang ligt, met muziek en iets lekkers erbij.|60|0|-|
G|t|Keuken van een onbekend land|Kies een land waarvan jullie de keuken niet kennen en kook samen een gerecht van daar.|90|1|ingrediënten|koken,nieuw
G|t|Soep onder de sterren|Maak soep en eet die op het balkon of in de tuin, met dekens om.|60|1|-|eten,natuur
G|w|Onze drie hoogtepunten|Noem elk de drie mooiste momenten van jullie relatie. Welke kozen jullie allebei?|20|0|-|gesprek
G|t|Les van de ander|Laat je partner je iets leren waar hij of zij goed in is: een trucje, een recept of een spel.|30|0|-|nieuw
G|t|Woordspelavond|Speel een woordspel zoals Scrabble, of 30 Seconds voor twee.|45|0|spel|spel
G|c|Kaartje in de jas|Stop een lief kaartje in de jas of tas van je partner voor morgen.|5|0|kaartje|
G|t|Wat wilde je worden?|Vertel elkaar wat je als kind wilde worden en wat daar nog van in je zit.|20|0|-|gesprek
G|t|Balkonpicknick|Neem een kleed en iets te eten mee naar het balkon of de tuin en eet daar samen.|45|1|kleed|eten
G|t|Spel met inzet|Speel een spel. De winnaar hoeft morgen een klusje van de ander niet te doen.|45|0|spel|spel
G|w|Trots op jou|Vertel je partner waar je trots op bent: iets van werk, van het opvoeden of iets kleins van deze week.|10|0|-|dank
G|t|Terug naar je tienerjaren|Muziek, snoep en een film uit de jaren dat jullie tieners waren.|120|1|-|muziek,film
G|t|Hobby van één avond|Probeer samen één avond iets nieuws: haken, kalligraferen, schetsen of een instrument.|60|1|materiaal|creatief,nieuw
G|d|Stil overnemen|Neem één taak over die altijd op je partner valt, zonder het te benoemen.|30|0|-|
G|t|Elkaars nummers|Laat elkaar om de beurt een nummer horen dat iets over jou zegt. Leg uit waarom.|45|0|telefoon|muziek,gesprek
G|a|Voetenbadje|Maak een voetenbad met warm water en zout voor je partner en droog daarna de voeten af.|20|0|teil|
G|t|Droomdag plannen|Plan samen een droomdag met z'n tweeën die echt haalbaar is, en zet hem in de agenda.|30|0|agenda|
G|t|Fotowedstrijd in huis|Maak elk vijf foto's in huis bij een thema (licht, rood, oud). Kies samen de beste.|30|0|telefoon|foto,creatief
G|w|Twintig redenen|Schrijf twintig dingen op die je leuk vindt aan je partner. Lees ze voor.|30|0|papier|
G|t|Kampvuur op tafel|Zet kaarsen op tafel, rooster marshmallows boven een waxinelichtje en vertel verhalen.|45|1|marshmallows|eten
G|t|Origami voor twee|Vouw samen een papieren kraanvogel of bloem met een uitleg van internet.|30|0|papier|creatief,nieuw
G|t|Feestje voor twee|Vier iets kleins dat deze week goed ging, met muziek, iets bubbels en een toost.|30|1|-|muziek
G|w|Ik zie je|Vertel je partner iets wat hij of zij doet dat jij ziet, maar wat bijna niemand opmerkt.|5|0|-|dank
G|t|Bordspel van vroeger|Speel een bordspel dat jullie als kind speelden, zoals Mens-erger-je-niet of Stratego.|60|0|spel|spel
G|a|Haar kammen|Borstel of kam rustig het haar van je partner tijdens een praatje.|10|0|borstel|
G|t|Wat-als-avond|Stel elkaar gekke wat-als-vragen: wat als we morgen naar een ander land verhuisden?|30|0|-|gesprek
G|c|Zomaar bloemen|Zet een bos bloemen op tafel voor je partner, gewoon zomaar.|5|1|bloemen|
G|t|Breinbreker met timer|Los samen een raadselboek, cryptogram of breinbreker op met een timer erbij.|45|0|puzzelboek|spel
G|t|Picknick in de woonkamer|Spreid een kleed uit in de woonkamer en eet daar een picknick bij kaarslicht.|60|1|kleed|eten
O|t|Proefles iets nieuws|Volg samen een proefles in iets wat jullie nooit deden: schilderen, schermen of zingen in een koor.|90|2|aanmelding|nieuw
O|t|Wandelen op gevoel|Wandel zonder kaart: bij elke kruising kiest om de beurt een van jullie links of rechts.|120|0|-|natuur,nieuw
O|t|Markt in een andere stad|Bezoek een markt in een stad of dorp waar jullie nog nooit waren.|180|1|-|reizen,eten
O|t|Onbekend natuurgebied|Zoek een natuurgebied in de buurt dat jullie niet kennen en loop daar de langste route.|180|0|wandelschoenen|natuur,nieuw
O|t|Fietsen voor taart|Fiets naar de plek met de beste appeltaart in de omgeving.|150|1|fiets|fietsen,eten
O|t|Vlooienmarktvondst|Zoek op een vlooienmarkt samen iets voor in huis onder de €10.|120|1|-|
O|t|Samen vrijwilligen|Doe samen een dagdeel vrijwilligerswerk: bij de voedselbank, een dierenasiel of een opruimactie.|180|0|aanmelding|nieuw,dieren
O|t|Picknick in het park|Neem broodjes, fruit en een kleed mee en ga in een park liggen.|120|1|picknick|natuur,eten
O|t|Galerieronde|Loop een paar galeries binnen. Kies elk een werk dat je zou kopen als geld geen rol speelde.|120|0|-|cultuur
O|t|Bibliotheekdate|Ga naar de bibliotheek, kies een boek voor elkaar en lees een uur naast elkaar.|120|0|-|lezen
O|t|Kasteel of landgoed|Bezoek een kasteel, fort of landgoed in de buurt en loop door de tuinen.|180|2|-|cultuur,natuur
O|t|Strandjutten|Ga strandjutten of met een gids wadlopen. Neem iets mee als herinnering.|240|1|-|natuur,water
O|t|Nieuw café|Drink koffie in een café waar jullie nog nooit waren en laat elkaar iets bestellen.|60|1|-|eten,nieuw
O|t|Rustig rondje rennen|Ga samen hardlopen of stevig wandelen in een rustig tempo en eindig met een smoothie.|60|0|sportkleding|sport
O|t|Lokale wedstrijd|Ga samen naar een lokale wedstrijd: voetbal, hockey of basketbal. Juich voor hetzelfde team.|150|1|kaartjes|sport,drukte
O|t|Tien woorden, tien foto's|Schrijf tien woorden op en maak samen bij elk woord een foto onderweg.|120|0|telefoon|foto,creatief
O|t|Spelletjescafé|Ga naar een spelletjescafé en probeer een spel dat jullie niet kennen.|150|1|-|spel,nieuw
O|t|Fluisterboot|Huur een fluisterboot of roeibootje en vaar een uur samen.|120|2|-|water
O|t|Vogels spotten|Ga met een app of boekje op zoek naar vogels of paddenstoelen en schrijf op wat jullie zien.|120|0|telefoon|natuur,dieren,nieuw
O|t|Patat aan zee|Rijd naar zee, eet patat op de boulevard en loop het strand op en neer.|240|1|auto|natuur,reizen
O|t|Bakworkshop|Volg samen een workshop: brood bakken, pasta maken of chocolade.|180|3|aanmelding|koken
O|t|Boulderen|Ga samen boulderen en help elkaar met de route.|120|2|-|sport,hoogte,nieuw
O|t|Wetenschapsmuseum|Bezoek overdag een planetarium of wetenschapsmuseum.|150|2|kaartjes|cultuur,nieuw
O|t|Lunch aan het water|Fiets naar een meer of rivier en eet daar een zelfgemaakte lunch.|240|1|fiets|fietsen,natuur
O|t|Tweedehands boekenjacht|Zoek elk in een tweedehands boekwinkel een boek dat de ander verrast.|90|1|-|lezen
O|c|Bosje onderweg|Koop onderweg een kleine bos bloemen en geef die zonder aanleiding.|10|1|-|
O|t|Speurtocht|Zet een korte speurtocht met briefjes uit naar een verrassing, zoals koffie of een cadeautje.|60|1|briefjes|spanning
O|t|Kunst op straat|Zoek in een wijk alle standbeelden of muurschilderingen en maak bij elk een foto.|120|0|telefoon|cultuur,foto
O|t|Thermaalbad|Ga een paar uur naar een thermaalbad om te ontspannen.|240|3|badspullen|water
O|t|IJssalontest|Proef drie ijssalons op één middag en kies een winnaar.|120|1|-|eten
O|t|Taart voor een ander|Bak samen een taart en breng die naar iemand die het kan gebruiken.|120|1|-|koken,nieuw
O|t|Puzzeltocht|Download een fiets- of wandelpuzzeltocht en los hem samen op.|180|0|telefoon|spel,natuur
O|t|Kringloopkunst|Koop samen een lelijk schilderij in de kringloop en verbeter het thuis met verf.|180|1|verf|creatief
O|d|Die ene klus|Pak samen de klus in huis of tuin aan waar je partner al lang over praat.|180|1|-|
O|t|Herinneringsroute|Loop of fiets langs plekken die belangrijk waren voor jullie relatie en vertel bij elke plek een herinnering.|120|0|-|gesprek
O|t|Terras in een onbekend dorp|Zoek een dorp waar jullie nooit waren en drink iets op het terras.|180|1|-|reizen
O|t|Danscursus|Schrijf jullie samen in voor een korte danscursus van een paar weken.|90|3|aanmelding|dansen,nieuw
O|t|Iets laten groeien|Plant samen iets wat jullie kunnen zien groeien: bollen, een boompje of kruiden.|90|1|planten|natuur
O|t|Achter de schermen|Doe een rondleiding achter de schermen: een theater, een fabriek of een stadion.|120|2|-|cultuur,nieuw
O|t|Zonsondergang|Ga naar een plek met uitzicht op het westen en kijk samen naar de zonsondergang.|60|0|-|natuur
O|t|Gratis buitenconcert|Ga naar een gratis buitenconcert, kerkconcert of straatfestival.|150|0|-|muziek,drukte
O|t|Huifkar of koets|Maak een rit met een huifkar of koets.|120|2|reservering|dieren,nieuw
O|t|Verhalen van zolder|Ruim samen een kast of zolder op en vertel bij elk oud ding een verhaal.|120|0|-|gesprek
O|t|Rivier af|Huur een kano en peddel samen een stuk van een rivier af.|180|2|-|water,sport,nieuw
O|t|Lunch met uitzicht|Eet samen een lunch op een hoog punt: een toren, een duin of een dakterras.|120|2|-|eten,hoogte
O|t|Ons eigen tegeltje|Maak samen een tegeltje of bord met een zin die bij jullie past.|90|1|tegel, stift|creatief
O|t|Speeltuin voor volwassenen|Ga naar een speeltuin en schommel en glij van de glijbaan.|30|0|-|spel
O|t|Boerderijwinkel|Ga naar een boerderij met winkel, kijk bij de dieren en koop iets lekkers.|120|1|-|dieren,eten
O|t|Fotohokje|Zoek een fotohokje en maak een strip met vier gezichten: blij, boos, verbaasd, verliefd.|30|1|-|foto
O|t|Luisteren onderweg|Luister tijdens een wandeling samen naar een luisterverhaal, elk met één oordopje.|90|0|telefoon|natuur
O|t|Huis van boven|Beklim een uitkijktoren, duin of heuvel en zoek jullie huis vanaf boven.|120|0|-|hoogte,natuur
O|t|Hammam|Probeer samen een hammam of een andere badcultuur.|180|3|reservering|nieuw
O|c|Cadeau van vijf euro|Zoek elk een cadeau van hooguit €5 dat precies bij de ander past. Pak uit bij de koffie.|90|1|€10|
O|t|Eigen schatkist|Maak samen een eigen geocache of schatkistje en verstop hem op een mooie plek.|120|1|doosje|natuur,spel
O|t|Dobbelsteenrit|Rijd een uur in de richting die de dobbelsteen kiest en ga daar wandelen.|240|1|auto, dobbelsteen|reizen,spanning,nieuw
R|t|Eten in het donker|Ga naar een restaurant waar je in het donker eet, of naar een themadiner.|180|3|reservering|eten,nieuw,spanning
R|t|Open podium|Ga naar een open podium of poëzieavond en kies elk een favoriet.|150|1|-|cultuur,uitgaan
R|t|Proefles salsa of tango|Doe op een avond een proefles salsa, tango of swing.|120|2|-|dansen,nieuw
R|t|Drie cafés|Drink in drie verschillende cafés elk één ding en eindig met iets warms.|180|2|-|uitgaan,alcohol
R|t|Proeverij met uitleg|Doe samen een wijn- of bierproeverij met uitleg van een sommelier of brouwer.|150|2|reservering|alcohol,nieuw
R|t|Fakkeltocht|Doe mee aan een avond- of fakkeltocht door een natuurgebied.|150|1|aanmelding|natuur,nieuw
R|t|Filmhuis|Ga naar het filmhuis voor een film die je zelf nooit zou kiezen.|180|2|kaartjes|film,nieuw
R|t|Terug naar de eerste date|Ga eten waar jullie eerste date was, of zo dichtbij als het kan.|180|3|reservering|eten
R|t|Klassiek concert|Ga naar een klassiek concert of kamermuziek, ook als je dat nooit doet.|150|2|kaartjes|muziek,cultuur,nieuw
R|t|Glowgolf|Speel samen een rondje midgetgolf of glowgolf.|120|2|-|spel
R|t|Arcadehal|Ga samen naar een arcadehal of lasergame en speel tegen elkaar.|120|2|-|spel,spanning
R|t|Nieuw talent|Ga naar een comedyavond met nieuw talent.|150|2|kaartjes|uitgaan
R|t|Saunanacht|Ga naar een sauna met een avondprogramma of opgietingen.|210|3|badspullen|
R|t|Dakterras|Drink iets op een dakterras of op een hoog punt met uitzicht over de stad.|120|2|-|hoogte,uitgaan
R|t|Open keuken|Eet in een restaurant met een open keuken en vraag naar het verhaal achter een gerecht.|180|3|reservering|eten
R|t|Musical of cabaret|Ga samen naar een musical of cabaretvoorstelling.|180|3|kaartjes|cultuur,uitgaan
R|t|Donkere sterrenhemel|Rijd buiten de stad naar een donkere plek en kijk met dekens naar de sterren.|150|0|dekens, auto|natuur
R|t|Onbekend thema|Kies een escape room met een thema dat geen van jullie kent.|120|2|reservering|spel,spanning,nieuw
R|t|Gangenetentje|Nodig een ander stel uit voor een etentje waarbij elk stel één gang verzorgt.|180|1|-|eten,koken
R|t|Improvisatietheater|Doe samen een avondworkshop improvisatietheater.|150|2|aanmelding|nieuw,spanning
R|t|Pianobar|Ga naar een pianobar en vraag een nummer aan dat bij jullie past.|150|2|-|muziek,uitgaan,alcohol
R|t|Coverband van toen|Ga naar een coverband die nummers speelt van de tijd waarin jullie elkaar leerden kennen.|180|2|kaartjes|muziek,drukte
R|t|Schaatsen|Ga samen schaatsen op een ijsbaan, met warme chocomelk erna.|120|2|-|sport,nieuw
R|t|Bowlen met een twist|Bowl met je andere hand of met je ogen dicht bij de worp.|120|2|-|spel
R|t|Foodfestival|Ga naar een foodtruckfestival of avondmarkt en proef bij elk kraampje iets.|180|2|-|eten,drukte
R|t|Tapas proberen|Bestel samen kleine gerechtjes en probeer iets wat je nooit eet.|150|2|-|eten,nieuw
R|t|Stad bij nacht|Doe een stadswandeling met gids in het donker, bijvoorbeeld een spokenwandeling.|120|1|aanmelding|cultuur,spanning
R|t|Kaarslichtconcert|Ga naar een concert bij kaarslicht.|120|2|kaartjes|muziek
R|t|Hotelbar|Drink iets in een mooie hotelbar alsof jullie op reis zijn.|120|2|-|uitgaan
R|t|Massage voor twee|Boek een massage voor jullie allebei, naast elkaar.|120|3|reservering|
R|t|Cocktails leren maken|Leer samen drie cocktails of mocktails maken in een workshop.|120|2|aanmelding|alcohol,nieuw
R|t|Film en diner|Combineer een film met een diner in het filmtheater.|210|3|kaartjes|film,eten
R|t|Spellenkroeg|Ga naar een kroeg met spellen en speel tegen elkaar.|150|1|-|spel,uitgaan
R|t|Volle maan|Maak een wandeling bij volle maan langs water of door een bos.|90|0|-|natuur
R|d|Alles uit handen|Regel oppas, reservering en vervoer zonder dat je partner iets hoeft te doen. Zeg alleen hoe laat jullie vertrekken.|180|2|oppas|spanning
R|w|Toost op ons|Ga uit eten en houd halverwege een korte toespraak over wat jullie samen al hebben bereikt.|180|3|reservering|eten,dank
G|d|Ontbijt op bed|Zet morgenochtend ontbijt op bed klaar voor je partner, met een boek of de krant erbij.|30|1|-|eten
G|d|Klaar voor morgen|Leg morgen de kleren van je partner klaar en zet de koffie al aan voordat hij of zij opstaat.|10|0|-|
G|d|Fiets of auto verzorgen|Maak de auto of fiets van je partner schoon of pomp de banden op, zonder het te zeggen.|30|0|-|
G|d|Jij blijft zitten|Ruim vanavond alles op terwijl je partner op de bank blijft. Zet er thee bij.|30|0|-|
G|d|Afspraak regelen|Regel deze week één afspraak die je partner nog moest maken: tandarts, kapper of een cadeau.|15|0|-|
O|d|Boodschappen met iets extra|Doe de boodschappen en neem één ding mee waar je partner blij van wordt.|60|1|-|eten
O|d|Klusochtend voor jou|Neem een ochtend om dingen te doen die je partner al lang wil, zoals een lamp ophangen of een kast opruimen.|180|1|-|
O|d|Wandeling helemaal geregeld|Regel alles voor de favoriete wandeling van je partner: route, thermoskan en iets lekkers.|150|0|thermoskan|natuur
R|d|Chauffeur van de avond|Regel vervoer voor jullie avond uit, zodat je partner niets hoeft te plannen of te rijden.|180|2|-|uitgaan
G|a|Schoudermassage|Geef je partner na een lange dag een schoudermassage van tien minuten.|10|0|-|
G|a|Hand in hand op de bank|Kijk vanavond de serie hand in hand of met je arm om je partner heen, de hele aflevering lang.|45|0|-|film
G|a|Dansje in de keuken|Zet tijdens het opruimen een rustig nummer op en dans even samen in de keuken.|5|0|telefoon|dansen
G|a|Gezichtsmassage|Geef je partner een zachte gezichtsmassage met een beetje crème: voorhoofd, slapen en kaken.|15|0|crème|
G|a|Fluisteren in het donker|Lig tegen elkaar aan en vertel elkaar zachtjes het mooiste moment van vandaag.|15|0|-|gesprek
O|a|Hand in hand wandelen|Maak een wandeling waarbij jullie de hele tijd hand in hand lopen.|60|0|-|natuur
O|a|Samen in de zon|Zoek een hangmat, groot kleed of strand en lig een uur tegen elkaar aan in de zon.|60|0|kleed|natuur
R|a|Eén langzaam nummer|Ga naar een plek met muziek en dans minstens één langzaam nummer samen.|150|2|-|dansen,uitgaan
G|w|Het moment dat ik het wist|Schrijf een brief over het moment waarop je wist dat je met je partner verder wilde.|30|0|papier|
O|w|Zomaar hardop|Zeg onderweg drie keer zomaar iets liefs, gemeend en concreet.|60|0|-|dank
G|c|Iets op het kussen|Leg een kleine verrassing op het kussen: chocolade, een boekje of warme sokken.|5|1|-|
O|c|Souvenir van vandaag|Koop tijdens jullie uitje stiekem een klein souvenir en geef het thuis.|60|1|-|
`;

export const CARDS = RAW.trim().split("\n").map((r, i) => {
  const [kleur, taal, titel, opdracht, min, bud, nodig, tags] = r.split("|");
  return { nr: i + 1, kleur, taal, titel, opdracht, min: +min, budgetNiv: +bud, nodig: nodig || "-", tags: tags ? tags.split(",") : [] };
});
