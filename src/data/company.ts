export const origin = 'https://jpoortvliet.nl';
export const media = origin + '/wp-content/uploads/2017/01/';
const work = import.meta.env.BASE_URL.replace(/\/$/, '') + '/werk/';
export const photos = {
 hero: work + 'hero.webp',
 team: work + 'team.webp',
 detail: work + 'detail.webp',
 work: work + 'work.webp',
};
export const scan = origin+'/gratis-pre-scan-schoonmaak-procesmanagement-amsterdam/';
export const services = [
 ['Schoonmaak','Dagelijks en periodiek onderhoud, sanitair en interieur.','Schoonmaak'],
 ['Glasbewassing','Ramen, kozijnen, gevelglas en osmosebewassing.','Schoonmaak'],
 ['Vloeronderhoud','Reinigen, herstellen en conserveren van vloeren.','Onderhoud'],
 ['Gevel- en hogedrukreiniging','Reiniging afgestemd op het oppervlak.','Onderhoud'],
 ['Opleveringsschoonmaak','Bouwondersteuning en schoon opleveren.','Onderhoud'],
 ['Mutatieonderhoud & deelrenovatie','Technisch herstel, afbouw en eindreiniging.','Onderhoud'],
 ['Huismeester & handyman','Inspecties, kleine reparaties en dagelijks gebouwbeheer.','Facilitair'],
 ['Schilderwerken','Binnen- en buitenschilderwerk.','Onderhoud'],
 ['Ventilatiereiniging','WTW- en MV-systemen reinigen, onderhouden en vervangen.','Specialistisch'],
 ['Cleanrooms & datacenters','Reiniging binnen vastgelegde protocollen.','Specialistisch'],
 ['Wasservice','Textielreiniging met haal- en brengservice.','Facilitair'],
 ['Plaagdierbeheersing','Preventie, monitoring en bestrijding.','Facilitair'],
 ['Algen- en mosbestrijding','Verwijderen van groene aanslag met aandacht voor het oppervlak.','Onderhoud'],
 ['Disposables & dispensers','Verbruiksproducten voor sanitair, kantoor, kantine en lab.','Facilitair'],
 ['Kwaliteitsmetingen & projectadvies','Inspecties, procesadvies en ondersteuning bij onderhoudsprojecten.','Specialistisch'],
];
export const eras = [
  ['1942', 'Twee glazenwassers in Amsterdam',
    'In 1942 richtten twee glazenwassers ‘De Nederlandse Glazenwasserij en Schoonmaakdienst Amsterdam’ op. Naast het glazenwassen deden ze steeds vaker schoonmaakwerk voor particulieren in het centrum van Amsterdam.'],
  ['1961', 'Jaap Poortvliet en Hein Grim nemen het over',
    'Omstreeks 1961 droegen de twee oprichters hun bedrijf over aan Jaap Poortvliet en zijn compagnon Hein Grim. Kantoren besteedden hun schoonmaak steeds vaker uit. Vanaf 1961 namen Jaap en Hein ook dit werk aan. Hun echtgenotes werkten mee om de nieuwe opdrachten uit te voeren.'],
  ['1966', 'Een koffiehuis voor Hein, de glazenwasserij voor Jaap en Jopie',
    'Hein Grim en zijn vrouw stopten in 1966 met het schoonmaakwerk. Zij zagen hun toekomst in een glazenwasserskoffiehuis. Jaap en Jopie Poortvliet bouwden het toen nog kleine bedrijf uit tot een winstgevende onderneming onder de naam ‘Nederlandse Glazenwasserij en Schoonmaakdienst J. Poortvliet BV’.'],
  ['1993', 'Danny Poortvliet zet de familienaam voort',
    'Danny, de zoon van Jaap, had het bedrijf van onder tot boven leren kennen toen hij in 1993 het roer overnam. Uit respect voor de oprichters hield hij de naam in stand.',
    'Onder Danny groeide het bedrijf tot een organisatie waarvoor dagelijks meer dan vijftig mensen werkten op meerdere locaties in Nederland. Naast schoonmakers en glazenwassers waren dat onder anderen kantine- en postkamermedewerkers, interne verhuizers, klusjesmannen en cleanroommedewerkers. Het bedrijf wilde in de daaropvolgende jaren zowel het team als de klantenkring uitbreiden.'],
  ['2014', 'Brian Jungblut brengt ventilatiereiniging mee',
    'Op 1 januari 2014 nam Brian Jungblut J. Poortvliet BV over. Hij werkte sinds 1999 in de schoonmaakbranche en had zich gespecialiseerd in ventilatiereiniging. Met onder meer www.ventilatie-reinigen.nl groeide hij volgens de bedrijfshistorie uit tot marktleider in die niche.']
];
export const faq = [['Hoe wordt een offerte bepaald?','Op basis van locatie, gebruik, oppervlakte, frequentie en werkzaamheden.'],['Kunnen jullie buiten kantooruren werken?','In overleg, afhankelijk van locatie, werkzaamheden en planning.'],['Hoe werken jullie in cleanrooms?','Met werkmethodes en registraties afgestemd op ISO- en GMP-eisen.'],['Kunnen jullie meerdere locaties bedienen?','Ja, met centrale planning en vaste teams.']];
export const groups = ['Schoonmaak','Onderhoud','Specialistisch','Facilitair'];
export const serviceId = (name: string) => name.toLowerCase().replace(/&/g,'en').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
export const sectors = [
 ['Kantoren & bedrijven','Dagelijks onderhoud, interieur en glas.','Schoonmaak'],
 ['VvE & vastgoed','Onderhoud van gemeenschappelijke ruimten en gebouwen.','Onderhoud'],
 ['Hightech & datacenters','Reiniging in gecontroleerde en technische omgevingen.','Specialistisch'],
 ['Zorg & onderwijs','Hygiëne en gebouwonderhoud afgestemd op het gebruik.','Schoonmaak'],
 ['Bouw & renovatie','Reiniging en onderhoud rondom oplevering.','Onderhoud'],
 ['Industrie & logistiek','Facilitaire ondersteuning voor professionele locaties.','Facilitair']
];
