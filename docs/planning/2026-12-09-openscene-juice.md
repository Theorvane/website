# OpenScene — owner-selected Juice redesign

Issue: #197. This owner-approved landing design supersedes the prior OpenScene landing visual direction. Existing published `v0.11.0` product boundaries remain authoritative; historical direction documents do not change the current released capability boundary.

The source is the original owner-provided Juice HTML, SHA256 `42b12f3f10a709eae9cb702155255fc910432c1b05c16e5121995b2d40a74cdd`. Its layout, typography, palette, spacing, editor presentation, workflow accordion, capability cards, split sections, tile clusters, FAQ and closing CTA are ported to React/TypeScript. All styling is scoped beneath `.juice`; local fonts use distinct family names so documentation typography is unaffected.

The source was inspected as untrusted input. No generated script is shipped or executed. Native disclosures work without hydration. Static local SVGs preserve the initial appearance of the source canvas wave formulas without perpetual animation. Inter 400/500 and JetBrains Mono 400 are self-hosted with their OFL licenses. The existing approved site script remains untouched.

The existing real editor and canvas WebP images remain uncropped, labeled development builds and linked to their original release screenshots. Their notices remain in `apps/openscene/public/screenshots/NOTICE.txt`. The interview image comes from the original design (`https://images.tryjuice.ai/assets/gen_9TdpAkWUVOf8T3oTudce1pEU/0.jpg`), is locally optimized as `public/juice/interview.webp`, and is visibly labeled an AI-generated illustration rather than OpenScene output. Generated provider portraits were replaced with supported connection names to avoid suggesting endorsements or unsupported integrations.

The hero offers a platform chooser rather than guessing macOS hardware. Windows/Linux anchors expand the native download disclosure in the browser. Five existing asset URLs were verified against the GitHub API for `Theorvane/OpenScene` tag `v0.11.0`; release caveats remain visible next to choices. Documentation, Korean locale, GitHub, release history and Theorvane links resolve to existing destinations; placeholder social links were removed. Mobile retains all navigation links, with larger targets and wrapping. Product copy preserves approval requirements, authorized remote-context disclosure, local FFmpeg setup and installer caveats.

## Local verification and preview

- `npm test`: 222 tests passed; nine workspace tasks successful. Includes the initial failing Juice regression and retained release, privacy, provider, docs and SEO tests.
- `npm run lint` and `npm run typecheck`: all nine tasks successful.
- `npm run build`: all seven application tasks successful; OpenScene production output generated with bilingual docs routes.
- `npm audit --omit=dev --audit-level=high`: zero vulnerabilities. `git diff --check`: clean.
- Production server at `http://localhost:3106/`: all 31 sitemap routes returned 200 with their existing canonical host/path, normalizing the equivalent apex trailing slash. Five download filenames match the public release API. Ollama and Theorvane links returned 200.
- Orca browser at 320, 375, 390, 768 and 1440px: no horizontal overflow, missing images, broken local anchors or duplicate h1/main landmarks. Native Windows deep link expands the download chooser; native FAQ activates with Enter.
- Production-build axe WCAG A/AA and 2.1 A/AA at 390×844 and 1440×1000, including expanded downloads/FAQ: zero violations, 24 passing rule groups. Color contrast on SVG/pseudo-element backgrounds remains an axe manual-review item; the black/gray/lime surfaces were visually reviewed. Background browser focus does not certify foreground OS focus-ring rendering; explicit lime focus styles are present and keyboard activation was verified.
- 36 paired source/port viewport captures cover nine sections at desktop/mobile. Two local Orca comparison galleries, `openscene-juice-desktop-comparison.html` and `openscene-juice-mobile-comparison.html`, plus `browser-audit.json` and `route-audit.json`, are retained as chat evidence. Viewport captures were used because the browser's stitched full-page capture repeated viewport content and was unsuitable as evidence.

Independent formal latest-head review and CI are tracked on the PR. No merge or production deployment performed.
