# Theorvane website

A Next.js monorepo containing independently deployable public websites for **Theorvane**, **TypeMCP**, **TypeChain**, **OpenScene**, **LabFox**, **PlanGuard**, and **Proxmox MCP**.

## Apps

- `apps/theorvane` — the Theorvane brand homepage at `https://theorvane.tech`
- `apps/type-mcp` — the TypeMCP product site and technical documentation at `https://typemcp.theorvane.tech`
- `apps/type-chain` — the TypeChain product site and technical documentation at `https://typechain.theorvane.tech`
- `apps/openscene` — the OpenScene local-first hybrid AI video-editor product site at `https://openscene.app`; current AI capabilities remain explicitly availability-scoped in the approved product direction
- `apps/labfox` — the GitLab workflow client product site at `https://labfox.theorvane.tech`
- `apps/planguard` — the Terraform-plan review Action product site at `https://planguard.theorvane.tech`
- `apps/proxmox` — the local stdio Proxmox MCP product site at `https://proxmox.theorvane.tech`

## OpenScene documentation

The OpenScene usage documentation is published at `https://openscene.app/docs` in English and `https://openscene.app/docs/ko` in Korean. Unlike the TypeMCP portal it is authored in this repository as typed content blocks under `apps/openscene/lib/docs/`, because it documents how to use the desktop application rather than mirroring approved documents from a source repository.

- `content.en.ts` and `content.ko.ts` hold one entry per page; both must cover every slug in the outline or `validateContent()` fails the build.
- `manifest.ts` owns the outline, reading order, and locale-aware paths. English is served unprefixed; other locales sit under their own segment.
- Screenshots live in `apps/openscene/public/docs/` and are declared with fixed dimensions in `lib/docs/types.ts` so the browser reserves layout before they load.
- Every page publishes a canonical URL, `hreflang` alternates for both locales, and `TechArticle` plus `BreadcrumbList` JSON-LD. The sitemap lists each localized route with its alternates.

Claims in this documentation must match OpenScene's actual build. The homepage offers verified OpenScene 0.11.0 assets and current editing-only scope. Legacy bilingual usage pages are explicitly marked as historical and link to the current versioned source documentation; they must not be used as evidence of current capabilities.

## TypeMCP documentation

The TypeMCP documentation portal is published at `https://typemcp.theorvane.tech/docs`. It renders the approved documents from `Theorvane/type-mcp/docs/` at a pinned source commit rather than maintaining a second authored documentation set. Run the following command to refresh the generated local cache after intentionally advancing the source commit in `apps/type-mcp/lib/docs/manifest.ts`:

```bash
npm run sync:docs --workspace=@theorvane/type-mcp-site
```

The homepage describes released `@theorvane/type-mcp@0.4.0`; the local portal remains an explicitly pinned 0.2.2 documentation snapshot and links to current upstream documentation. Updating the pinned commit requires review of the manifest, generated documentation, and the published-package boundary.

## TypeChain documentation

The TypeChain portal is published at `https://typechain.theorvane.tech/docs`. It preserves thirteen already-public 0.1.1 documentation articles in a reviewed local archive because the original public source URL is unavailable. The homepage describes the public npm package 0.2.3. Provenance, MIT reuse permission, source hashes, rendered-text checks and deliberate update instructions are in [`apps/type-chain/docs-snapshot/README.md`](apps/type-chain/docs-snapshot/README.md). Normal builds never fetch a nonpublic source. Populate the integrity-checked local cache with:

```bash
npm run sync:docs --workspace=@theorvane/type-chain-site
```

The portal describes the published `@theorvane/type-chain@0.1.1` boundary: Stage 3 decorator declarations, immutable definitions, LangChain adapters, an agent builder, and an in-process TypeMCP bridge. Applications retain ownership of models, credentials, policy enforcement, state, hosting, and deployment.

## Commands

```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm test
npm run build
```

Build the monorepo from its root with `npm run build`, or a single app with `npm run build --workspace=@theorvane/type-chain-site`. The TypeChain and TypeMCP npm `prebuild` steps materialize their documentation before Next.js runs. Do not bypass those steps with a direct `next build`. Turbo caches both `.next` and `.generated-docs`: the generated documents are deployment inputs referenced by Next.js file traces, so a cache hit must restore both directories. `test/build-cache.test.mjs` verifies restoration from an empty output directory using a real local Turbo cache.

See [`docs/superpowers/specs/2026-07-22-theorvane-and-type-mcp-websites-design.md`](docs/superpowers/specs/2026-07-22-theorvane-and-type-mcp-websites-design.md), [`docs/superpowers/specs/2026-07-22-typemcp-documentation-portal-design.md`](docs/superpowers/specs/2026-07-22-typemcp-documentation-portal-design.md), and [`docs/superpowers/specs/2026-07-23-openscene-product-site-design.md`](docs/superpowers/specs/2026-07-23-openscene-product-site-design.md) for the approved scope.

## Portfolio maintenance

The studio portfolio is checked against public repository and release evidence, with development projects separated from released tools. See [the December 2026 audit](docs/portfolio-audit-2026-12-07.md) and [refresh scope](docs/planning/2026-12-07-portfolio-refresh.md). Preserve versioned documentation boundaries and verify asset filenames before updating download links.
