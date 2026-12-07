import { ExternalLink, SkipLink } from "@theorvane/ui";

const github = "https://github.com/Theorvane/planguard";
const studio = "https://theorvane.tech/";
const siteUrl = "https://planguard.theorvane.tech/";

const features = [
	{
		number: "01",
		title: "Terraform review in your runner",
		body: "Run plan preparation against trusted default-branch code with an explicitly triggered workflow. Review the sanitized plan before sharing it with your chosen AI provider.",
	},
	{
		number: "02",
		title: "The plan, explained in plain language",
		body: "An optional AI explanation turns sanitized Terraform-plan JSON into a readable GitHub Step Summary. Your own provider key stays in GitHub Actions secrets.",
	},
	{
		number: "03",
		title: "Deterministic decisions",
		body: "Policy, risk and pass/fail decisions belong to deterministic code. AI explanation does not approve changes, choose a risk score, or control deployment.",
	},
	{
		number: "04",
		title: "You keep the apply",
		body: "PlanGuard does not run terraform apply. Separate the Terraform job from the AI-key job; your team owns cloud credentials, policy gates and deployment.",
	},
] as const;

const checks = ["Destroys", "Forced replacements", "IAM & permission changes", "Blast radius"] as const;

const schema = {
	"@context": "https://schema.org",
	"@type": "SoftwareApplication",
	name: "PlanGuard",
	url: siteUrl,
	applicationCategory: "DeveloperApplication",
	operatingSystem: "Web, CI",
	description: "Terraform-plan review in GitHub Actions with optional bring-your-own AI explanation and application-owned deterministic policy.",
	offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
	publisher: { "@type": "Organization", name: "Theorvane", url: studio },
};

export default function HomePage() {
	return <>
		<SkipLink />
		<script data-testid="product-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
		<header className="site-header shell">
			<a className="wordmark" href="#top">PLAN<span>GUARD</span></a>
			<nav aria-label="Primary"><a href="#features">Features</a><a href="#checks">What it checks</a><ExternalLink href={studio}>Theorvane ↗</ExternalLink><ExternalLink className="button ghost" href={github}>GitHub ↗</ExternalLink></nav>
		</header>
		<main id="main-content">
			<section className="hero" data-testid="planguard-hero" id="top">
				<div className="shell hero__grid hero__grid--showcase">
					<div className="hero__copy">
						<p className="eyebrow">Terraform review · GitHub Actions · v1.0.4</p>
						<h1>Review the plan.<br /><em>Keep the apply.</em></h1>
						<p className="lede">Review Terraform plans in your GitHub runner. Add an optional AI explanation; deterministic policy owns the verdict and your team owns apply.</p>
						<div className="actions"><ExternalLink className="button primary" href="https://github.com/Theorvane/planguard/blob/v1.0.4/README.md#quick-start">Use the Action ↗</ExternalLink><a className="button" href="#features">See what it does</a></div>
						<p className="hero__meta">Terraform · pull requests · your CI · your credentials</p>
					</div>
					<figure className="workflow-illustration"><figcaption>Workflow illustration / trusted code, separate jobs</figcaption><ol><li>Prepare a Terraform plan</li><li>Remove marked sensitive values</li><li>Explain on a fresh runner</li><li>Keep policy and apply with your team</li></ol><pre tabIndex={0} aria-label="Abbreviated Action configuration example"><code>{`# Explanation step on a separate fresh runner
uses: Theorvane/planguard@v1
with:
  api-key: ${"$"}{{ secrets.PLANGUARD_AI_API_KEY }}
  model: gpt-4.1-mini
  plan-json-path: plan-artifact/planguard-sanitized-plan.json`}</code></pre><ExternalLink className="workflow-evidence" href="https://github.com/Theorvane/planguard/blob/v1.0.4/README.md#quick-start">Full trusted two-job workflow ↗</ExternalLink></figure>
				</div>
			</section>

			<section className="features shell" id="features">
				<div className="section-intro"><p className="eyebrow">What it does / 01</p><h2>Understand the plan,<br /><em>keep the decision.</em></h2><p>The documented secure default runs manually against trusted default-branch code. It does not execute unreviewed pull-request Terraform alongside credentials.</p></div>
				<div className="feature-grid">
					{features.map((feature) => (
						<article className="feature" key={feature.number}>
							<span className="feature__num">{feature.number}</span>
							<h3>{feature.title}</h3>
							<p>{feature.body}</p><ExternalLink className="workflow-evidence" href="https://github.com/Theorvane/planguard/blob/v1.0.4/README.md#quick-start">Released setup and boundaries ↗</ExternalLink>
						</article>
					))}
				</div>
			</section>

			<section className="checks shell" id="checks">
				<div className="section-intro"><p className="eyebrow">What it checks / 02</p><h2>Every plan,<br /><em>read for risk.</em></h2><p>Inspect resource changes in the plan and apply independent deterministic policy gates. AI explanations help review; they do not certify safety or predict outages.</p></div>
				<ul className="check-rail" aria-label="Risk signals PlanGuard checks">{checks.map((name) => <li key={name}>{name}</li>)}</ul>
			</section>

			<section className="close"><div className="shell close__grid"><p className="eyebrow">Open source · MIT</p><h2>Review the plan. Keep the apply.</h2><div><ExternalLink className="button primary" href={github}>Get PlanGuard ↗</ExternalLink><p>A Theorvane product · optional provider requests use sanitized plan JSON</p></div></div></section>
		</main>
		<footer className="site-footer"><div className="shell site-footer__grid"><div><a className="wordmark" href="#top">PLAN<span>GUARD</span></a><p>Terraform-plan review in GitHub Actions, from Theorvane.</p></div><nav aria-label="Footer"><div><strong>PlanGuard</strong><a href="#features">Features</a><a href="#checks">What it checks</a><ExternalLink href={github}>Source ↗</ExternalLink></div><div><strong>Studio</strong><ExternalLink href={studio}>Theorvane ↗</ExternalLink><ExternalLink href="https://github.com/Theorvane">GitHub ↗</ExternalLink></div></nav></div><div className="shell site-footer__legal"><span>© {new Date().getFullYear()} Theorvane.</span><span>Built with intent.</span></div></footer>
	</>;
}
