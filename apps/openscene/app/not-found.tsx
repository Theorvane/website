import { SkipLink } from "@theorvane/ui";

import "./docs/docs.css";

const repositoryUrl = "https://github.com/Theorvane/openscene";

export default function NotFound() {
	return (
		<div className="juice-docs">
			<SkipLink />
			<header className="topbar">
				<div className="container topbar-inner">
					<div className="topbar-left">
						<a href="/" className="nav-brand">
							<img src="/logo.svg" alt="" width={20} height={20} />
							<span>OpenScene</span>
						</a>
						<span className="brand-sep" aria-hidden="true">/</span>
						<a href="/docs" className="doc-label">
							Documentation
						</a>
					</div>

					<div className="topbar-right">
						<div className="lang-switch" role="group" aria-label="Language">
							<a href="/docs" hrefLang="en" className="lang-btn">
								English
							</a>
							<a href="/docs/ko" hrefLang="ko" className="lang-btn">
								한국어
							</a>
						</div>
						<a href={repositoryUrl} className="nav-github" target="_blank" rel="noopener noreferrer">
							<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
								<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
							</svg>
							<span>GitHub</span>
						</a>
					</div>
				</div>
			</header>

			<main id="main-content" className="container not-found-main">
				<section className="not-found-card" aria-labelledby="not-found-heading">
					<div className="notice-top">
						<span className="notice-pill">
							<span className="notice-dot" aria-hidden="true" />
							404 · Page not found
						</span>
					</div>
					<h1 id="not-found-heading" className="not-found-title">
						This page does not exist.
					</h1>
					<p className="not-found-lead">
						The route you requested is not part of OpenScene or its bilingual documentation. Return to the main site or open the documentation hub below.
					</p>
					<div className="not-found-actions">
						<a href="/" className="juice-btn">
							Back to OpenScene
						</a>
						<a href="/docs" className="juice-btn">
							Open documentation
						</a>
						<a href="/docs/ko" hrefLang="ko" className="juice-btn">
							한국어 문서
						</a>
					</div>
				</section>
			</main>

			<footer className="doc-footer">
				<div className="container doc-footer-inner">
					<p className="footer-copy">© 2026 Theorvane. OpenScene is open source under the MIT License. Local by design.</p>
					<div className="doc-footer-links">
						<a href="/">Home</a>
						<a href="/docs">Documentation</a>
						<a href={repositoryUrl} target="_blank" rel="noopener noreferrer">
							GitHub
						</a>
					</div>
				</div>
			</footer>
		</div>
	);
}
