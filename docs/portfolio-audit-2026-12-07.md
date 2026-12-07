# Public portfolio audit — 7 December 2026

## Method

The authenticated actor was verified as `sjungwon03` before each GitHub CLI request, using a command-local credential. Organization membership reports active administrator permissions. The organization repository endpoint was enumerated with pagination (`per_page=100`); the public-only endpoint was then used for content research. Only public evidence is recorded here. No private project detail is a source for this document or the public refresh.

The public inventory contains eleven repositories, with no forks or archives. Default-branch READMEs, recursive file trees, available releases and release notes were inspected. `main` was checked independently where branch-list pagination could hide it. There is no root changelog in these repositories; GitHub release bodies and comparison links provide release history. LabFox and TrueNavo also keep store release notes. Development README wording is not treated as proof of release availability.

## Inventory and boundaries

| Public repository | Default / release branch | Verified public state | Public presentation |
| --- | --- | --- | --- |
| [TypeMCP](https://github.com/Theorvane/TypeMCP) | dev / main | [v0.4.0](https://github.com/Theorvane/TypeMCP/releases/tag/v0.4.0), main `4141d25c287e57a76b905bd6f77c4681ab335378` | Strict TypeScript MCP declarations, validation, SDK compilation, stdio, Streamable HTTP and a tools-only LangChain adapter. Hosting, authorization, graph topology and models remain application-owned. |
| [OpenScene](https://github.com/Theorvane/OpenScene) | dev / main | [v0.11.0](https://github.com/Theorvane/OpenScene/releases/tag/v0.11.0), 16 published assets | Editing assistant, timeline, connected canvas, transcript-grounded shorts and FFmpeg export. Media is stored locally; connected models may receive authorized context. Source-video generation, voice synthesis and mobile apps are outside active scope. macOS is Developer ID signed but not notarized; Windows/Linux are unsigned. Installer behavior beyond documented packaging checks is not certified. |
| [LabFox](https://github.com/Theorvane/LabFox) | dev / main | [v0.1.9](https://github.com/Theorvane/LabFox/releases/tag/v0.1.9), Windows installer and ZIP | Flutter GitLab workflow client with self-hosted support. Release assets prove Windows distribution; platform targets and store plans do not prove every store listing is live. The dev README still says pre-release, so release evidence takes precedence for availability. |
| [PlanGuard](https://github.com/Theorvane/planguard) | dev / main | [v1.0.4](https://github.com/Theorvane/planguard/releases/tag/v1.0.4) | GitHub Actions Terraform-plan review with optional bring-your-own AI explanation. Deterministic policy owns verdicts; no hosted PlanGuard service is required. |
| [Proxmox MCP](https://github.com/Theorvane/proxmox-mcp) | dev / main | [v0.1.1](https://github.com/Theorvane/proxmox-mcp/releases/tag/v0.1.1), archive and SHA-256 checksum | Local stdio server with guarded Proxmox operations and authoritative Proxmox RBAC. No npm distribution or HTTP service. |
| [OpenGranter](https://github.com/Theorvane/OpenGranter) | main / no release | No GitHub releases; main `fa8ce9de356bcbfbf000e6306ff1a2081efa6dc2` | Development LLM access-control gateway with model/provider policies and accounting. Tested modules and a process adapter do not establish production readiness. |
| [TrueNavo](https://github.com/Theorvane/TrueNavo) | dev / main | No GitHub releases; dev `e58fe1dc9aabe09a2c3c02eab642bbe4eff46742` | Unofficial TrueNAS dashboard and scoped management client, in development. WebUI parity is partial; management-write tests are synthetic, not real-appliance validation. |
| [API-to-TypeMCP skill](https://github.com/Theorvane/type-mcp-api-agent-skill) | dev / main | Latest GitHub release [v0.2.6](https://github.com/Theorvane/type-mcp-api-agent-skill/releases/tag/v0.2.6) | Manifest-first API-to-TypeMCP Hermes skill. Dev README references v0.2.7 before a corresponding GitHub release exists; use the verified v0.2.6 release, not the prospective version. |
| [examples](https://github.com/Theorvane/examples) | dev / main | No GitHub releases | Runnable TypeChain and TypeMCP examples using public packages; application/runtime boundaries remain explicit. |
| [website](https://github.com/Theorvane/website) | dev / main | No GitHub releases; this audit bases changes on dev `f12521eee4a04e8444b6163c420051124db8d30b` | Public Next.js studio and product sites. Production changes require a reviewed dev-to-main promotion. |
| [.github](https://github.com/Theorvane/.github) | dev / main | No GitHub releases; profile changes target dev | Organization profile and community files. GitHub displays the default-branch profile; release/main promotion remains separate where required. |

The already-public TypeChain website remains available. Public npm metadata and the MIT-licensed `@theorvane/type-chain@0.2.3` artifact establish the current package version and application-owned runtime boundary without accessing nonpublic source. Its thirteen public 0.1.1 documentation pages were preserved from the canonical production site after finding no official public replacement for the unavailable original source URL. See `apps/type-chain/docs-snapshot/README.md` for provenance, permission, content-equivalence verification and the deliberate update procedure.

## Documentation checked

- TypeMCP [release README](https://github.com/Theorvane/TypeMCP/blob/v0.4.0/README.md) and documentation index; the site documentation cache remains explicitly pinned to its previous version.
- OpenScene [release direction](https://github.com/Theorvane/OpenScene/blob/v0.11.0/docs/hybrid-ai-editor-direction.md), release notes, README and asset filenames.
- LabFox [store release notes](https://github.com/Theorvane/LabFox/blob/11cbde6b024ef5a73c0374af2bbb1a4ea8837827/docs/store/release-notes.md), release assets and README.
- PlanGuard [release README](https://github.com/Theorvane/planguard/blob/v1.0.4/README.md), optional AI and deterministic decision boundaries.
- Proxmox MCP README, installation, safety and tool-contract documentation links.
- OpenGranter [roadmap](https://github.com/Theorvane/OpenGranter/blob/fa8ce9de356bcbfbf000e6306ff1a2081efa6dc2/docs/roadmap.md), capability map and local evaluation boundaries.
- TrueNavo README, store notes and linked parity/validation evidence; no store availability is inferred.
- API-to-TypeMCP [released README](https://github.com/Theorvane/type-mcp-api-agent-skill/blob/v0.2.6/README.md) versus dev version references, plus examples README.

## Publication

This is a point-in-time editorial audit, not live synchronization. Recheck releases and repository visibility before adding future public content. Website PRs target dev; organization profile changes use their own focused issue and PR. No merge or production deployment is authorized by this refresh task.
