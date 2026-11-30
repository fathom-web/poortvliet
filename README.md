# Poortvliet 4.2 — Business & Authenticity Edition

Onafhankelijk ontwerpconcept op basis van https://jpoortvliet.nl/. Geen officiële website. De huidige productieomgeving wordt niet aangepast.

## Preview
https://fathom-web.github.io/poortvliet/ — beschikbaarheid afhankelijk van GitHub Pages en een geslaagde deployment.

## Lokaal
Gebruik Node.js 22, `npm install` (of `npm ci` met lockfile), `npm run dev`. Voor een productieachtige preview: `npm run build`, `python3 scripts/check-build.py`, `npm run preview`. De preview gebruikt het basispad /poortvliet/.

## Architectuur
Astro static output, gedeelde layout, centrale bedrijfsgegevens, 17 dienstpagina's, zoekfuncties, browser-only offertevoorbereiding en pre-scan, interactieve historie. Geen database, eigen backend, AI of analytics. Aanvragen uitsluitend via de officiële website. De bestaande bedrijfsfotografie wordt met toestemming lokaal geleverd.

## Publicatie
GitHub Actions bouwt en valideert de preview voor deployment. In Settings > Pages moet GitHub Actions als bron zijn ingesteld. De workflow publiceert alleen vanaf main of via een handmatige run op main. Alle HTML-pagina's blijven noindex. Geen productie-DNS wijzigen.

## Handoff
- AGENTS.md: permanente projectinstructies.
- docs/CONTENT-INVENTORY.md: bronnen, inventarisatie en openstaande content-/rechtenvragen.
- docs/RELEASE-CHECKLIST.md: acceptatie en productiegates.
- docs/CODEX-GRAND-FINALE.md: eindopdracht voor Codex.

De ontwerpvergelijking, browsertests, Lighthouse-metingen en URL-mapping staan in [de oplevering van versie 4.1](docs/signature/README.md).

De [oplevering van versie 4.2](docs/business/README.md) bevat de zakelijke ontwerpcontrole, de contentmatrix, de metingen en de voorbereiding van een mogelijke productiemigratie.
