# Release checklist — 2.0 RC (concept)

## Preview
- [x] Statische Astro-architectuur; geen eigen backend, AI, database, accounts of analysecode.
- [x] 27 inhoudelijke routes en een 404-route beoogd, inclusief privacy-informatie.
- [x] noindex,nofollow via gedeelde layout.
- [x] Officiële formulieren gekoppeld, geen automatische inzending vanuit demo.
- [x] Automatische HTML-controles toegevoegd: routes, interne links, ankers, titel, beschrijving, H1, taal, alt en noindex.
- [ ] Succesvolle GitHub Actions-run en live demo bevestigen.
- [ ] Lockfile maken en committen, dependencies controleren.
- [ ] Browser- en toegankelijkheidstests uitvoeren: desktop, mobiel, toetsenbord, no-JS, reduced motion, formulieren, 404, zoekfunctie.
- [ ] Werkelijke Lighthouse-metingen vastleggen, niet aannemen.
- [ ] Officieel logo en beeldrechten bevestigen; optimaliseer goedgekeurde lokale foto's.

## Productie (alleen met expliciete toestemming)
- [ ] Volledige broninventarisatie en URL/redirectplan; behoud bestaande zoekmachineposities.
- [ ] Productie-site/base, canonical URLs, XML-sitemap en robots op domeinroot instellen. Demo blijft noindex; geen demo-sitemap indienen.
- [ ] Goedgekeurde privacy-/cookieverklaring, hosting en gegevensstromen toetsen.
- [ ] Definitieve contentreview door Poortvliet.
- [ ] Formulieren end-to-end testen met toestemming, geen testaanvragen naar echte klanten.
- [ ] Rollbackplan, DNS en hosting bespreken. Huidige livewebsite niet wijzigen.
