import { ExternalLink, ProductScreenshot, SkipLink } from "@theorvane/ui";

import { assetsFor, downloadUrl, releaseNotesUrl, releasesUrl, releaseTag, releaseVersion } from "../lib/releases";

const siteUrl = "https://openscene.app/";
const repositoryUrl = "https://github.com/Theorvane/openscene";
const readmeUrl = "https://github.com/Theorvane/openscene#readme";
const theorvaneUrl = "https://theorvane.tech/";
const ollamaUrl = "https://ollama.com";

const runFromSource = ["git clone --recurse-submodules https://github.com/Theorvane/OpenScene.git", "cd OpenScene && npm ci", "npm run dev"] as const;

const capabilities = [
	["01", "Edit", "A real timeline", "Video and audio tracks, trim, split, move, duplicate, keyframes, transitions, per-track mix, undo and redo — then an H.264/AAC MP4 through the FFmpeg already on your machine."],
	["02", "Delegate", "An agent at the controls", "The chat panel beside the timeline calls the same operations the interface does. Describe the cut; it reads the project, places the clip, and reports what it changed."],
	["03", "Watch", "It can see the footage", "Ask about a clip and frames are sampled and handed to the model as images with timestamps, so the answer comes from what is on screen rather than from the file name."],
	["04", "Connect", "A canvas for the same edit", "Join sources and processing blocks, trim, mix audio, change speed, and apply the workflow to the timeline in the same project."],
	["05", "Review", "Shorts from your footage", "Transcript-grounded AutoClip can create editable child edits and MP4 exports. Results depend on source evidence and the selected model; automatic subject tracking is not included."],
	["06", "Keep", "Projects are just folders", "You pick the folder. Media, chat history, and generated results are written inside it, and removing a project from the list never deletes the folder you chose."],
] as const;

const agentTools = [
	["Read the timeline and asset metadata", "getProjectTimeline"],
	["Watch footage as sampled frames", "watchProjectVideo"],
	["Place, trim, and restyle clips", "addClipToTimeline · trimTimelineClip · updateClipEffects"],
	["Review transcript-grounded shorts", "AutoClip · editable child edits"],
	["Start a local export", "exportProjectVideo"],
] as const;

const faq = [
	["Does it cost anything?", "OpenScene is free and MIT licensed. Model providers bill you directly if you connect one; the project never sits between you and them."],
	["Do I need an AI subscription?", "No remote provider subscription is required for a configured local Ollama model. You can also connect a supported provider or installed CLI runtime; access and charges depend on that connection."],
	["Which providers can I use?", "Connect a supported provider, configure a local Ollama model, or use a supported installed Claude Code or Codex CLI runtime. Available tools and charges depend on the connection. Antigravity and OpenCode CLI connections remain unavailable."],
	["Where does my footage go?", "Projects, imported media, transcripts and exports are stored locally. Authorized connected-model requests can send project context, sampled frames and transcripts to your selected provider."],
	["Do I need FFmpeg?", "Yes. Configure FFmpeg under Settings → Local Tools for export. Titles and captions need a build with drawtext. Program Monitor is a best-effort preview; the saved FFmpeg MP4 is the supported final output."],
	["Is there an installer?", `Yes. Release ${releaseVersion} includes macOS, Windows, and Linux builds. macOS builds are signed with a Developer ID certificate but are not notarized by Apple, and macOS may block opening. Windows and Linux builds are unsigned. Read the release notes for platform limits; installed-app opening and update installation remain unverified.`],
	["How do updates reach me?", "Use the explicit update-check, download and installation controls. Installed-app opening and update installation remain unverified; source checkouts update when you pull and rebuild."],
] as const;

/** Platform order follows the desktop share the project sees, not alphabetical order. */
const downloads = [
	{ platform: "macos" as const, label: "macOS", note: "Developer ID signed, not notarized; macOS may block opening" },
	{ platform: "windows" as const, label: "Windows", note: "Unsigned — SmartScreen warns on first run" },
	{ platform: "linux" as const, label: "Linux", note: "Unsigned, as AppImage and deb normally are" },
];

