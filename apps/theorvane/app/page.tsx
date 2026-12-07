import { ExternalLink, ProductScreenshot, SkipLink } from "@theorvane/ui";

import { ProductEditorial } from "../components/product-editorial";

const siteUrl = "https://theorvane.tech/";
const github = "https://github.com/Theorvane";
const typeMcp = "https://typemcp.theorvane.tech/";
const typeChain = "https://typechain.theorvane.tech/";
const openScene = "https://openscene.app/";
const labFox = "https://labfox.theorvane.tech/";
const planGuard = "https://planguard.theorvane.tech/";
const proxmoxMcp = "https://proxmox.theorvane.tech/";

const products = [
	{
		description: "Decorator-first MCP declarations for strict TypeScript. Validate definitions, compile to the MCP SDK, and connect stdio, Streamable HTTP, or LangChain tools. Hosting and authorization stay yours.",
		status: "Released / v0.4.0",
		href: typeMcp,
		icon: "/products/typemcp.svg",
		iconAlt: "TypeMCP official product mark",
		name: "TypeMCP",
		number: "01",
		signal: "MCP contracts",
	},
	{
		description: "A decorator-first, type-safe authoring layer for LangChain JS tools and agents. It keeps schemas and integration boundaries explicit while applications retain ownership of models, credentials, policy enforcement, and deployment.",
		href: typeChain,
		icon: "/products/typechain.svg",
		iconAlt: "TypeChain official product mark",
		name: "TypeChain",
		status: "Public npm package / v0.2.3",
		number: "02",
		signal: "Typed tools",
	},
	{
		description: "A local-first, open-source video editor with an editing assistant, timeline, connected canvas, and FFmpeg export. Media is stored on your device; connected models may receive authorized project context.",
		status: "Released / v0.11.0",
		href: openScene,
		icon: "/products/openscene.svg",
		iconAlt: "OpenScene official product mark",
		name: "OpenScene",
		number: "03",
		signal: "Local workflow",
	},
	{
		description: "A cross-platform GitLab workflow client for merge requests, code review, and CI/CD—on Android, iOS, Windows, and macOS, with self-hosted support.",
		href: labFox,
		icon: "/products/labfox.svg",
		iconAlt: "LabFox official product mark",
		name: "LabFox",
		status: "Released / v0.1.9 · Windows downloads",
		number: "04",
		signal: "GitLab client",
	},
	{
		description: "Terraform-plan review in GitHub Actions, with optional bring-your-own AI explanation. Deterministic policy owns the verdict. Your team owns apply. No hosted service required.",
		status: "Released / v1.0.4",
		href: planGuard,
		icon: "/products/planguard.svg",
		iconAlt: "PlanGuard official product mark",
		name: "PlanGuard",
		number: "05",
		signal: "Infra review",
	},
	{
		description: "A safety-gated local stdio MCP server for Proxmox VE. Install a checksum-verified release archive; Proxmox RBAC stays authoritative. No npm package or HTTP endpoint.",
		status: "Released / v0.1.1",
		href: proxmoxMcp,
		icon: "/products/proxmox-mcp.svg",
		iconAlt: "Proxmox MCP official product mark",
		name: "Proxmox MCP",
		number: "06",
		signal: "Safety-gated MCP",
	},
] as const;

const schema = {
	"@context": "https://schema.org",
	"@graph": [
		{ "@type": "Organization", "@id": `${siteUrl}#organization`, name: "Theorvane", url: siteUrl, description: "Independent software studio building developer tools, creative software, and infrastructure clients with explicit boundaries.", sameAs: [github] },
		{ "@type": "WebSite", "@id": `${siteUrl}#website`, name: "Theorvane", url: siteUrl, publisher: { "@id": `${siteUrl}#organization` } },
	],
};

