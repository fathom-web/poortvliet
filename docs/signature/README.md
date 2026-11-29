# Poortvliet 4.1 · Signature Edition

## Visuele controle

In Chromium zijn veertien pagina’s van de publieke 4.0-demo bekeken op telefoon- en desktopformaat. De contactbladen tonen in leesvolgorde contact, dienstencatalogus, cleanrooms, glasbewassing, FAQ, historie, homepage, kantoorschoonmaak, offerte, over ons, pre-scan, privacy, Zuidoost en werken bij.

| Breedte | Publieke 4.0 | Gebouwde 4.1 |
|---|---|---|
| 390 px | [Voor](voor-390.jpg) | [Na](na-390.jpg) |
| 1440 px | [Voor](voor-1440.jpg) | [Na](na-1440.jpg) |

De rode drukvlakken, compacte kopletter en de bedrijfswagen maakten de homepage herkenbaar. De binnenpagina’s herhaalden veelal dezelfde brede introductie, genummerde werkzaamheden, lege tussenruimte en een tweede oproep met ‘Meer weten?’. Op beide lokale landingspagina’s was de extern geladen foto in de eerste opname nog afwezig. Op mobiel schoof de tijdlijn het laatste jaartal naar een losse regel.

De bijgewerkte tijdlijn maakt het gekozen jaar zelf tot opschrift. De opening van de glas- en vloerpagina toont de handeling of het materiaal. De drie lokale pagina’s halen hun foto van dezelfde host. Op de homepage neemt de oorspronkelijke bedrijfsnaam de plaats in van twee opeenvolgende algemene introducties. Een kleine schuine snede in het beeldkader en de contactkaart verwijst naar de steel in het oorspronkelijke beeldmerk. Het bedrijfslogo zelf is identiek.

[Historie voor](historie-voor-390.jpg) · [Historie na](historie-390.jpg) · [Interactieve doorsnede](gebouw-390.jpg)

## Beweging en bediening

Een dienstnaam uit het register of de catalogus loopt door naar de titel op de detailpagina via een native gedeelde overgang. De schuine beeldrand in de paginaovergang gebruikt hetzelfde motief als het fotokader. De beeldreeks, de fotobijschriften, de mobiele navigatie, het jaartal en de uitklapbare lijsten reageren op de bediening. De generieke scroll-reveals zijn verwijderd. De openingsfoto verschuift maximaal 18 pixels bij scrollen. Bij een voorkeur voor minder beweging blijven de functies direct bedienbaar. Animatie van uitklaphoogte, discrete CSS-overgangen en documentovergangen zijn progressieve uitbreidingen afhankelijk van de browser.

De tekening heeft gekoppelde klikzones over raam, interieur en vloer. Hover en toetsenbordfocus accentueren het bouwdeel en tekenen de bijbehorende aanwijslijn. Ieder bouwdeel en ieder bijschrift zijn een directe link naar de dienst, ook zonder JavaScript.

## Iteraties en verificatie

De eerste breedtecontrole vond een overloop bij ‘Alle diensten’ op 320 px. De tweede uitvoering verkleint deze ene kop op smalle schermen. De eerste Lighthouse-meting vond de kopletter en de grote openingsfoto terug in de laadtijd. De eindversie laadt een WOFF2-letterbestand vooraf, kiest uit drie fotobreedtes en gebruikt een kleinere uitsnede voor de contactkaart.

De Astro-build en HTML-controle omvatten 31 routes inclusief 404. De controle toetst interne links, ankers, mediabestanden, titels, omschrijvingen, taal, één H1 en noindex per pagina. De browsercontroles omvatten menu en Escape, zoekfilters, tijdlijn, gebouwlinks, offertevoorselectie, stappen en download, pre-scan, terugnavigatie, reduced motion en no-JS. Er zijn geen echte formulieren ingestuurd. Mobiel en tablet zijn geëmuleerd. WebKit is de Linux-testbrowser van Playwright. Een fysieke iPhone en Safari op macOS zijn niet gemeten.

## Gemeten snelheid

Lighthouse 13.6.0 met Chromium, mobiele standaardinstellingen en gesimuleerde throttling. Elke rij is één cold-load labmeting op een lokaal via HTTP geserveerde statische build. De resultaten zijn geen veldmetingen op het publieke domein.

| Pagina | Performance | Toegankelijkheid | Best practices | LCP |
|---|---:|---:|---:|---:|
| Homepage 4.0 | 87 | 100 | 100 | 3,8 s |
| Homepage 4.1 | 98 | 100 | 100 | 2,4 s |
| Glasbewassing 4.1 | 99 | 100 | 100 | 2,1 s |
| VvE Amsterdam 4.1 | 99 | 100 | 100 | 2,0 s |

Op de homepage daalde de gemeten CLS van 0,08 naar 0. De nieuwe demo blijft noindex. Het [bron- en redirectoverzicht](migratie.md) beschrijft de negen bronpagina’s, de dienstendekking, de nieuwe VvE-route, de externe linkcontrole en de resterende vragen rond formulieren en documenten.

De volledige suite slaagde zowel met Chromium als met WebKit op 320, 390, 430, 768, 1024, 1440 en 1920 px. Een aanvullende test met beweging ingeschakeld controleerde openen en sluiten met Escape, wisselen via gesimuleerde swipe-events en het omschakelen naar reduced motion tijdens de beeldwissel. De bestaande testopdracht ondersteunt WebKit via `TEST_BROWSER=webkit npm run test:browser`.
