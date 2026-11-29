# Project instructions — Poortvliet

## Non-negotiable
- Rebuild as a static Dutch corporate site. No database, backend, AI, authentication, tracking by default or paid runtime.
- Treat https://jpoortvliet.nl/ as the factual reference. The current live site must not be changed. The user has approved deployment of the GitHub Pages demo on main. Never change production or configure DNS without separate explicit approval.
- The repository is currently public: do not copy proprietary media, personal data or internal materials without permission. Use local approved assets; otherwise use clearly labeled concept visuals.
- Preserve the company's actual identity, tone and offerings. No fabricated clients, certifications, prices, statistics, testimonials or case studies.
- The current 2.0 RC is a multipage concept, not a full content migration. Read docs/CONTENT-INVENTORY.md and docs/RELEASE-CHECKLIST.md before changing content.

## Grand finale
1. Inventory source pages, navigation, URL paths, services and SEO metadata; create a source/target mapping and flag inaccessible pages or ambiguous facts. Preserve meaningful content and plan redirects.
2. Build a complete premium responsive static site with shared layouts, service detail templates, company story, pre-scan, quote request (no fabricated prices), FAQ and contact based on verified source pages. Review existing colors and logo before final design.
3. Create a cinematic visual language: restrained scroll reveals, architectural motion, interactive service cards, optional approved background footage, subtle page transitions. Motion must not block reading; support prefers-reduced-motion, touch, keyboard and no-JS fallbacks. Avoid scroll hijacking.
4. Prefer Astro, local CSS and native web APIs. Add Tailwind/GSAP only if beneficial and verify current compatible versions. Keep dependencies lean.
5. Optimize images, fonts, semantic HTML, metadata, canonical URLs, sitemap and accessibility. No fake form submissions: retain verified existing contact routes or clearly document an approved static form solution.
6. Run installation, build, type checks and browser tests where possible. Test mobile/desktop, reduced motion, links, keyboard, contrast and performance; record actual results. Commit lockfile.
7. Deliver a reviewable preview, documentation, deployment instructions and a list of unresolved content/rights issues. Do not modify production. GitHub Pages demo deployment from main is approved. Use a feature branch for unreviewed changes and validate before merging.
