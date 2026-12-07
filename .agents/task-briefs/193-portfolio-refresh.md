# Issue #193 — Public portfolio refresh

- Base: `origin/dev` at `f12521eee4a04e8444b6163c420051124db8d30b`.
- Scope: public repository audit, studio redesign, current product summaries and organization profile coordination.
- Non-goals: private project disclosure, application runtime features, deployment or merge.
- Acceptance: evidence-backed public status, preserved routes and hosts, responsive and accessible rendering, applicable repository checks and latest-head independent review.
- TDD: focused portfolio and release-asset regression failures recorded before implementation below.

Observed red: portfolio test failed because OpenGranter was absent; current-release test failed with expected 0.11.0, received 0.3.0. Both executed through Vitest before production edits.

## Verification

- Studio: 19 tests; OpenScene: 48 tests; PlanGuard: 8 tests; TypeMCP: 54 tests passed.
- Production builds passed for all four changed applications, including OpenScene bilingual routes and TypeMCP pinned docs.
- Repository lint and typecheck passed for all nine workspaces; `git diff --check` passed.
- Orca browser: 1440px desktop, 820px tablet and 375px mobile have matching viewport/document widths and no horizontal overflow. Images loaded; one main and one h1; all links have accessible names. axe-core WCAG A/AA/2.1 AA returned zero violations at 820px and 375px. Static artwork has no running animation; reduced-motion CSS remains available. Background browser focus limitations prevent claiming a complete native keyboard focus-style check.
- Root `npm test` and `npm run build` are blocked by the existing TypeChain pinned documentation fetch returning HTTP 404. No nonpublic document has been fetched or republished to work around this.
- Required production dependency audit failed on the existing lockfile: one critical, three high and one moderate advisory groups (Next.js, sharp, nanoid, source-map-js, PostCSS). No dependency manifest or lockfile change is bundled into the editorial refresh.
- Organization short description was updated after verifying active admin membership as `sjungwon03`. Profile README PR: `Theorvane/.github#15`, latest-head review requested from `sjungwon03-ai`.

## Remaining gates

Root documentation-source availability and dependency remediation require follow-up before this website PR is ready to merge. Both PRs require a formal independent latest-head review. No merge or production publication was performed.

## Documentation-source repair

Coordinator approved a public-only archive after relocation research. Public npm metadata still names the unavailable original repository; existing production articles return HTTP 200. The public package artifact contains the Theorvane MIT permission notice, retained with the archive. Thirteen public articles were captured without credentials, and every rendered article text digest matches the original public page. Red: the offline source test failed with Network is unavailable before implementation. Green: local snapshot serving, tamper/traversal rejection, and all-article text equivalence pass; TypeChain tests pass. No nonpublic source was fetched.
