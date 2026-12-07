# Issue #193 — Public portfolio and seven-site refresh

- Base: `origin/dev` at `f12521eee4a04e8444b6163c420051124db8d30b`.
- Branch: `feature/193-portfolio-refresh`; PR targets `dev`.
- Owner-approved scope: audit the public portfolio, refresh all seven existing studio/product landings, preserve hosts/docs/functionality, and coordinate organization content.
- Non-goals: private project disclosure, new application runtime features, visibility changes, merge or production release.

## Evidence and implementation

The paginated organization inventory and public repository/release audit are in `docs/portfolio-audit-2026-12-07.md`. Public release boundaries are explicit, including TypeMCP 0.4.0, OpenScene 0.11.0, PlanGuard 1.0.4, LabFox 0.1.9, Proxmox MCP 0.1.1 and the public TypeChain npm package 0.2.3. Development projects are separated from released products.

All seven apps have deliberate responsive landing/navigation updates. Shared screenshot/layout primitives are neutral; each product retains its mark and palette. Actual OpenScene and LabFox public screenshots were inspected, optimized without cropping and attributed with retained notices. Other tools use labeled code/workflow illustrations where no suitable actual screenshot exists. Source and reuse details are in `docs/portfolio-media-2026-12-07.md`.

The unavailable original public TypeChain documentation source was replaced with thirteen already-public production articles, after checking for an official public relocation. MIT attribution is retained. Every article preserves rendered text, heading anchors and link destinations; checksums fail closed and normal builds require no source-network access. No nonpublic document was fetched or republished. The source identity, permission and update procedure are in `apps/type-chain/docs-snapshot/README.md`.

The security repair is separate commit `85d5b23`: Next.js and matching lint configuration 16.4.5, PostCSS 8.5.23, nanoid 3.3.18, source-map-js 1.2.2 and sharp 0.35.6. The latter matches the new Next.js dependency floor. Restoring Vitest default exclusions prevents executing dependency-internal tests.

## Red–green evidence

- Portfolio regression failed because OpenGranter was absent before production changes.
- Release-asset regression expected 0.11.0 and received 0.3.0 before correcting downloads.
- Offline documentation test failed with Network is unavailable before archive serving.
- Screenshot component test failed because ProductScreenshot was undefined before implementation.
- Historical-document metadata test failed on the previous Korean title before adding explicit historical labels.
- Provider/privacy assertions failed on the old absolute no-network/telemetry copy before narrowing it to the public release evidence; the final OpenScene desktop/mobile and 41-route checks passed again.
- Mobile browser axe found an unfocusable horizontally scrolling Proxmox command; adding keyboard focus and a visible outline resolved it.

## Final local verification

- `npm test`: 220 tests passed across root contracts and application/shared UI suites; all nine workspace tasks succeeded.
- `npm run lint`, `npm run typecheck`: all nine workspace tasks passed.
- `npm run build`: all seven applications passed, with documentation routes generated.
- `npm audit --omit=dev --audit-level=high`: zero vulnerabilities.
- `git diff --check`: passed.
- Production-server route audit: 121 routes/assets returned 200, including 77 HTML pages and 70 documentation routes; every HTML canonical matched its existing host/path.
- Orca browser: all seven landings checked at 1440×1000 and 375×812. No horizontal overflow, unnamed links, missing images, running animations or duplicate h1/main landmarks. All fourteen WCAG A/AA/2.1 AA axe runs returned zero violations after the command-focus fix.
- Representative desktop/mobile/detail captures and an interactive review gallery are saved as local chat artifacts. Background browser focus limitations prevent claiming a complete native keyboard focus-style certification; the actual automated checks and keyboard-focusable code paths are documented instead.

## Review and publication

Organization short description was updated after verifying active admin membership as sjungwon03. Profile PR `Theorvane/.github#15` was requested for independent review, then merged externally; this worker performed no merge. Website PR remains subject to current-head independent review and required CI. No merge or production release was initiated by this worker.

## Owner-requested reference refinement

The desktop/mobile Orca reference study and original implementation decisions are recorded in `docs/planning/2026-12-07-orca-reference-refinement.md`. All seven apps now prioritize concise actions and nearby product evidence, retain their identities and existing routes, and include source-backed workflow steps. The studio actual screenshots precede the system narrative; OpenScene gives the real editor a wider stage. TypeMCP 0.4.0 and TypeChain 0.2.3 examples separately passed strict public-package compilation and execution; Proxmox setup passed shell syntax verification. New tests failed before implementing workflow evidence, screenshot ordering, direct Windows download and updated primary propositions.

The independent review of a2cad13a was COMMENTED, with no newly introduced blocking code findings but an unresolved TypeChain Vercel failure. Its dashboard URL is https://vercel.com/theorvane/type-chain/5BoY27BK69pahUwHZtS5J5Ns6mKP. The existing browser redirects to login and the local Vercel CLI configuration has no authenticated session; authorized Theorvane type-chain project build-log access or exported failure logs are required. No login, account switch, deployment-policy change or manual redeployment was attempted. The final head needs new CI/deployment status and an independent review; local success does not certify that remote deployment.

## TypeChain deployment cache repair

The owner supplied ENOENT at `/vercel/path0/apps/type-chain/.generated-docs/docs/api/decorator-api.md`. Removing `.next` and `.generated-docs`, then running the root filtered build reproduced a full Turbo cache hit with all fourteen traced generated files absent. The tracked public snapshot has thirteen regular, checksum-verified article files and no symlinks. npm `prebuild` ordering is correct on an uncached build; Turbo skips that whole command on a cache hit. The shared build outputs omitted `.generated-docs/**`. Adding that output preserves both TypeChain and TypeMCP generated documents. A real isolated Turbo fixture failed with the same ENOENT before the fix and passed afterward. An actual forced TypeChain build from missing output directories passed with zero cache hits; deleting outputs again and restoring the new cache produced all fourteen regular traced files and the decorator API HTML. Vercel project settings and full build-command logs remain unavailable; deployment verification is recorded separately rather than inferred from the local reproduction.

## Independent review checksum correction

Review discussion r4821613048 identified that the displayed Proxmox shell block extracted after checksum failure and returned success. Real benign tarball execution tests passed with a good checksum but failed for mismatched/missing checksums before the correction. Chaining both downloads, checksum verification and extraction with `&&` makes the documented whole-block POSIX-shell invocation fail nonzero before extraction on either failure. The tests execute the displayed block using real shasum/tar and a local-only download transport, asserting extracted marker presence only for the valid archive. No network or real infrastructure is used.
