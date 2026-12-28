# Issue #209 — Migrate Theorvane site domains to theorvane.dev

## Scope

Replace active former Theorvane `.tech` URLs with `theorvane.dev` across app metadata, canonical URLs, OpenGraph and Twitter metadata, JSON-LD, sitemap, robots, product links, documentation, tests, and workspace contract assertions. Keep `openscene.app` as the OpenScene primary domain and preserve the legacy `openvideo.theorvane.tech` redirect references.

Add Google Search Console verification metadata (`verification.google`) to `apps/theorvane/app/layout.tsx` with the supplied token, and cover it in the Theorvane SEO test.

## Non-goals

Do not change DNS, Vercel project or domain settings, secrets, or release promotion state. Do not merge or promote to `main`.

## Verification

Run focused tests, `npm test`, `npm run lint`, `npm run typecheck`, `npm run build`, and `git diff --check`. Confirm with `git grep` that remaining former-domain references are limited to the legacy OpenScene hostname and its historical note.
