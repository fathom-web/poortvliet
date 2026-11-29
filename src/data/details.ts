import {services,serviceId} from './company';
const detailRows = [
  [
    "schoonmaak",
    [
      "Kantoor- en interieuronderhoud",
      "Sanitaire hygiëne",
      "Periodieke dieptereiniging"
    ],
    "Eenmalig of op contractbasis, afgestemd op gebruik en gewenste frequentie."
  ],
  [
    "glasbewassing",
    [
      "Ramen en kozijnen",
      "Gevelglas en atria",
      "Osmosebewassing en hoogwerkers"
    ],
    "Voor hoge ramen gebruikt Poortvliet onder meer telewash met een telescoopsteel of een hoogwerker. De bereikbaarheid van de gevel bepaalt de werkwijze."
  ],
  [
    "vloeronderhoud",
    [
      "Tapijt en textiel",
      "PVC, linoleum en hout",
      "Rubber, tegels en natuursteen"
    ],
    "Een materiaaltest bepaalt de passende behandeling."
  ],
  [
    "gevel-en-hogedrukreiniging",
    [
      "Gevels en terrassen",
      "Parkeerruimtes",
      "Bedrijfsvloeren en laadperrons"
    ],
    "Druk en temperatuur worden afgestemd op het materiaal."
  ],
  [
    "opleveringsschoonmaak",
    [
      "Verwijderen van bouwstof",
      "Resten van verf en lijm",
      "Tussentijdse en eindinspecties"
    ],
    "Ondersteuning tijdens bouw en bij de eindoplevering."
  ],
  [
    "mutatieonderhoud-en-deelrenovatie",
    [
      "Techniek en installaties",
      "Bouwkundig herstel",
      "Afwerking en eindreiniging"
    ],
    "Coördinatie van meerdere disciplines voor gebruiksklare oplevering."
  ],
  [
    "huismeester-en-handyman",
    [
      "Inspectierondes",
      "Kleine reparaties",
      "Leverancierscoördinatie"
    ],
    "Vaste of periodieke ondersteuning op locatie."
  ],
  [
    "schilderwerken",
    [
      "Binnen- en buitenschilderwerk",
      "Houtrotherstel",
      "Planmatig onderhoud"
    ],
    "Afwerking en bescherming gecombineerd met gebouwonderhoud."
  ],
  [
    "ventilatiereiniging",
    [
      "Mechanische ventilatie",
      "WTW-installaties",
      "Kanaalreiniging en vervanging"
    ],
    "Bij mechanische ventilatie gaat het onder meer om de box, kanalen en ventielen. Bij warmteterugwinning komen ook de warmtewisselaar en de filters aan bod."
  ],
  [
    "cleanrooms-en-datacenters",
    [
      "Gecontroleerde ruimtes",
      "Technische ruimtes",
      "Werkprotocollen en registratie"
    ],
    "De uitvoering wordt afgestemd op de geldende eisen van de locatie."
  ],
  [
    "wasservice",
    [
      "Hand- en theedoeken",
      "Microvezeltextiel",
      "Voorbehandelde labjassen"
    ],
    "De klant autoclaveert labjassen vooraf; Poortvliet verzorgt de wasserij en logistiek."
  ],
  [
    "plaagdierbeheersing",
    [
      "Preventieve inspectie",
      "Detectie en monitoring",
      "Bestrijding en nazorg"
    ],
    "Preventie, registratie en gerichte maatregelen staan centraal."
  ],
  [
    "algen-en-mosbestrijding",
    [
      "Terrassen en paden",
      "Gevels en galerijen",
      "Daken"
    ],
    "Materiaalbewuste verwijdering van groene aanslag."
  ],
  [
    "disposables-en-dispensers",
    [
      "Sanitaire artikelen",
      "Lab- en kantoorbenodigdheden",
      "Kantineproducten"
    ],
    "Levering en optioneel voorraadbeheer."
  ],
  [
    "kwaliteitsmetingen-en-projectadvies",
    [
      "Audits en inspecties",
      "Werkprogramma’s en protocollen",
      "Projectbegeleiding"
    ],
    "Ondersteuning van onderhoudsprocessen met praktische controles."
  ],
  [
    "cleanrooms",
    [
      "Gecontroleerde werkomgeving",
      "ISO- en GMP-gerelateerde werkwijzen",
      "Registratie van uitgevoerde werkzaamheden"
    ],
    "De vereiste classificatie en concrete protocollen worden vooraf afgestemd."
  ],
  [
    "datacenters",
    [
      "Serverruimtes",
      "Technische omgevingen",
      "Specialistische reiniging"
    ],
    "Werkzaamheden worden afgestemd op de technische omgeving en locatie-eisen."
  ]
] as [string,string[],string][];
export const detailServices = [...services, ['Cleanrooms','Specialistische schoonmaak in gecontroleerde omgevingen.','Specialistisch'], ['Datacenters','Reiniging van serverruimtes en technische omgevingen.','Specialistisch']].map(s=>{const slug=serviceId(s[0]);const row=detailRows.find(d=>d[0]===slug);if(!row)throw new Error('Missing detail: '+slug);return {slug,title:s[0],description:s[1],group:s[2],items:row[1],approach:row[2]};});
export const base=import.meta.env.BASE_URL.replace(/\/$/,'')+'/';
export const serviceUrl=(name:string)=>base+'diensten/'+serviceId(name)+'/';