const schema = {
	"@context": "https://schema.org",
	"@graph": [
		{ "@type": "SoftwareApplication", "@id": `${siteUrl}#application`, name: "OpenScene", url: siteUrl, applicationCategory: "VideoApplication", operatingSystem: "macOS, Windows, Linux", description: "A local-first desktop video editor with an editing assistant, timeline, connected canvas, transcript-grounded shorts and FFmpeg export.", isAccessibleForFree: true, license: "https://opensource.org/licenses/MIT", codeRepository: repositoryUrl, softwareVersion: releaseVersion, downloadUrl: `${siteUrl}#download`, softwareRequirements: "FFmpeg on the host machine for export; Node.js 22 or newer to run from source", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, author: { "@id": "https://theorvane.tech/#organization" } },
		{ "@type": "WebSite", "@id": `${siteUrl}#website`, name: "OpenScene", url: siteUrl, inLanguage: "en", publisher: { "@id": "https://theorvane.tech/#organization" } },
		{ "@type": "FAQPage", "@id": `${siteUrl}#faq`, mainEntity: faq.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
	],
};

export default function HomePage() {
	return <><SkipLink /><script data-testid="openscene-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
		<header className="shell"><a className="wordmark" href="#top"><img className="wordmark__mark" src="/logo.svg" alt="" width="24" height="24" />OPEN<span>SCENE</span></a><nav aria-label="Primary"><a href="#download">Download</a><a href="#capabilities">Capabilities</a><a href="#agent">Agent</a><a href="#providers">Providers</a><a href="/docs">Docs</a><a href="#faq">FAQ</a><ExternalLink href={repositoryUrl}>GitHub ↗</ExternalLink></nav></header>

		<main className="product-surface product-surface--openscene" data-testid="openscene-workspace-surface" id="main-content">
			<section className="hero shell" id="top">
				<div>
					<p className="eyebrow">Open source · MIT · Local-first</p>
					<h1>The video editor<br /><em>that edits with you.</em></h1>
					<p className="lede">Describe a cut. Refine it on the timeline and canvas. Export through FFmpeg.</p>
					<div className="actions"><a className="button primary" href="#download">Download for desktop</a><ExternalLink className="button" href={repositoryUrl}>View source on GitHub ↗</ExternalLink><a className="button" href="/docs">Read the docs</a></div><p className="hero-boundary">Your media stays on your machine; connected-model requests may send authorized context, frames, and transcripts to your chosen provider.</p>
				</div>
				<div className="hero__media"><ProductScreenshot src="/screenshots/openscene-editor-1600.webp" srcSet="/screenshots/openscene-editor-800.webp 800w, /screenshots/openscene-editor-1600.webp 1600w" width={1600} height={1000} alt="OpenScene editor with a project tree, video preview, imported demo footage and a multi-clip timeline" caption="Actual development-build UI with supplied demo footage. Release builds can differ; OpenScene did not generate this video." sourceHref="https://github.com/Theorvane/OpenScene/blob/v0.11.0/docs/assets/screenshots/editor.jpg" loading="eager" sizes="(max-width: 1200px) 100vw, 1152px" /><details className="source-details"><summary>Run from source instead</summary><ol data-testid="run-from-source">{runFromSource.map((line) => <li key={line}><code>{line}</code></li>)}</ol><p>Node 22+ · initialize submodules · FFmpeg for export</p></details></div>
			</section>

			<section className="downloads shell" id="download" aria-label="Download OpenScene">
				<p className="eyebrow">Download · {releaseTag}</p>
				<h2>Every desktop,<br /><em>one release.</em></h2>
				<p className="note">Packaged builds for all three platforms, published from the same tag. FFmpeg is still yours to install — OpenScene drives the one on your machine rather than bundling its own.</p>
				<div className="download-grid" data-testid="download-grid">
					{downloads.map(({ platform, label, note }) => (
						<article key={platform}>
							<h3>{label}</h3>
							<ul>{assetsFor(platform).map((asset) => (
								<li key={asset.file}><ExternalLink className="button" href={downloadUrl(asset)}>Download for {label} · {asset.variant}</ExternalLink></li>
							))}</ul>
							<p>{note}</p>
						</article>
					))}
				</div>
				<p className="note"><ExternalLink href={releaseNotesUrl}>Release notes for {releaseTag} ↗</ExternalLink> · <ExternalLink href={releasesUrl}>All releases ↗</ExternalLink></p>
			</section>

			<section className="evidence-panel shell" aria-label="Agent approval request"><div><p className="eyebrow">Agent approval request</p><h2>Edit locally.<br /><em>Direct the work.</em></h2><p>A write action asks for consent; read-only timeline inspection remains immediate.</p></div><div><img src="/logo.svg" alt="OpenScene" width="48" height="48" /><ProductScreenshot src="/screenshots/openscene-canvas-1600.webp" srcSet="/screenshots/openscene-canvas-800.webp 800w, /screenshots/openscene-canvas-1600.webp 1600w" width={1600} height={1000} alt="OpenScene canvas showing connected source clips and processing nodes for the demo edit" caption="Actual development-build canvas with a demo project. Release builds can differ." sourceHref="https://github.com/Theorvane/OpenScene/blob/v0.11.0/docs/assets/screenshots/canvas.jpg" /></div></section>
			<section className="features shell" id="capabilities" aria-label="OpenScene capabilities">
				{capabilities.map(([number, verb, title, description]) => <article key={verb}><b>{number}</b><h2><span>{verb}</span> {title}</h2><p>{description}</p><ExternalLink className="workflow-evidence" href="https://github.com/Theorvane/OpenScene/blob/v0.11.0/README.md">Released editing workflow ↗</ExternalLink></article>)}
			</section>

			<section className="agent shell" id="agent" aria-label="What the agent can do">
				<p className="eyebrow">Not a copilot that writes suggestions</p>
				<h2>It operates the editor.</h2>
				<p className="lede">The agent uses registered, structured project tools. The main process resolves authorized project and asset IDs and validates editing operations before saving changes.</p>
				<ul className="tool-list">{agentTools.map(([label, tools]) => <li key={label}><span>{label}</span><code>{tools}</code></li>)}</ul>
				<p className="note">Anything that writes to your project or starts a job <strong>asks for approval</strong> before it runs. Read-only calls go through immediately. Conversations are kept per project as sessions you can switch between or delete.</p>
			</section>

			<section className="providers shell" id="providers" aria-label="Model providers">
				<div>
					<p className="eyebrow">Bring your own everything</p>
					<h2>Your editing model.<br />Your connection.</h2>
					<p className="lede">Use a supported connected provider, a configured local model, or an installed CLI runtime. Choose in Settings; available tools depend on the selected connection.</p>
				</div>
				<dl className="provider-grid">
					<div><dt>Local</dt><dd><ExternalLink href={ollamaUrl}>Ollama</ExternalLink> runs a configured model locally without requiring a remote provider account. Model availability and hardware still matter.</dd></div>
					<div><dt>API key</dt><dd>Connect a supported provider in Settings. Authorized requests use that connection; provider access and charges depend on your account.</dd></div>
					<div><dt>Installed CLI</dt><dd>Supported Claude Code and Codex CLI connections use the editor approval flow. Antigravity and OpenCode remain unavailable.</dd></div>
					<div><dt>Editing scope</dt><dd>OpenScene edits supplied footage. Source-video generation, voice synthesis, production boards and mobile apps are outside the active scope.</dd></div>
				</dl>
			</section>

			<section className="local shell" id="local-first">
				<p className="eyebrow">A boundary you can read in the source</p>
				<h2>Your footage is not the product.</h2>
				<p>Projects, imported media, transcripts and exports stay on your device. The app reaches a connected model <strong>only when you ask it to</strong>, using your chosen connection.</p>
				<p>Projects, media, transcripts and exports are stored locally. Authorized connected-model requests may send project context, sampled frames and transcripts to the chosen provider. Local storage does not make every model request local.</p>
				<ExternalLink href={repositoryUrl}>Inspect the source ↗</ExternalLink>
			</section>

			<section className="faq shell" id="faq" aria-label="Common questions">
				<h2>Common questions</h2>
				<div className="faq-grid">{faq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
			</section>
		</main>

		<footer className="site-footer"><div className="shell footer-grid"><div className="footer-brand"><a className="wordmark" href="#top"><img className="wordmark__mark" src="/logo.svg" alt="" width="24" height="24" />OPEN<span>SCENE</span></a><p>A local-first desktop video editor with an agent that can drive it.</p></div><nav aria-label="OpenScene footer" className="footer-nav"><div><strong>Explore</strong><a href="#download">Download</a><a href="#capabilities">Capabilities</a><a href="#agent">Agent</a><a href="#providers">Providers</a><a href="#faq">FAQ</a></div><div><strong>Documentation</strong><a href="/docs">Documentation</a><a href="/docs/ko" hrefLang="ko">한국어 문서</a><a href="/docs/install">Install and run</a><ExternalLink href={readmeUrl}>README ↗</ExternalLink></div><div><strong>Project</strong><ExternalLink href={repositoryUrl}>Repository ↗</ExternalLink><ExternalLink href={releasesUrl}>Releases ↗</ExternalLink></div><div><strong>Company</strong><ExternalLink href={theorvaneUrl}>Theorvane ↗</ExternalLink></div></nav></div><div className="shell footer-legal"><span>© 2026 Theorvane. OpenScene is open source under the MIT License.</span><span>Local by design.</span></div></footer>
	</>;
}
