# Poortvliet 2.0 — Codex Grand Finale

## Context
This is an existing, reviewable Astro codebase, not a greenfield website. Read AGENTS.md, README.md, docs/CONTENT-INVENTORY.md and docs/RELEASE-CHECKLIST.md. The demo has 17 service detail pages, shared navigation/layout, four existing photos loaded from their source, browser-only interactions, privacy and 404 pages. Keep the static architecture.

## Execution priorities
1. Establish baseline: inspect the real repository and GitHub Actions, generate and commit the npm lockfile, install dependencies, run the build and Python HTML validator. Resolve failures before visual work.
2. Complete factual migration: verify all source URLs (including the four SEO landing pages), content, FAQ, service descriptions and contact/form destinations. Map redirects; do not copy unsupported claims. Review official logo and approved original assets; do not download/repackage protected images without permission. If approved, generate responsive WebP/AVIF with correct dimensions and fallbacks.
3. Art direction: create a distinctive premium Dutch B2B design with original red/white identity, editorial composition, authentic photography, generous spacing and intentional typography. Avoid generic SaaS patterns and fabricated metrics/testimonials. Retain all working functionality.
4. Motion: cinematic hero, elegant image transitions, restrained parallax, staggered entrance animations, animated timeline and detail reveals. Prefer native CSS/JS where adequate; GSAP if justified. Preserve reduced-motion, no-JS access and keyboard/touch controls. Only use before/after photos verified to represent the same site and treatment.
5. Quality: browser-test all routes at 390px, 768px and 1440px and relevant browsers. Test menus, links, FAQ/search, filter, wizard navigation/validation, download, clipboard, history, no-JS, reduced motion and error page. Do not send live form submissions. Measure Lighthouse and report actual scores. Target 95+ performance/accessibility/best practices; SEO target for production only.
6. Production readiness: keep preview noindex and clearly labeled. Prepare but do not activate production SEO/canonical URL/sitemap/root robots configuration, hosting, redirect map and rollback plan. Reconcile legal documents with owner. No production changes, DNS, backend, AI, analytics or new paid services.
7. Deliver a clean feature branch and reviewable changes, screenshots, test logs and unresolved risks. Update documentation. Merge/publish preview only under the existing authorized workflow and review process.

## Acceptance
No broken internal routes, no fabricated claims, no accidental form submissions or tracking, no loss of functionality, no production deployment. Record what was actually tested versus still outstanding.
