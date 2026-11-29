# Bronvergelijking en migratievoorbereiding

De openbare WordPress-paginacollectie van jpoortvliet.nl leverde negen gepubliceerde pagina’s. De onderstaande paden zijn relatief aan hun eigen domein. De demo gebruikt de prefix /poortvliet/. Deze tabel is een voorstel voor de productiehost. Er zijn geen redirects geactiveerd.

| Bestaand pad | Beoogde bestemming | Inhoud en migratiebesluit |
|---|---|---|
| / | / | Startpagina, vestigingsplaats, historie en expertise. De ankers #home, #expertise en #historie blijven bruikbaar. |
| /kantoorschoonmaak-amsterdam/ | zelfde pad | Kantoorruimtes, programma en frequentie. Lokale bedrijfsfoto. |
| /schoonmaakbedrijf-amsterdam-zuidoost/ | zelfde pad | Bedrijven, VvE’s en beheer. Liftschachtfoto uit de bestaande bibliotheek. |
| /vve-schoonmaak-amsterdam/ | zelfde pad | Toegevoegd na verificatie van de werkende bron. Rondgang, meldingen van bewoners, gemeenschappelijke ruimten en programma per ruimte. |
| /contact/ | zelfde pad | Telefoon, e-mail, adres, KvK en vestigingsnummer. Het officiële formulier accepteert een pdf. De demo linkt naar dat formulier. |
| /prijsopgave/ | /offerte/ | Voorbereiding en download in de demo. Houd het bestaande formulier bereikbaar op een eigen eindpunt vóór een eventuele permanente redirect. |
| /gratis-pre-scan-schoonmaak-procesmanagement-amsterdam/ | /pre-scan/ | Lokale voorbereiding en signalen. De officiële scan geeft een eigen risicoscore. Behoud de officiële scan vóór een eventuele redirect. |
| /meest-gestelde-vragen/ | /faq/ | Vijftien beknopte antwoorden over onder meer startdatum, contract, planning, kwaliteitsmelding en offerte. Voor productie is een 301 naar de FAQ mogelijk. |
| /cookieverklaring-jpoortvliet/ | huidig document behouden | Officiële cookie-informatie blijft bereikbaar via /privacy/. Laat juridische teksten beoordelen voor het uiteindelijke domein. |

De veertien benoemde dienstgroepen op de oorspronkelijke homepage corresponderen met schoonmaak, glasbewassing, vloeronderhoud, gevel-/hogedrukreiniging, oplevering, mutatieonderhoud, huismeester, schilderwerken, ventilatie, algen-/mosbestrijding, disposables, kwaliteitsmetingen, wasservice en plaagdierbeheersing. De demo heeft daarnaast de bestaande specialistische routes voor cleanrooms, datacenters en hun gecombineerde overzicht. De dienstpagina’s vatten de werkzaamheden samen. De primaire bron noemt onder meer telewash en hoogwerkers bij glas en afzonderlijke werkzaamheden aan MV- en WTW-installaties.

De historische tijdlijn vult 1942, 1993 en 2014 aan met de oorspronkelijke bedrijfsnaam, de familieopvolging en Brian Jungbluts achtergrond in ventilatiereiniging. De huidige personeelsomvang is niet vastgesteld. De ontwerpversie doet daarover geen uitspraak.

De officiële privacy-pdf van april 2024 blijft onder de oorspronkelijke wp-content-URL bereikbaar. De huidige contactpagina is leidend voor de bedrijfsgegevens op de demo. De eerder vastgelegde afwijking met de pdf vraagt controle van de eigenaar bij een productiemigratie.

Alle externe bestemmingen van links in de 31 gebouwde HTML-pagina’s en de negen bronpagina’s zijn met een HTTP GET gecontroleerd. Alle twaalf unieke URL-varianten gaven HTTP 200 na eventuele doorverwijzing. De oude navigatieverwijzing /?page_id=6050 gaf afzonderlijk 404. Laat die bij een migratie naar de geverifieerde VvE-pagina verwijzen zodra de eigenaar de oorspronkelijke bestemming bevestigt.

Bij productieovergang eerst de doorstroom van formulieren en downloads testen, daarna de definitieve canonical-URL’s en sitemap op het productiedomein instellen en historische paden daar controleren. De demo houdt op elke route noindex,nofollow.
