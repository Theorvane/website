# TypeChain public documentation archive

This archive preserves the thirteen documentation articles already published at `https://typechain.theorvane.tech/docs` on 7 December 2026. It covers the site's historical `@theorvane/type-chain@0.1.1` documentation and original source commit `90152f97834dacfe7211786bc98227185950e2e0`. It does not claim to reproduce the original Markdown bytes or to document the current npm package.

## Source and reuse permission

The canonical public npm metadata still points to `github.com/Theorvane/type-chain`; the pinned unauthenticated raw-document URL returns HTTP 404. The public organization inventory and package metadata reveal no replacement official public source. The archive was therefore captured from the existing canonical production pages, without credentials, private API calls, redirects, scripts or subresources. No repository visibility was changed.

The owner requested preservation of the already-public content in the same Theorvane website. The official public npm artifact [`@theorvane/type-chain@0.2.3`](https://registry.npmjs.org/@theorvane/type-chain/-/type-chain-0.2.3.tgz) includes the MIT license granting reuse of associated documentation and attributing copyright to Theorvane. The complete notice is retained in `LICENSE`. No external contributor content or unpublished document is introduced here.

## Provenance and verification

`provenance.json` records each canonical public URL, fetched HTML SHA-256, rendered article-text SHA-256, and archived Markdown SHA-256. Markdown is reconstructed from the public article only: headings, prose, lists, code blocks, links and tables. Site navigation, the breadcrumb, duplicated curriculum/release context and source-link furniture are excluded because the site renders them separately. Original article code and content are retained; this is a content archive, not a byte-identical source mirror.

Normal `sync:docs`, tests and builds read only these checked-in files, validate the complete route registry and content hashes, and then populate the existing integrity-checked generated cache. They do not fetch repository content. Changing an archive file without reviewing its provenance/hash fails closed. Existing document paths, heading anchors and local links remain unchanged.

## Deliberate updates

1. Check public npm metadata and the public organization inventory for an accessible official source. Never use authenticated nonpublic content to repair a public build.
2. If capturing already-public pages again is appropriate, confirm reuse permission and list the intended routes from `documentEditions()` in `lib/docs/manifest.ts`. Export that list to JSON using `node --import tsx`; retain `route`, `sourcePath` and `sourceStatus`.
3. Run `python3 .agents/scripts/capture-typechain-public-docs.py <editions.json> <new-directory>` from the repository root. The maintenance script needs Python 3.9+ and `beautifulsoup4`; it refuses existing output directories and unexpected redirects. It is not a build dependency. Review changes before replacing the committed archive; retain the license notice.
4. Compare rendered article text and heading anchors, review all links and code examples, update `provenance.json`, and document the capture date and original source version. Do not silently relabel old documentation as a newer package version.
5. Run TypeChain tests, the full test/build/lint/typecheck suite, and check every `/docs` route. Submit the archive changes through the normal issue, PR and independent-review workflow.
