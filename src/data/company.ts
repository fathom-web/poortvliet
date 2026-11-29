export const origin = 'https://jpoortvliet.nl';
export const media = origin + '/wp-content/uploads/2017/01/';
export const photos = {
 hero: media+'Poortvliet_Schoonmaak_Glazenwasser.jpg',
 team: media+'Poortvliet_Schoonmaak_Glazenwasser_betrouwbaar_V2.jpg',
 detail: media+'Poortvliet_Schoonmaak_Glazenwasser_oog_voor_detail_V2-1.jpg',
 work: media+'Poortvliet_Schoonmaak_Glazenwasser_ervaring_vriendelijk_snel_V2.jpg',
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
export const eras = [['1942','De oorsprong','Twee glazenwassers starten in Amsterdam.'],['1961','Een nieuwe koers','Overname door Jaap Poortvliet en Hein Grim; uitbreiding naar kantoren.'],['1993','Volgende generatie','Danny Poortvliet neemt het roer over.'],['2014','Nieuwe expertise','Brian Jungblut neemt het bedrijf over.']];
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
