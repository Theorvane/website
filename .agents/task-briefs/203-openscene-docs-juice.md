# Issue #203 — OpenScene Juice documentation and not-found redesign

- Owner: `sjungwon03`; integration target: `dev`; no merge or deployment authorized.
- Branch: `feature/203-openscene-docs-juice`, created from current `origin/dev` (`3313ea9`).
- Canonical Juice design anchors:
  - Landing anchor (`gen_9TdpAkWUVOf8T3oTudce1pEU`): SHA-256 `42b12f3f10a709eae9cb702155255fc910432c1b05c16e5121995b2d40a74cdd`
  - Docs Hub anchor (`gen_csOa9viRvMhW-9kwxMFfaDkc`): SHA-256 `f93508b9c44ea4ea23f4d5eb6f9f03e2742cbc3c457a2aabbc80bbdf91d492a1`
  - Docs Article anchor (`gen_o0WYqFGXUtIx_d7Jodr7w_Os`): SHA-256 `450775a68cb18c77941a591db1701f63b6d32c1cbc5f185167f9469be815f8f5`
- Scope: OpenScene bilingual documentation hub (`/docs`, `/docs/ko`), all 28 bilingual documentation article routes (`/docs/*`, `/docs/ko/*`), shared docs shell, and `not-found.tsx` route.
- Non-goals: landing page `/` changes, other monorepo apps, product runtime features, analytics changes, or release promotion/deployment.

## Implementation decisions

Port the Juice Docs Hub and Docs Article designs faithfully under `.juice-docs` in `apps/openscene/app/docs/docs.css`, reusing the self-hosted Inter 400/500 and JetBrains Mono 400 fonts in `public/juice/`. Unify the topbar at `64px` height inside the shared `92% / 1600px` container matching the live landing page. Keep the exact Juice palette (`#030303`, `#0d0c0d`, `#111111`, `#f5f5f5`, `#8b8b8b`, `#777777`, `#d4ff35`, `#eaff9a`, `#12100a`, `#332c14`, `#e8d27a`), using `--lead` (`#8b8b8b`) for small secondary text on dark surfaces so WCAG 2.1 AA contrast passes without inventing new colors.

Preserve 100% of existing EN and KO documentation content, canonical/hreflang metadata, TechArticle + BreadcrumbList JSON-LD, historical guide notice banner, versioned `v0.11.0` docs link, real repository URL (`https://github.com/Theorvane/openscene`), and documentation screenshots. Repair the pre-existing broken Korean same-page anchor in `/docs/ko/install` (`#ffmpeg-경로-지정` → `#ffmpeg-지정하기`). Add client-side mobile sidebar drawer (with Escape and focus restoration), fenced code copy buttons, right-hand "On this page" TOC with `IntersectionObserver` scroll-spy, and a Juice-styled `apps/openscene/app/not-found.tsx`.

## Red–green evidence

`apps/openscene/test/docs-juice.test.tsx` was added before implementation and initially failed to resolve `../app/not-found` alongside missing Juice hub/article/TOC/copy/drawer structures. After porting the docs shell, hub, article blocks, CSS, and `not-found.tsx`, all 11 OpenScene test files (54 tests) pass.
