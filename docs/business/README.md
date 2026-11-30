# Poortvliet 4.2 · Business & Authenticity Edition

## Wat veranderde voor een opdrachtgever?

Een beheerder ziet in de opening direct schoonmaak, glasbewassing, gebouwonderhoud en specialistische reiniging. Op mobiel belt de vaste headerlink Brian Jungblut. In de dienstpagina’s staan de vragen die helpen om de opdracht af te bakenen. Wie al een aanvraag wil doen, bereikt vanuit de dienst direct de officiële prijsopgave. De bestaande wizard kan nog steeds een aanvraag met de betreffende dienst voorbereiden.

## Ontwerpcontrole

Alle 31 routes van de publieke 4.1-demo zijn in Chromium geopend en vastgelegd op 390 en 1440 px. Op de lokale 4.2-build zijn twee visuele rondes uitgevoerd. De contactbladen tonen alle paginatypen, inclusief de 17 dienstpagina’s en de foutpagina.

| Perspectief | Bevinding op de publieke demo | In de oplevering |
|---|---|---|
| Art direction | Het affiche en beeldmerk waren herkenbaar. Veel dienstpagina’s hadden daaronder dezelfde titel ‘Werkzaamheden’ en een identiek contactblok. | De dienstinhoud geeft de kop. Fotodiensten hebben een beeldkader, materiaal- en installatiediensten een vergelijking, beheerpagina’s een gerichte intake. |
| UX | De tekeningen waren toegankelijk als links, maar boden slechts drie ingangen. De automatische fotoreeks miste een zichtbare hervatknop. | Zeven aanklikbare gebouwonderdelen met bijschriften en aanwijslijnen. Pauze en hervatten delen één vaste knop; selectie en swipe blijven beschikbaar. |
| Zakelijke bezoeker | ‘Glas & gebouw’ gaf op zichzelf te weinig informatie. De algemene contacttekst vertelde niet wie opneemt. | De toelichting onder de kop benoemt vier werkgebieden. Rechtstreeks bellen naar Brian wordt ondersteund door de oorspronkelijke homepage. De bedrijfsfoto’s krijgen geen onbevestigde persoonsnamen. |
| Frontend | De catalogus en no-JS-navigatie moesten ook op 320 px bruikbaar blijven. Canonical, sitemap en bedrijfsdata ontbraken. | Directe SVG-links zonder scripts, no-JS-menu scrollt met de pagina, eigen canonical per route, Organization-data, deelmetadata en een statische sitemap. |

**Eerste visuele ronde.** Op de offertepagina verwees de nieuwe bovenste actie naar het echte formulier, maar de toelichting en zijbalk herhaalden die keuze. De voorbereiding begon pas onder twee tekstblokken. Het pijlsymbool op de knop renderde als een ontbrekend teken.

**Tweede visuele ronde.** De officiële actie staat bovenaan met de bestaande CSS-pijl. De secundaire link springt naar de lokale wizard. De zijbalk vertelt wat er met de antwoorden gebeurt. Het lange laatste staplabel is ingekort tot ‘Overzicht’. Het jaar staat in het imprint van de homepage en de mobiele header biedt één directe belactie.

[Publieke 4.1, desktop](voor.jpg) · [Eerste ronde, mobiel](ronde-1.jpg) · [4.2, desktop](na.jpg) · [Offerte op 390 px](offerte-mobiel.jpg) · [Gebouwdoorsnede op 320 px](doorsnede-320.jpg)

## Controles

- Statische Astro-build, HTML- en linkcontrole op 31 routes. Twaalf unieke externe URL-varianten uit de demo en de broninventaris gaven HTTP 200. De sitemap telt dertig inhoudelijke routes. De 404 ontbreekt daarin. Canonical, JSON-LD en noindex zijn per route uitgelezen.
- De volledige Chromium- en WebKit-suite slaagde op 320, 390, 430, 768, 1024, 1440 en 1920 px. De suite controleert onder meer horizontale overflow, menu, dienstselectie, FAQ, historie, offertewizard, download, pre-scan, terugnavigatie, reduced motion en no-JS.
- Aanvullende browserchecks op de zeven SVG-dienstlinks zonder JavaScript, fotografie met toetsenbord, automatische doorloop, pauze, hervatten, verandering van bewegingsvoorkeur en gesimuleerde swipe-events. Per-route axe-scan op 390 px met de WCAG 2 A/AA- en 2.1 AA-regels leverde nul automatische bevindingen op. Een geautomatiseerde scan is geen volledige toegankelijkheidsaudit.
- De testen gebruikten Playwright met Linux WebKit en Chromium. Er was geen fysieke iPhone beschikbaar. De officiële formulieren zijn alleen als link gecontroleerd. Er is geen aanvraag verzonden.

## Lighthouse

Lighthouse 13.6.0, mobiele standaardconfiguratie met gesimuleerde throttling, lokaal via HTTP geserveerde eindbuild. Eén cold-load run per pagina. Dit zijn labmetingen.

| Pagina | Performance | Toegankelijkheid | Best practices | LCP | Performance 4.1 |
|---|---:|---:|---:|---:|---:|
| Homepage | 99 | 100 | 100 | 2,3 s | 98 |
| Glasbewassing | 99 | 100 | 100 | 2,2 s | 99 |
| VvE Amsterdam | 98 | 100 | 100 | 2,3 s | 99 |

De VvE-landing meet één punt lager dan in 4.1; één run bepaalt geen structurele trend. De demo blijft noindex. De fysieke iPhone-controle, de juridische actualisatie van de privacy-pdf en de veilige overgang van officiële formulieren blijven aandachtspunten vóór productie.

[Contentmatrix en bronnen](contentmatrix.md) · [Productiemigratie en diagnose Jekyll](productiemigratie.md)

De Nu HTML Checker is ook op alle gebouwde HTML-bestanden uitgevoerd. Daarbij zijn een ontbrekende groepsrol bij de fotobediening en een catalogusscript na het HTML-document hersteld. Bij de eindcontrole is uitsluitend de CSS-melding over de ondersteunde browserproperty view-transition-name gefilterd. De XML-sitemap is apart als XML geparseerd.
