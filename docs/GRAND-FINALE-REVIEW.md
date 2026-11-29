# Grand Finale — release review (29 november 2026)

## Implemented
- Refined editorial red/white/anthracite design across existing pages.
- Cinematic homepage typography, photograph rotation with pause/play, responsive controls, subtle parallax, shared staggered reveals and reduced-motion behavior.
- Gallery with three verified photos from the official website: floor maintenance, a company van in Amsterdam and specialist lift shaft cleaning.
- Two local landing routes with original paths: /kantoorschoonmaak-amsterdam/ and /schoonmaakbedrijf-amsterdam-zuidoost/.
- Existing interactive quote preparation, pre-scan, service search, FAQ and history retained; forms do not submit data to any external service.
- Automated HTML checks plus Playwright Chromium smoke tests at 390, 768 and 1440 pixels; all expected 30 routes, overflow, service and FAQ filters, mobile menu, history, form validation, summary download and no-JS fallbacks. External requests intentionally blocked in browser tests. Tests run in GitHub Actions before any preview deployment.

## Verified source references
- https://jpoortvliet.nl/
- https://jpoortvliet.nl/kantoorschoonmaak-amsterdam/
- https://jpoortvliet.nl/schoonmaakbedrijf-amsterdam-zuidoost/
- https://jpoortvliet.nl/gratis-pre-scan-schoonmaak-procesmanagement-amsterdam/
- Source image URLs are recorded in WorkGallery.astro and local.ts; they were inspected, not copied into the repository.
- The homepage navigation links https://jpoortvliet.nl/?page_id=6050 and https://jpoortvliet.nl/vve-schoonmaak-amsterdam/ returned 404 in the source inspection. Do not invent their contents. Review with owner before migration.

## Limitations
The local execution environment cannot resolve external hosts, so npm installation, lockfile generation, Astro build, browser tests and Lighthouse could not be executed there. The GitHub Pages demo URL could not be opened through the web lookup. CI has been configured, not assumed successful. Review actual Actions results before merging the branch. Image and logo rights, official logo, local responsive image optimization, inaccessible source content, complete URL mapping, production privacy review, browser screenshots and measured performance remain open. No before/after pair was verified, so none was fabricated.

## Deployment and rollback
Changes are in grand-finale; the original live business website is untouched. Once CI passes, merge into main to trigger the authorized GitHub Pages preview deployment. The existing main before this work was 06c732e63b3ba2ca556dca5be33ae8b41c45593f. If a merged preview needs rollback, revert the merge commit instead of force-pushing. Production launch requires separate approval. Keep the demo noindex.
