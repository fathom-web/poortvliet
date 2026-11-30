import {photos,eras} from './company';
export const fullFaq=[
["Hoe snel kan een opdracht starten?","Na inspectie en akkoord wordt een startdatum bepaald op basis van capaciteit en omvang."],
["Zijn meerdere vestigingen mogelijk?","Ja, Poortvliet organiseert dit met centrale planning en vaste teams."],
["Eenmalig of contractonderhoud?","Eenmalig voor een specifieke situatie; contractonderhoud op afgesproken momenten."],
["Hoe wordt schade aan materialen voorkomen?","Een voorafgaande materiaalcontrole helpt de juiste methode te bepalen."],
["Zijn milieuvriendelijke oplossingen mogelijk?","Ja, in overleg worden passende producten en methoden gekozen."],
["Hoe werken jullie in specialistische ruimtes?","Met locatiegebonden protocollen, passende materialen en registratie."],
["Moet ik zelf aanwezig zijn?","Meestal niet, mits de toegang vooraf geregeld is."],
["Wat bij een kwaliteitsmelding?","Poortvliet bespreekt de melding en plant zo nodig een herstelactie."],
["Kan onderhoud buiten kantooruren?","Afhankelijk van de locatie en werkzaamheden zijn flexibele werktijden mogelijk."],
["Moet ik materialen leveren?","Poortvliet neemt zelf middelen en apparatuur mee, tenzij anders afgesproken."],
["Zijn medewerkers opgeleid en verzekerd?","De officiële site vermeldt vakopleidingen, relevante certificeringen waar nodig en bedrijfsverzekeringen."],
["Hoe vaak is onderhoud nodig?","De frequentie hangt af van gebruik, ligging en vervuiling."],
["Hoe wordt de prijs bepaald?","Oppervlakte, locatie, gebruik, frequentie en specialistische eisen bepalen de offerte."],
["Voor welke locaties werken jullie?","Onder meer kantoren, VvE’s, instellingen en technische omgevingen."],
["Welke diensten bieden jullie?","Reguliere en specialistische reiniging, onderhoud en facilitaire ondersteuning."]
];
export const infoPages=[
{slug:'over-ons',title:'Over Poortvliet',label:'ONS VERHAAL',intro:'Een Amsterdamse onderneming met wortels in 1942.',sections:[['Van glazenwasserij naar onderhoudspartner','Poortvliet begon met glasbewassing en groeide uit tot een veelzijdige dienstverlener.'],['Van particulieren naar kantoren','In 1961 gingen Jaap Poortvliet en Hein Grim ook voor kantoren werken. Daarna bouwden Jaap en Jopie de glazenwasserij samen verder uit.'],['Brian Jungblut','Sinds 1 januari 2014 leidt Brian Jungblut het bedrijf. Hij werkt sinds 1999 in de schoonmaakbranche en is gespecialiseerd in ventilatiereiniging. Voor overleg over een gebouw is hij rechtstreeks bereikbaar op het bedrijfsnummer.']],photo:photos.team,cta:'historie',ctaLabel:'Ontdek onze historie'},
{slug:'historie',title:'Historie van J. Poortvliet BV',label:'ONZE GESCHIEDENIS',intro:'Van twee glazenwassers in het centrum van Amsterdam tot een landelijk opererend schoonmaakbedrijf.',sections:eras.map(([year,title,...paragraphs])=>[year+' — '+title,...paragraphs]),cta:'over-ons',ctaLabel:'Meer over Poortvliet'},
{slug:'werken-bij',title:'Werken bij Poortvliet',label:'KENNISMAKEN',intro:'Interesse in schoonmaak, glasbewassing of specialistisch onderhoud?',sections:[['Maak kennis','Stuur ons een e-mail om kennis te maken.']],external:'mailto:info@jpoortvliet.nl',ctaLabel:'Mail voor een kennismaking'},
{slug:'contact',title:'Contact in Duivendrecht',label:'CONTACT',intro:'Bespreek uw locatie, wensen of onderhoudsvraag.',sections:[['Bezoekadres','Kloosterstraat 1A, 1115 BJ Duivendrecht'],['Bedrijfsgegevens','KvK 33180465 · Vestigingsnr 000019948751']],external:'mailto:info@jpoortvliet.nl',ctaLabel:'Stuur een e-mail'},
{slug:'offerte',title:'Een offerte op maat',label:'PRIJSOPGAVE',intro:'Een prijsopgave die aansluit op uw organisatie en locatie.',sections:[['Wat bepaalt de prijs?','Type locatie, oppervlakte, gebruik, frequentie en werkzaamheden.'],['De volgende stap','Mail uw aanvraag met de ingevulde gegevens naar Poortvliet.']],cta:'offerte',ctaLabel:'Vraag een offerte aan'},
{slug:'pre-scan',title:'Gratis pre-scan',label:'KWALITEIT & PROCES',intro:'Breng mogelijke knelpunten in uw schoonmaakproces in kaart.',sections:[['Locatie en situatie','De bestaande scan vraagt naar locatie, gebruik en organisatie van de schoonmaak.'],['Signalen en uitkomst','De scan geeft een eerste risico-indicatie en verbeterpunten.'],['Vervolgafspraak','Poortvliet kan op basis van de uitkomst een gesprek plannen.']],cta:'pre-scan',ctaLabel:'Start de pre-scan'},
{slug:'faq',title:'Veelgestelde vragen',label:'GOED OM TE WETEN',intro:'Antwoorden op vragen over diensten, planning en kwaliteit.',sections:[],cta:'contact',ctaLabel:'Stel uw vraag'}
];
