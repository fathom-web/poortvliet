# Content- en broninventarisatie — 29 november 2026

De officiële website is leidend. De 17 dienstpagina's zijn beknopte samenvattingen; de volledige migratie van alle broninhoud, metadata en URL's is nog niet uitgevoerd.

## Bronnen en doelpagina's
| Bron | Demo |
|---|---|
| https://jpoortvliet.nl/ | /, /diensten/, /diensten/*, /over-ons/, /historie/ |
| https://jpoortvliet.nl/contact/ | /contact/, /werken-bij/ |
| https://jpoortvliet.nl/prijsopgave/ | /offerte/ |
| https://jpoortvliet.nl/gratis-pre-scan-schoonmaak-procesmanagement-amsterdam/ | /pre-scan/ |
| https://jpoortvliet.nl/meest-gestelde-vragen/ | /faq/ |
| https://jpoortvliet.nl/wp-content/uploads/2024/04/Privacy_verklaring_JPoortvliet-1.pdf | officiële link vanaf /privacy/ |
| https://jpoortvliet.nl/cookieverklaring-jpoortvliet/ | officiële link vanaf /privacy/ |

De officiële navigatie bevat ook afzonderlijke landingspagina's voor audit/pre-scan, kantoren, Amsterdam Zuidoost en VvE. Hun exacte URL's, teksten, metadata en redirects moeten in Codex worden geïnventariseerd. Verwijder geen bestaande landingspagina's tijdens een migratie.

## Fotografie
Vier bestaande foto's onder https://jpoortvliet.nl/wp-content/uploads/2017/01/ zijn tijdens de broncontrole bereikbaar gebleken: Poortvliet_Schoonmaak_Glazenwasser.jpg, Poortvliet_Schoonmaak_Glazenwasser_betrouwbaar_V2.jpg, Poortvliet_Schoonmaak_Glazenwasser_oog_voor_detail_V2-1.jpg, Poortvliet_Schoonmaak_Glazenwasser_ervaring_vriendelijk_snel_V2.jpg. Ze worden op de demo extern geladen; niet gekopieerd. Vraag toestemming voor verdere publicatie, verwerking en lokale WebP/AVIF-versies, inclusief portretrechten. De originele logobron is nog niet geverifieerd; het huidige woordmerk en favicon zijn concepten.

## Te verifiëren met eigenaar
- De privacyverklaring van april 2024 noemt een ander adres en telefoonnummer dan de actuele contactpagina. Laat de eigenaar dit beoordelen en actualiseren.
- Certificeringen, claims, dienstenomvang, medewerkersgegevens en eventuele vacatures.
- De officiële pre-scan bevat een eigen score; de demo berekent geen vervangende score.
- De nieuwe contact-/offertepagina's sturen niets in; gebruik de officiële formulieren.
- Voor/na-fotoparen zijn niet bevestigd.

## Grand Finale update
- https://jpoortvliet.nl/kantoorschoonmaak-amsterdam/ → /kantoorschoonmaak-amsterdam/
- https://jpoortvliet.nl/schoonmaakbedrijf-amsterdam-zuidoost/ → /schoonmaakbedrijf-amsterdam-zuidoost/
- https://jpoortvliet.nl/?page_id=6050 and https://jpoortvliet.nl/vve-schoonmaak-amsterdam/ returned 404 during source verification; review with owner.
- Three verified original photos used in the gallery, still linked externally. See src/components/WorkGallery.astro.