export default function HomePage() {
	return <>
		<SkipLink />
		<script data-testid="organization-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
		<header className="site-header shell">
			<a className="wordmark" href="#top">THEORVANE<span> / </span>STUDIO</a>
			<nav aria-label="Primary"><a href="#products">Products</a><a href="#development">In development</a><a href="#principles">Principles</a><ExternalLink href={github}>GitHub ↗</ExternalLink></nav>
		</header>
		<main id="main-content">
			<section className="studio-hero" data-testid="theorvane-studio-hero" id="top">
				<div className="shell studio-hero__grid">
					<div className="studio-hero__copy">
						<p className="eyebrow">Independent software studio / Seoul</p>
						<h1>Precise tools for<br /><em>work that stays yours.</em></h1>
						<p className="lede">From typed contracts to the next cut on your timeline. We build focused software that makes complex work clear, inspectable, and yours to control.</p>
						<div className="actions"><a className="button primary" href="#products">Explore products</a><ExternalLink className="button" href={github}>GitHub organization ↗</ExternalLink></div>
					</div>
					<div aria-hidden="true" className="studio-orbit">
						<div className="studio-orbit__axis" />
						<div className="studio-orbit__core"><span>T</span></div>
						<div className="studio-orbit__node studio-orbit__node--mcp"><img alt="" src="/products/typemcp.svg" /></div>
						<div className="studio-orbit__node studio-orbit__node--chain"><img alt="" src="/products/typechain.svg" /></div>
						<div className="studio-orbit__node studio-orbit__node--scene"><img alt="" src="/products/openscene.svg" /></div>
						<div className="studio-orbit__node studio-orbit__node--fox"><img alt="" src="/products/labfox.svg" /></div>
						<div className="studio-orbit__node studio-orbit__node--guard"><img alt="" src="/products/planguard.svg" /></div>
						<div className="studio-orbit__node studio-orbit__node--proxmox"><img alt="" src="/products/proxmox-mcp.svg" /></div>
						<p>FIG. 01 / INDEPENDENT BY DESIGN</p>
					</div>
				</div>
			</section>

			<section aria-label="Theorvane studio system" className="studio-system" id="system">
				<div className="shell">
					<div className="section-intro"><p className="eyebrow">Studio system / 01</p><h2>Tools with clear<br /><em>boundaries.</em></h2><p>We build the narrow layer that makes an important boundary legible—then leave the application, policy, credentials, and deployment in your hands.</p></div>
					<div className="system-rail" aria-label="Theorvane development system"><span>Declare</span><i aria-hidden="true" /><span>Verify</span><i aria-hidden="true" /><span>Integrate</span><i aria-hidden="true" /><span>Own</span></div>
				</div>
			</section>

			<section className="studio-showcase shell" aria-labelledby="screens-title"><div><p className="eyebrow">Inside the products</p><h2 id="screens-title">Real software.<br /><em>Real work.</em></h2><p>Explore the editor and the review workflow through official public demo screens.</p></div><div className="studio-showcase__screens"><ProductScreenshot src="/screenshots/openscene-editor-800.webp" width={800} height={500} alt="OpenScene timeline editing supplied demo footage" caption="OpenScene · actual editor with supplied demo footage." sourceHref="https://github.com/Theorvane/OpenScene/blob/v0.11.0/docs/assets/screenshots/editor.jpg" /><ProductScreenshot src="/screenshots/labfox-home-420.webp" width={420} height={913} alt="LabFox home with the public GitLab project" caption="LabFox · actual app, public GitLab demo." sourceHref="https://github.com/Theorvane/LabFox/blob/89b4824ac945019fa4cfd11e08d30aeb0f5024aa/docs/images/home.png" /></div></section>

			<section className="products shell" id="products">
				<div className="products__heading"><p className="eyebrow">Selected work / 02</p><h2>Choose a focused tool.</h2><p>Developer tools, creative software, and infrastructure workflows. Release labels tell you what is available today.</p></div>
				<ProductEditorial products={products} />
			</section>

			<section className="development shell" id="development" aria-labelledby="development-title">
				<div className="products__heading"><p className="eyebrow">On the workbench / 03</p><h2 id="development-title">Built in the open.<br /><em>Still taking shape.</em></h2><p>Source you can inspect today. These projects have no published GitHub release; development progress is not a production-readiness promise.</p></div>
				<div className="development-grid">
					<article><p className="eyebrow">In development / LLM infrastructure</p><h3>OpenGranter</h3><p>An access-control gateway for approved models and providers, with policy, usage accounting, and audit evidence. Tested source modules; operational release gates remain.</p><ExternalLink href="https://github.com/Theorvane/OpenGranter">Inspect OpenGranter ↗</ExternalLink></article>
					<article><p className="eyebrow">In development / Storage infrastructure</p><h3>TrueNavo</h3><p>An unofficial TrueNAS dashboard and scoped management client. WebUI coverage is partial; management-write tests use synthetic transports, not a real appliance.</p><ExternalLink href="https://github.com/Theorvane/TrueNavo">Inspect TrueNavo ↗</ExternalLink></article>
				</div>
				<div className="supporting"><h3>More ways in.</h3><ExternalLink href="https://github.com/Theorvane/type-mcp-api-agent-skill/releases/tag/v0.2.6">API-to-TypeMCP skill / v0.2.6 ↗</ExternalLink><ExternalLink href="https://github.com/Theorvane/examples">Runnable examples ↗</ExternalLink><ExternalLink href="https://github.com/Theorvane/website">Website source ↗</ExternalLink></div>
			</section>

			<section className="principles shell" id="principles">
				<div className="principles__heading"><p className="eyebrow">Principles / 03</p><h2>Small surfaces.<br />Durable consequences.</h2></div>
				<div className="principle-grid"><article><span>01</span><h3>Framework-neutral</h3><p>Runtime cores should stay portable. Integrations belong at the edges.</p></article><article><span>02</span><h3>Explicit by default</h3><p>Good developer tools make contracts visible, typed, and easy to verify.</p></article><article><span>03</span><h3>Small, proven releases</h3><p>We prefer a narrow surface area backed by real checks over an ambitious promise.</p></article></div>
			</section>

			<section className="studio-close"><div className="shell studio-close__grid"><p className="eyebrow">Theorvane / Open by default</p><h2>Explore the products.<br /><em>Keep the system yours.</em></h2><div><a className="button primary" href="#products">Explore products</a><p>TypeScript-first · Protocol-aware · Open-source</p></div></div></section>
		</main>
		<footer className="studio-footer"><div className="shell studio-footer__grid"><div><a className="wordmark" href="#top">THEORVANE<span> / </span>STUDIO</a><p>Developer tools. Creative software. Infrastructure with clear boundaries.</p></div><nav aria-label="Theorvane footer"><div><strong>Products</strong><ExternalLink href={typeMcp}>TypeMCP ↗</ExternalLink><ExternalLink href={typeChain}>TypeChain ↗</ExternalLink><ExternalLink href={openScene}>OpenScene ↗</ExternalLink><ExternalLink href={labFox}>LabFox ↗</ExternalLink><ExternalLink href={planGuard}>PlanGuard ↗</ExternalLink><ExternalLink href={proxmoxMcp}>Proxmox MCP ↗</ExternalLink></div><div><strong>Studio</strong><a href="#principles">Principles</a><ExternalLink href={github}>GitHub ↗</ExternalLink></div></nav></div><div className="shell studio-footer__legal"><span>© {new Date().getFullYear()} Theorvane.</span><span>Built with intent.</span></div></footer>
	</>;
}
