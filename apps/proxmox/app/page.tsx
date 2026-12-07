import { ExternalLink, SkipLink } from "@theorvane/ui";

const github = "https://github.com/Theorvane/proxmox-mcp";
const studio = "https://theorvane.tech/";
const typemcp = "https://typemcp.theorvane.tech/";
const siteUrl = "https://proxmox.theorvane.tech/";

const features = [
	{
		number: "01",
		title: "Destructive actions need exact targets",
		body: "Deletion, unused-disk removal and force-stop require exact node and VM identifiers plus confirm: true before an API request. Proxmox RBAC remains authoritative.",
	},
	{
		number: "02",
		title: "A typed MCP contract",
		body: "Built on TypeMCP's decorator-first typed contracts, every tool has a declared shape and a declared boundary. No hand-rolled JSON, no raw API surface leaking through.",
	},
	{
		number: "03",
		title: "Read and write, cleanly separated",
		body: "Inspect cluster, node, QEMU, LXC, storage and task inventory through declared tools. Creation, configuration and lifecycle operations use the same least-privilege Proxmox token.",
	},
	{
		number: "04",
		title: "A local stdio process",
		body: "An MCP host launches the checksum-verified release archive as a local process. There is no HTTP endpoint and no npm package.",
	},
] as const;

const boundaries = [
	{ title: "Read operations", body: "Read inventory and status within the permissions of your Proxmox token." },
	{ title: "Protected actions", body: "Deletion and force-stop require an exact node, exact VM ID and confirm: true." },
	{ title: "TLS stays verified", body: "HTTPS and certificate verification are required; disabling TLS checks is rejected." },
	{ title: "Proxmox owns access", body: "Server-side RBAC remains authoritative. The MCP server cannot expand token permissions." },
] as const;

const schema = {
	"@context": "https://schema.org",
	"@type": "SoftwareApplication",
	name: "Proxmox MCP",
	url: siteUrl,
	applicationCategory: "DeveloperApplication",
	operatingSystem: "Linux, macOS, Windows",
	description: "A safety-gated local stdio MCP server for Proxmox VE, distributed as a checksum-verified GitHub Release archive.",
	offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
	publisher: { "@type": "Organization", name: "Theorvane", url: studio },
};

export default function HomePage() {
	return <>
		<SkipLink />
		<script data-testid="product-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
		<header className="site-header shell">
			<a className="wordmark" href="#top">PROXMOX<span>·MCP</span></a>
			<nav aria-label="Primary"><a href="#features">Features</a><a href="#boundaries">Boundaries</a><ExternalLink href={studio}>Theorvane ↗</ExternalLink><ExternalLink className="button ghost" href={github}>GitHub ↗</ExternalLink></nav>
		</header>
		<main id="main-content">
			<section className="hero" data-testid="proxmox-hero" id="top">
				<div className="shell hero__grid hero__grid--showcase">
					<div className="hero__copy">
						<p className="eyebrow">Proxmox VE / local stdio / v0.1.1</p>
						<h1>Proxmox tools.<br /><em>Explicit access.</em></h1>
						<p className="lede">Connect your MCP host to Proxmox inventory and lifecycle tools. Exact confirmation gates protected actions; Proxmox RBAC stays authoritative.</p>
						<div className="actions"><ExternalLink className="button primary" href="https://github.com/Theorvane/proxmox-mcp/blob/v0.1.1/docs/guides/github-release-installation.md">Install v0.1.1 ↗</ExternalLink><a className="button" href="#features">See how it gates</a></div>
						<p className="hero__meta">Local stdio · verified TLS · Proxmox RBAC</p>
					</div>
					<figure className="workflow-illustration"><figcaption>Connection illustration / local stdio</figcaption><ol><li>Your MCP host</li><li>Proxmox MCP · declared tools</li><li>HTTPS · Proxmox token and RBAC</li><li>Your Proxmox VE cluster</li></ol><pre tabIndex={0} aria-label="Verified release installation command"><code>{`# Download both assets from the v0.1.1 release
# Paste this whole block into a POSIX shell.
proxmox_release=https://github.com/Theorvane/proxmox-mcp/releases/download/v0.1.1
curl -fLO "$proxmox_release/proxmox-mcp-0.1.1.tar.gz" &&
curl -fLO "$proxmox_release/proxmox-mcp-0.1.1.tar.gz.sha256" &&
shasum -a 256 -c proxmox-mcp-0.1.1.tar.gz.sha256 &&
tar -xzf proxmox-mcp-0.1.1.tar.gz
# Continue with the host configuration guide below`}</code></pre><ExternalLink className="workflow-evidence" href="https://github.com/Theorvane/proxmox-mcp/blob/v0.1.1/README.md">Release assets and MCP host configuration ↗</ExternalLink></figure>
				</div>
			</section>

			<section className="features shell" id="features">
				<div className="section-intro"><p className="eyebrow">What it does / 01</p><h2>A narrow interface.<br /><em>Clear authority.</em></h2><p>Use declared tools with a least-privilege Proxmox token. Read the tool contract for exact capabilities and the separate confirmation gate on protected actions.</p></div>
				<div className="feature-grid">
					{features.map((feature) => (
						<article className="feature" key={feature.number}>
							<span className="feature__num">{feature.number}</span>
							<h3>{feature.title}</h3>
							<p>{feature.body}</p><ExternalLink className="workflow-evidence" href="https://github.com/Theorvane/proxmox-mcp/blob/v0.1.1/docs/guides/github-release-installation.md">Released setup and boundaries ↗</ExternalLink>
						</article>
					))}
				</div>
			</section>

			<section className="boundaries shell" id="boundaries">
				<div className="section-intro"><p className="eyebrow">Where the line is / 02</p><h2>Declared tools.<br /><em>Explicit permission.</em></h2><p>The whole design is one boundary drawn on purpose: what an agent can see, and what it must ask before it does.</p></div>
				<ul className="boundary-rail" aria-label="Safety boundaries">{boundaries.map((item) => <li key={item.title}><strong>{item.title}</strong><span>{item.body}</span></li>)}</ul>
			</section>

			<section className="close"><div className="shell close__grid"><p className="eyebrow">Open source · MIT</p><h2>Connect the host. Keep access explicit.</h2><div><ExternalLink className="button primary" href={github}>Get Proxmox MCP ↗</ExternalLink><p>A Theorvane product · built on TypeMCP</p></div></div></section>
		</main>
		<footer className="site-footer"><div className="shell site-footer__grid"><div><a className="wordmark" href="#top">PROXMOX<span>·MCP</span></a><p>A safety-gated MCP server for the Proxmox VE API, from Theorvane.</p></div><nav aria-label="Footer"><div><strong>Proxmox MCP</strong><a href="#features">Features</a><a href="#boundaries">Boundaries</a><ExternalLink href={github}>Source ↗</ExternalLink></div><div><strong>Studio</strong><ExternalLink href={studio}>Theorvane ↗</ExternalLink><ExternalLink href={typemcp}>TypeMCP ↗</ExternalLink></div></nav></div><div className="shell site-footer__legal"><span>© {new Date().getFullYear()} Theorvane.</span><span>Built with intent.</span></div></footer>
	</>;
}
