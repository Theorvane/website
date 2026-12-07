import { ExternalLink, ProductScreenshot, SkipLink } from "@theorvane/ui";

const github = "https://github.com/Theorvane/labfox";
const studio = "https://theorvane.tech/";
const siteUrl = "https://labfox.theorvane.tech/";

const features = [
	{
		number: "01",
		title: "Merge requests, reviewed in full",
		body: "Open, filter, and act on merge requests with threaded discussion, diffs, and approvals — the whole review loop, not a read-only mirror.",
	},
	{
		number: "02",
		title: "Pipelines you can actually watch",
		body: "Follow CI/CD jobs as they run, read logs inline, and retry or cancel a stage without leaving the request you were reviewing.",
	},
	{
		number: "03",
		title: "Self-hosted is first-class",
		body: "Point LabFox at gitlab.com or your own instance. Personal and project tokens stay on the device; nothing is proxied through us.",
	},
	{
		number: "04",
		title: "One client, every platform",
		body: "A single Flutter codebase targets Android, iOS, Windows and macOS. Verified Windows downloads are available in v0.1.9; check project documentation for store availability.",
	},
] as const;

const platforms = ["Android", "iOS", "Windows", "macOS"] as const;

const schema = {
	"@context": "https://schema.org",
	"@type": "SoftwareApplication",
	name: "LabFox",
	url: siteUrl,
	applicationCategory: "DeveloperApplication",
	operatingSystem: "Android, iOS, Windows, macOS",
	description: "A cross-platform GitLab workflow client for merge requests, code review, and CI/CD, with first-class self-hosted support.",
	offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
	publisher: { "@type": "Organization", name: "Theorvane", url: studio },
};

export default function HomePage() {
	return <>
		<SkipLink />
		<script data-testid="product-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
		<header className="site-header shell">
			<a className="wordmark" href="#top">LAB<span>FOX</span></a>
			<nav aria-label="Primary"><a href="#features">Features</a><a href="#platforms">Platforms</a><ExternalLink href={studio}>Theorvane ↗</ExternalLink><ExternalLink className="button ghost" href={github}>GitHub ↗</ExternalLink></nav>
		</header>
		<main id="main-content">
			<section className="hero" data-testid="labfox-hero" id="top">
				<div className="shell hero__grid">
					<div className="hero__copy">
						<p className="eyebrow">GitLab workflow / v0.1.9</p>
						<h1>Your GitLab, <em>in hand.</em></h1>
						<p className="lede">Review merge requests, discuss changes and follow pipelines in one native client. Connect GitLab.com or your own instance.</p>
						<div className="actions"><ExternalLink className="button primary" href="https://github.com/Theorvane/LabFox/releases/download/v0.1.9/labfox-windows-x64-setup.exe">Download Windows build ↗</ExternalLink><a className="button" href="#features">See what it does</a></div>
						<p className="hero__meta">Android · iOS · Windows · macOS · self-hosted</p>
					</div>
					<div className="mobile-showcase">
						<ProductScreenshot src="/screenshots/labfox-home-420.webp" width={420} height={913} alt="LabFox home showing issues, merge requests and the public GitLab project" caption="Actual app UI · public GitLab demo project." sourceHref="https://github.com/Theorvane/LabFox/blob/89b4824ac945019fa4cfd11e08d30aeb0f5024aa/docs/images/home.png" loading="eager" sizes="(max-width: 760px) 240px, 230px" />
						<ProductScreenshot src="/screenshots/labfox-review-420.webp" width={420} height={913} alt="LabFox merge request review for the public GitLab project" caption="Review a real merge request." sourceHref="https://github.com/Theorvane/LabFox/blob/89b4824ac945019fa4cfd11e08d30aeb0f5024aa/docs/images/review.png" sizes="230px" />
					</div>
				</div>
			</section>

			<section className="features shell" id="features">
				<div className="section-intro"><p className="eyebrow">What it does / 01</p><h2>The whole review loop,<br /><em>on your device.</em></h2><p>LabFox is a client, not a dashboard. Review diffs, discuss changes and follow pipelines with a focused native workflow. Full GitLab web parity remains a development goal.</p></div>
				<div className="feature-grid">
					{features.map((feature) => (
						<article className="feature" key={feature.number}>
							<span className="feature__num">{feature.number}</span>
							<h3>{feature.title}</h3>
							<p>{feature.body}</p><ExternalLink className="workflow-evidence" href="https://github.com/Theorvane/LabFox/blob/89b4824ac945019fa4cfd11e08d30aeb0f5024aa/README.md">Published workflow and screenshots ↗</ExternalLink>
						</article>
					))}
				</div>
			</section>

			<section className="platforms shell" id="platforms">
				<div className="section-intro"><p className="eyebrow">Everywhere / 02</p><h2>One workflow.<br /><em>Every platform.</em></h2><p>Built on a single Flutter codebase so the app you learn on your phone is the app you use at your desk.</p></div>
				<ul className="platform-rail" aria-label="Supported platforms">{platforms.map((name) => <li key={name}>{name}</li>)}</ul>
			</section>

			<section className="close"><div className="shell close__grid"><p className="eyebrow">Open source · Apache-2.0</p><h2>Bring GitLab with you.</h2><div><ExternalLink className="button primary" href={github}>Get LabFox ↗</ExternalLink><p>A Theorvane product · your tokens stay yours</p></div></div></section>
		</main>
		<footer className="site-footer"><div className="shell site-footer__grid"><div><a className="wordmark" href="#top">LAB<span>FOX</span></a><p>A cross-platform GitLab workflow client from Theorvane.</p></div><nav aria-label="Footer"><div><strong>LabFox</strong><a href="#features">Features</a><a href="#platforms">Platforms</a><ExternalLink href={github}>Source ↗</ExternalLink></div><div><strong>Studio</strong><ExternalLink href={studio}>Theorvane ↗</ExternalLink><ExternalLink href="https://github.com/Theorvane">GitHub ↗</ExternalLink></div></nav></div><div className="shell site-footer__legal"><span>© {new Date().getFullYear()} Theorvane.</span><span>Built with intent.</span></div></footer>
	</>;
}
