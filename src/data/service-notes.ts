// Editorial summaries of the service descriptions on jpoortvliet.nl.
export const serviceNotes: Record<string, {heading:string; context:string; intake:string; comparison?:[string,string][]}> = {
  schoonmaak: {
    heading:'Een werkprogramma per ruimte',
    context:'In een kantoor vragen de entree, de werkplekken en het sanitair elk om een ander ritme. Poortvliet combineert dagelijkse schoonmaak met periodiek onderhoud aan glas, tapijt en harde vloeren. Voor scholen, zorginstellingen en productiegebouwen wordt het programma afgestemd op het gebruik.',
    intake:'Welke ruimtes vallen onder het contract? Vermeld het aantal gebruikers, de gewenste werktijden en terugkerende meldingen.'
  },
  glasbewassing: {
    heading:'Van kozijn tot atrium',
    context:'Ook kozijnen en gevelbeplating kunnen in dezelfde ronde worden meegenomen. Voor een appartementencomplex kan het gaan om periodiek onderhoud van de buitenzijde. Na een verbouwing vraagt juist het glas aan de binnenzijde aandacht.',
    intake:'Geef aan welke gevels bereikbaar zijn vanaf de grond, welke zijde van het glas gereinigd moet worden en of het om periodiek werk of een oplevering gaat.'
  },
  vloeronderhoud: {
    heading:'Het materiaal bepaalt de behandeling',
    context:'In een druk belopen entree slijt een beschermlaag anders dan in een kantoor. Voor de uitvoering beoordeelt Poortvliet de ondergrond en test het bedrijf de behandeling.',
    comparison:[['Tapijt','Dieptereiniging en plaatselijke vlekbehandeling.'],['Linoleum en pvc','Bestaande lagen behandelen en waar nodig een nieuwe beschermlaag aanbrengen.'],['Hout','Machinale reiniging met een olie- of wasafwerking passend bij de vloer.']],
    intake:'Noem de vloersoort, het oppervlak, de bestaande afwerking en wanneer de ruimte beschikbaar is.'
  },
  'gevel-en-hogedrukreiniging': {
    heading:'Baksteen, galerij of laadperron',
    context:'Een gevel voorbereiden op schilderwerk is een andere opdracht dan een parkeerdek reinigen. Poortvliet werkt met koud of warm water. De ondergrond en het soort vervuiling bepalen de instellingen en of een vervolgbehandeling, zoals impregneren, passend is.',
    intake:'Beschrijf het oppervlak, de bereikbaarheid en het vervolgwerk. Vermeld het als de gevel gecoat is.'
  },
  opleveringsschoonmaak: {
    heading:'Tussen de bouwfase en de sleuteloverdracht',
    context:'Voor aannemers en beheerders verzorgt Poortvliet zowel tussentijdse reiniging als de eindschoonmaak. Glas, sanitair, armaturen en kozijnen worden meegenomen. Tijdens de inspectie worden beschadigingen en resterende opleverpunten aan de opdrachtgever gemeld.',
    intake:'Deel de opleverdatum, de bouwfase en welke ruimtes al vrij zijn van bouwwerkzaamheden.'
  },
  'mutatieonderhoud-en-deelrenovatie': {
    heading:'Van opname tot nieuwe gebruiker',
    context:'Bij een huurderswissel kan één ruimte meerdere disciplines vragen. Poortvliet brengt het herstel van kozijnen, wanden of plafonds samen met werkzaamheden aan keuken of sanitair. De afwerking en eindschoonmaak komen in dezelfde planning.',
    intake:'Welke onderdelen blijven behouden, wat moet worden hersteld en wanneer krijgt de nieuwe gebruiker de sleutel?'
  },
  'huismeester-en-handyman': {
    heading:'Een vast gezicht voor beheer en bewoners',
    context:'Tijdens een ronde controleert de huismeester onder meer deuren, verlichting en nooduitgangen. Kleine gebreken worden aangepakt of doorgegeven aan de beheerder. Ook het ontvangen van leveranciers en ondersteuning bij interne verhuizingen kunnen onderdeel van de inzet zijn.',
    intake:'Zoekt u vaste aanwezigheid op locatie of periodieke rondes? Benoem wie meldingen doorgeeft en waarover u terugkoppeling wilt.'
  },
  schilderwerken: {
    heading:'Kozijnen en houtwerk in het onderhoudsplan',
    context:'Voor kantoren, scholen en appartementencomplexen omvat het werk binnenafwerking van wanden en hout, en buitenonderhoud van deuren, kozijnen en staal. Waar nodig gaat herstel van houtrot vooraf aan het schilderen. Gevelreiniging en schilderwerk kunnen op elkaar worden afgestemd.',
    intake:'Geef aan welke bouwdelen geschilderd moeten worden en of herstel of reiniging vooraf nodig is.'
  },
  ventilatiereiniging: {
    heading:'Welke installatie staat er in uw gebouw?',
    context:'Poortvliet werkt aan ventilatie in woningen, appartementen en bedrijfsgebouwen. Brian Jungblut bracht zijn specialisatie in ventilatiereiniging mee toen hij het bedrijf in 2014 overnam.',
    comparison:[['Mechanische ventilatie (MV)','Reinigen van afvoerkanalen en ventielen, de MV-box onderhouden of vervangen.'],['Warmteterugwinning (WTW)','Reinigen van unit, warmtewisselaar en beide kanaaltrajecten. Filters en luchtbalans horen bij de controle.'],['Roosters','Onderhoud van lijn-, verdeel- en raamroosters afstemmen op het gebouw.']],
    intake:'Vermeld het type installatie, het aantal units en de bereikbaarheid van roosters en kanalen.'
  },
  'cleanrooms-en-datacenters': {
    heading:'Twee verschillende werkgebieden',
    context:'De oorspronkelijke dienstverlening omvat zowel gecontroleerde omgevingen als datacenters en technische ruimtes. Geef bij de aanvraag aan om welk type ruimte het gaat. De beheerder kan dan de toegang, toegestane werkzaamheden en werkinstructies vastleggen.',
    intake:'Selecteer hieronder het werkgebied dat bij uw locatie past, of bespreek een combinatie rechtstreeks met Brian.'
  },
  cleanrooms: {
    heading:'De locatie-instructie als uitgangspunt',
    context:'Voor gecontroleerde ruimtes noemt Poortvliet schoonmaak volgens locatiegebonden protocollen. Bespreek vooraf met de verantwoordelijke op locatie welke ruimtes binnen de opdracht vallen, welke materialen er zijn toegestaan en hoe het uitgevoerde werk moet worden vastgelegd.',
    intake:'Vermeld de ruimteclassificatie, relevante locatie-instructies, toegangsvoorwaarden en het gewenste werkvenster.'
  },
  datacenters: {
    heading:'Eerst de grenzen van het werk bepalen',
    context:'Poortvliet noemt datacenters en technische ruimtes afzonderlijk binnen de specialistische reiniging. Bespreek met de technisch beheerder welke oppervlakken binnen de opdracht vallen en welke apparatuur buiten het werkgebied blijft.',
    intake:'Noem de ruimten, de beheerder die toegang kan geven, beschikbare werkvensters en eventuele begeleidingsvereisten.'
  },
  wasservice: {
    heading:'Van ophalen tot gescheiden retour',
    context:'Poortvliet haalt textiel op, wast en droogt het en levert het gevouwen terug. Voor labjassen gebeurt de vereiste voorbehandeling door de opdrachtgever. Bij het terugleveren kunnen pakketten per afdeling of project worden gescheiden.',
    intake:'Welk textiel gaat mee, in welke hoeveelheden en op welke afdelingen moet het terugkomen?'
  },
  plaagdierbeheersing: {
    heading:'Van melding naar controlepunten',
    context:'Bij bedrijven, VvE’s en productieomgevingen begint de beoordeling bij het gebouw en mogelijke toegangen. Poortvliet plaatst en controleert detectiepunten en registreert de bevindingen voor de beheerder. Periodieke inspecties en eventuele bestrijding volgen uit de situatie.',
    intake:'Beschrijf wat er is waargenomen, waar de meldingen vandaan komen en of er eerdere inspecties beschikbaar zijn.'
  },
  'algen-en-mosbestrijding': {
    heading:'Groene aanslag op de looproute',
    context:'Op galerijen, terrassen en paden speelt naast uitstraling ook gladheid mee. De behandeling verschilt per materiaal. Bij kwetsbare natuursteen of een gecoate gevel moet de methode passen bij de bestaande afwerking. Nabehandeling kan deel uitmaken van het onderhoud.',
    intake:'Geef aan waar de aanslag zit, welke ondergrond het betreft en of bewoners tijdens het werk toegang nodig hebben.'
  },
  'disposables-en-dispensers': {
    heading:'Navullingen die bij de locatie passen',
    context:'De levering omvat onder meer zeep, handdoekpapier en poetsrollen voor sanitaire ruimtes, en verbruiksartikelen voor kantoor, kantine of lab. Levering en voorraadbeheer kunnen op het verbruik van de verschillende afdelingen worden afgestemd.',
    intake:'Welke dispensers zijn al aanwezig, wat is het geschatte verbruik en wie beheert de voorraad op locatie?'
  },
  'kwaliteitsmetingen-en-projectadvies': {
    heading:'Van bevinding naar werkafspraak',
    context:'Poortvliet ondersteunt beheerders bij het beoordelen van lopende werkzaamheden en het begeleiden van onderhoudsprojecten. Inspecties kunnen aanleiding zijn om een werkprogramma aan te passen, verantwoordelijkheden vast te leggen of een oplevering te controleren.',
    intake:'Wilt u een bestaande opdracht laten beoordelen of een nieuw project begeleiden? Breng de werkafspraken, terugkerende meldingen en gewenste controlepunten mee.'
  }
};
