import { ExternalLink, SkipLink } from "@theorvane/ui";

import { assetsFor, downloadUrl, releaseNotesUrl, releasesUrl, releaseTag, releaseVersion } from "../lib/releases";

const siteUrl = "https://openscene.app/";
const repositoryUrl = "https://github.com/Theorvane/openscene";

const runFromSource = ["git clone --recurse-submodules https://github.com/Theorvane/OpenScene.git", "cd OpenScene && npm ci", "npm run dev"] as const;



const faq = [
	["Does OpenScene work offline?", "Local projects, timeline editing and FFmpeg export run on your machine. A configured local Ollama model can work without a remote provider account; model availability and hardware still matter. Connected requests require a network connection."],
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


import "./juice.css";

export default function HomePage() {
 return <div className="juice"><SkipLink /><script data-testid="openscene-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
<header className="hero" id="top">
<img src="/juice/hero-ridges.svg" alt="" aria-hidden="true" className="hero-canvas" />
<div className="container">
<nav className="nav" aria-label="Primary">
<a href="#top" className="nav-brand">
<img src="/logo.svg" alt="" width="20" height="20" />
<span>OpenScene</span>
</a>
<div className="nav-links">
<a href="#download">Downloads</a>
<a href="#capabilities">Capabilities</a>
<a href="#agent">Agent</a>
<a href="#providers">Providers</a>
<a href="/docs">Docs</a>
<a href="#faq">FAQ</a>
</div>
<a href="https://github.com/Theorvane/openscene" className="nav-github" target="_blank" rel="noopener noreferrer">GitHub</a>
</nav>
<div className="hero-content">
<div className="badge">Open-source · MIT · Local-first</div>
<div className="hero-headline-wrap">
<h1 className="hero-headline">OpenScene edits with you.</h1>
</div>
<p className="hero-lead">OpenScene is a free MIT-licensed desktop video editor with an AI agent, a real timeline, and local FFmpeg.</p>
<div className="hero-actions">
<a href="#download" className="btn">
<svg className="icon-down" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<line x1="12" y1="5" x2="12" y2="19"></line>
<polyline points="19 12 12 19 5 12"></polyline>
</svg>
<span>Download for desktop</span>
</a>
<a href="https://github.com/Theorvane/openscene" className="btn" target="_blank" rel="noopener noreferrer">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
</svg>
<span>View source on GitHub</span>
</a>
</div>
<div className="os-links">
<span>Also available for:</span>
<a href="#download-windows">Windows (.exe)</a>
<a href="#download-linux">Linux (.AppImage / .deb)</a>
</div>
<div className="hero-facts-wrap">
<div className="hero-fact-rule"></div>
<div className="hero-facts">
<div>Free &amp; MIT-licensed</div>
<div>Local-first workspace</div>
<div>Agent + timeline editing</div>
<div>Real video output</div>
</div>
</div>
<p className="hero-boundary">Your media stays on your machine; authorized connected-model requests may send project context, sampled frames and transcripts to your chosen provider.</p></div>
</div>
<section className="download-section container" id="download" aria-label="Download OpenScene">
<details className="download-picker"><summary className="btn">Downloads · {releaseTag} <span aria-hidden="true">＋</span></summary><div className="download-grid" data-testid="download-grid">{downloads.map(({platform,label,note}) => <article key={platform} id={`download-${platform}`}><h3>{label}</h3><ul>{assetsFor(platform).map(asset => <li key={asset.file}><ExternalLink className="btn" href={downloadUrl(asset)}>Download for {label} · {asset.variant}</ExternalLink></li>)}</ul><p>{note}</p></article>)}</div><p className="media-caption">FFmpeg is installed separately. <ExternalLink href={releaseNotesUrl}>Release notes for {releaseTag} ↗</ExternalLink> · <ExternalLink href={releasesUrl}>All releases ↗</ExternalLink></p></details>
<details className="source-details"><summary>Run from source instead</summary><ol data-testid="run-from-source">{runFromSource.map(line => <li key={line}><code>{line}</code></li>)}</ol><p>Node 22+ · initialize submodules · FFmpeg for export</p></details></section></header>
<main id="main-content" data-testid="openscene-workspace-surface">
<section className="product container">
<h2 className="section-heading">A video editor that<br />understands your cut.</h2>
<p className="section-lead">OpenScene combines a visual timeline, canvas review, an agent chat, and local rendering so you can describe an edit and refine it frame by frame.</p>
<div className="editor-window in-view" id="editorWindow">
<div className="dev-build-bar">
<span className="dev-build-pill"><span className="dev-build-dot"></span>Development build — Editor</span>
<span>OpenScene Desktop · Timeline &amp; Preview</span>
</div>
<div className="editor-screenshot-wrap">
<img src="/screenshots/openscene-editor-1600.webp" alt="OpenScene desktop editor development build showing preview, timeline tracks, and media library" srcSet="/screenshots/openscene-editor-800.webp 800w, /screenshots/openscene-editor-1600.webp 1600w" sizes="92vw" width="1600" height="1000" loading="lazy" />

</div>
<p className="media-caption">Actual development-build editor with supplied demo footage; release builds can differ. <a href="https://github.com/Theorvane/OpenScene/blob/v0.11.0/docs/assets/screenshots/editor.jpg" target="_blank" rel="noopener noreferrer">Source screenshot ↗</a></p></div>
<div className="canvas-showcase">
<div className="canvas-frame">
<img src="/juice/interview.webp" data-img="1" alt="Illustrative outdoor interview scene" width="1536" height="864" loading="lazy" />
<div className="canvas-guide-v1"></div>
<div className="canvas-guide-v2"></div>
<div className="canvas-guide-h1"></div>
<div className="canvas-guide-h2"></div>
</div>
<div className="canvas-copy">
<h3>Describe the cut. Review it on the canvas.</h3>
<p>OpenScene turns a described edit into timeline clips, canvas overlays, and render-ready output you can inspect. Create editable shorts from supplied footage and refine every frame.</p>
<p className="media-caption">AI-generated illustration from the selected design; not OpenScene output or a product screenshot.</p></div>
</div>
</section>
<section className="how container">
<div>
<h2 className="section-heading">How OpenScene<br />works</h2>
<p className="section-lead">OpenScene connects conversation, timeline editing, visual review, and rendering in one desktop workspace.</p>
<div className="accordion" id="howAccordion">
<details className="accordion-item lit" open>
<summary className="accordion-trigger">
<span className="accordion-left">
<svg className="accordion-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="4 7 4 4 20 4 20 7"></polyline><line x1="9" y1="20" x2="15" y2="20"></line><line x1="12" y1="4" x2="12" y2="20"></line></svg>
<span>Describe the edit</span>
</span>
<span className="accordion-num">01</span>
</summary>
<div className="accordion-body">Tell OpenScene what you want: a shorter intro, a cleaner ending, a title, a cutaway, or a specific moment to keep.</div>
</details>
<details className="accordion-item lit">
<summary className="accordion-trigger">
<span className="accordion-left">
<svg className="accordion-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z"></path></svg>
<span>Agent plans the change</span>
</span>
<span className="accordion-num">02</span>
</summary>
<div className="accordion-body">The agent uses structured project tools and asks for approval before writing to the project or starting a job. Read-only inspection runs immediately.</div>
</details>
<details className="accordion-item lit">
<summary className="accordion-trigger">
<span className="accordion-left">
<svg className="accordion-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="6" cy="6" r="3"></circle><circle cx="6" cy="18" r="3"></circle><line x1="20" y1="4" x2="8.12" y2="15.88"></line><line x1="14.47" y1="14.48" x2="20" y2="20"></line><line x1="8.12" y1="8.12" x2="12" y2="12"></line></svg>
<span>Timeline changes appear</span>
</span>
<span className="accordion-num">03</span>
</summary>
<div className="accordion-body">Clips, cuts, and text overlays appear directly on your multi-track timeline so you can adjust them by hand.</div>
</details>
<details className="accordion-item lit">
<summary className="accordion-trigger">
<span className="accordion-left">
<svg className="accordion-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
<span>Canvas review follows</span>
</span>
<span className="accordion-num">04</span>
</summary>
<div className="accordion-body">Inspect source clips and processing nodes, then apply the workflow to the timeline in the same project.</div>
</details>
<details className="accordion-item lit">
<summary className="accordion-trigger">
<span className="accordion-left">
<svg className="accordion-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polygon points="10 8 16 12 10 16 10 8"></polygon></svg>
<span>Render and export</span>
</span>
<span className="accordion-num">05</span>
</summary>
<div className="accordion-body">Export an H.264/AAC MP4 through the FFmpeg installed on your machine. Program Monitor is a best-effort preview; inspect the saved MP4 as final output.</div>
</details>
</div>
</div>
<div className="node-graph-wrap">
<div className="dev-build-bar">
<span className="dev-build-pill"><span className="dev-build-dot"></span>Development build — Canvas &amp; Nodes</span>
<span>Current timeline · Node graph</span>
</div>
<img src="/screenshots/openscene-canvas-1600.webp" alt="OpenScene development build node graph showing video clips wired to Video composition and Title overlays" srcSet="/screenshots/openscene-canvas-800.webp 800w, /screenshots/openscene-canvas-1600.webp 1600w" sizes="(max-width: 800px) 92vw, 50vw" width="1600" height="1000" loading="lazy" />
<p className="media-caption">Actual development-build canvas with supplied demo footage; release builds can differ. <a href="https://github.com/Theorvane/OpenScene/blob/v0.11.0/docs/assets/screenshots/canvas.jpg" target="_blank" rel="noopener noreferrer">Source screenshot ↗</a></p></div>
</section>
<section className="built-wrap container" id="capabilities">
<div className="built-panel">
<h2 className="section-heading">Built for real editing.</h2>
<p className="section-lead">A working editor for supplied footage, timelines, connected canvas workflows, transcript-grounded shorts and local FFmpeg output.</p>
<div className="capability-grid">
<div className="capability-card">
<svg className="capability-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
<h3>Agent Chat</h3>
<p>Ask for an edit in plain language and keep refining the result.</p>
</div>
<div className="capability-card">
<svg className="capability-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><line x1="4" y1="21" x2="4" y2="14"></line><line x1="4" y1="10" x2="4" y2="3"></line><line x1="12" y1="21" x2="12" y2="12"></line><line x1="12" y1="8" x2="12" y2="3"></line><line x1="20" y1="21" x2="20" y2="16"></line><line x1="20" y1="12" x2="20" y2="3"></line><line x1="1" y1="14" x2="7" y2="14"></line><line x1="9" y1="8" x2="15" y2="8"></line><line x1="17" y1="16" x2="23" y2="16"></line></svg>
<h3>Timeline editor</h3>
<p>Move clips, trim ranges, and inspect the sequence directly.</p>
</div>
<div className="capability-card">
<svg className="capability-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>
<h3>Canvas review</h3>
<p>Connect sources and processing nodes, then apply the workflow to the timeline.</p>
</div>
</div>
</div>
</section>
<section className="split-section container" id="agent" aria-label="What the agent can do">
<div className="split-rule"></div>
<div className="split-grid">
<div className="split-text">
<h2 className="section-heading">Agent</h2>
<div className="split-sub">Your cuts, <span className="hl-wrap in-view" id="agentHighlight">described.</span></div>
<p className="split-body">OpenScene can help plan and apply video edits from a described outcome. The workspace keeps the result inspectable on the timeline and canvas.</p>
<p className="split-note">Anything that writes to your project or starts a job asks for approval. Tools include getProjectTimeline, watchProjectVideo, addClipToTimeline, trimTimelineClip and AutoClip for transcript-grounded editable shorts.</p>
<a href="/docs/edit-agent" className="btn split-btn">
<span>Learn more</span>
<svg className="icon-right" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
</a>
</div>
<div className="tile-cluster" aria-hidden="true">
<div className="tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><polyline points="4 7 4 4 20 4 20 7"></polyline><line x1="9" y1="20" x2="15" y2="20"></line><line x1="12" y1="4" x2="12" y2="20"></line></svg><span>Text</span></div>
<div className="tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg><span>Agent</span></div>
<div className="tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><line x1="4" y1="6" x2="20" y2="6"></line><line x1="4" y1="12" x2="16" y2="12"></line><line x1="4" y1="18" x2="12" y2="18"></line></svg><span>Transcript</span></div>
<div className="tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg><span>Audio</span></div>
<div className="tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><rect x="2" y="2" width="20" height="20" rx="2.18"></rect><line x1="7" y1="2" x2="7" y2="22"></line><line x1="17" y1="2" x2="17" y2="22"></line></svg><span>Clips</span></div>
<div className="tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><line x1="4" y1="12" x2="20" y2="12"></line><line x1="8" y1="6" x2="8" y2="18"></line><line x1="16" y1="6" x2="16" y2="18"></line></svg><span>Timeline</span></div>
<div className="tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><rect x="3" y="3" width="18" height="18" rx="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg><span>Canvas</span></div>
<div className="tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg><span>Export</span></div>
</div>
</div>
</section>
<section className="split-section container" id="providers" aria-label="Model providers">
<div className="split-rule"></div>
<div className="split-grid">
<div className="split-text">
<h2 className="section-heading">Providers</h2>
<div className="split-sub">Bring the model you <span style={{ color: "var(--ink)" }}>already use.</span></div>
<p className="split-body">Use a supported connected provider, a configured local Ollama model, or an installed Claude Code or Codex CLI runtime. Available tools and charges depend on the connection.</p>
<p className="split-note">Ollama does not require a remote provider account. Model availability and hardware still matter. Antigravity and OpenCode CLI connections remain unavailable.</p>
</div>
<div className="provider-row" role="group" aria-label="Supported connection paths"><a className="provider-btn" href="https://ollama.com" target="_blank" rel="noopener noreferrer">Ollama</a><a className="provider-btn" href="/docs/providers">API key</a><a className="provider-btn" href="/docs/providers">Claude<br />Code</a><a className="provider-btn" href="/docs/providers">Codex<br />CLI</a></div>
</div>
</section>
<section className="split-section container" id="local-first">
<div className="split-rule"></div>
<div className="split-grid">
<div className="split-text">
<h2 className="section-heading">Privacy &amp; control</h2>
<div className="split-sub"><span className="hl-wrap hl-privacy">Local FFmpeg.</span> Real output.</div>
<p className="split-body">Projects, imported media, transcripts and exports stay on your device. OpenScene reaches a connected model only when you ask it to, using your chosen connection.</p>
<p className="split-note">Authorized connected-model requests may send project context, sampled frames and transcripts to the chosen provider. Install FFmpeg separately under Settings → Local Tools; titles and captions require drawtext.</p>
</div>
<div className="tile-cluster" aria-hidden="true">
<div className="tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg><span>Local project</span></div>
<div className="tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><rect x="4" y="4" width="16" height="16" rx="2"></rect><rect x="9" y="9" width="6" height="6"></rect></svg><span>Models</span></div>
<div className="tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg><span>FFmpeg</span></div>
<div className="tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><rect x="2" y="2" width="20" height="20" rx="2.18"></rect></svg><span>Media</span></div>
<div className="tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><line x1="4" y1="12" x2="20" y2="12"></line><line x1="8" y1="6" x2="8" y2="18"></line></svg><span>Timeline</span></div>
<div className="tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><rect x="3" y="3" width="18" height="18" rx="2"></rect></svg><span>Canvas</span></div>
<div className="tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M9 18V5l12-2v13"></path></svg><span>Audio</span></div>
<div className="tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline></svg><span>Export</span></div>
</div>
</div>
</section>
<section className="why container">
<h2 className="section-heading">Why OpenScene</h2>
<p className="section-lead">OpenScene gives creators a free, local, open-source editor with an agent that helps shape the edit.</p>
<div className="benefit-grid">
<div className="benefit-card">
<svg className="benefit-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.74-8z"></path></svg>
<h3>Free &amp; MIT</h3>
<p>Use the editor and contribute to an open-source video workflow.</p>
</div>
<div className="benefit-card">
<svg className="benefit-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"></rect><circle cx="9" cy="10" r="1"></circle><circle cx="15" cy="10" r="1"></circle><path d="M8 15c1.5 1.5 6.5 1.5 8 0"></path></svg>
<h3>Agent-assisted</h3>
<p>Describe a cut, refine the plan, review the result, and export.</p>
</div>
<div className="benefit-card">
<svg className="benefit-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
<h3>Local-first</h3>
<p>Work on your machine with local projects and local FFmpeg rendering.</p>
</div>
<div className="benefit-card">
<svg className="benefit-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
<h3>Inspectable</h3>
<p>Keep agent help connected to the timeline, canvas, and final output.</p>
</div>
</div>
</section>
<section className="faq container" id="faq" aria-label="Common questions">
<h2 className="section-heading">FAQ</h2>
<p className="section-lead">Quick answers about OpenScene, downloads, editing, and local rendering.</p>
<div className="faq-list">{faq.map(([question, answer]) => <details className="faq-item" key={question}><summary className="faq-trigger">{question}<span className="faq-chevron" aria-hidden="true">⌄</span></summary><p className="faq-answer">{answer}</p></details>)}</div>
</section>
<section className="container">
<div className="closing-panel" id="closingPanel">
<img src="/juice/closing-waves.svg" alt="" aria-hidden="true" className="closing-canvas" />
<div className="closing-content">
<h2 className="section-heading">Start editing with OpenScene.</h2>
<p className="section-lead">Download OpenScene for your desktop and try the agent, timeline, canvas, and local export workflow.</p>
<div className="closing-actions">
<a href="#download" className="btn">
<svg className="icon-down" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<line x1="12" y1="5" x2="12" y2="19"></line><polyline points="19 12 12 19 5 12"></polyline>
</svg>
<span>Choose your download</span>
</a>
<a href="/docs" className="btn">
<span>View documentation</span>
<svg className="icon-right" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline>
</svg>
</a>
</div>
</div>
</div>
</section>
</main>
<footer className="footer container">
<div className="footer-top">
<a href="#top" className="nav-brand">
<img src="/logo.svg" alt="" width="20" height="20" />
<span>OpenScene</span>
</a>
<div className="footer-socials">

<a href="https://github.com/Theorvane/openscene" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
</a>

</div>
</div>
<div className="footer-rule"></div>
<nav className="footer-grid" aria-label="OpenScene footer">
<div>
<p className="footer-desc">OpenScene is an open-source, local-first desktop video editor with an AI agent, timeline editing, canvas review, and FFmpeg-based rendering.</p>
<p className="footer-copy">© 2026 OpenScene. MIT-licensed open-source software.</p>
</div>
<div className="footer-col">
<h3>Explore</h3>
<ul>
<li><a href="#download">Downloads</a></li>
<li><a href="#capabilities">Capabilities</a></li>
<li><a href="#agent">Agent</a></li>
<li><a href="#providers">Providers</a></li>
<li><a href="/docs">Docs</a></li>
<li><a href="#faq">FAQ</a></li>
</ul>
</div>
<div className="footer-col">
<h3>Resources</h3>
<ul>
<li><a href="https://github.com/Theorvane/openscene" target="_blank" rel="noopener noreferrer">GitHub</a></li>
<li><a href="/docs">Documentation</a></li>
<li><a href="https://github.com/Theorvane/openscene/releases">Changelog</a></li>
<li><a href="/docs/ko" hrefLang="ko">한국어 문서</a></li><li><a href="/docs/install">Install and run</a></li><li><a href="https://theorvane.tech/" target="_blank" rel="noopener noreferrer">Theorvane ↗</a></li></ul>
</div>
</nav>
</footer>

</div>;
}
