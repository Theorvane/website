# Issue #197 — OpenScene Juice landing redesign

- Owner: `sjungwon03`; integration target: `dev`; no merge or deployment authorized.
- Branch: `feature/197-openscene-juice`, created from current `origin/dev`.
- Owner-approved source: original `juice.html`, SHA256 `42b12f3f10a709eae9cb702155255fc910432c1b05c16e5121995b2d40a74cdd`.
- Scope: OpenScene landing composition, scoped styling, local visual assets, regression tests and design/verification documentation.
- Non-goals: desktop runtime features, new providers, other applications, docs redesign, tracking changes, release/deployment.

## Implementation decisions

Port the original section order, Inter/JetBrains Mono typography, black/lime palette, dimensions, tile clusters and generous spacing to strict TSX. Use the actual existing editor and node-canvas screenshots with retained provenance and development-build labels. The outdoor image is a locally stored, explicitly labeled generated illustration; it makes no product-output claim. Replace generated provider avatars with named, supported connection paths. Replace the generated interactive script with native `details`/`summary` and decorative wave SVGs derived from the inspected source formulas at their initial frame. Keep mobile navigation available and preserve visible focus and reduced-motion support.

Release assets were checked against the GitHub release API for `v0.11.0`. Keep the existing published version and platform caveats, local/connected-model boundary, approval requirement, FFmpeg requirement and source installation path. All documentation links use the existing manifest, including `/docs/edit-agent`, `/docs/providers`, `/docs/install` and `/docs/ko`. Existing metadata, canonical, sitemap, redirects, documentation content and approved site script remain unchanged.

## Red–green evidence

`test/juice.test.tsx` initially failed both cases: the old h1 was “The video editorthat edits with you.” and “Describe the edit” was absent. After the port, both pass; the complete OpenScene suite passes 50 tests. Existing visual-composition expectations were updated to assert actual development-build screenshot paths and the new visible capability headings while retaining download, approval, privacy, provider and SEO coverage.

## Verification

Final command, browser, review and CI evidence is recorded in `docs/planning/2026-12-09-openscene-juice.md` and the linked PR. The original is rendered only as a sanitized local reference: scripts and external font requests removed, static first-frame decorative artwork substituted. Original scripts were inspected as text and never executed.
