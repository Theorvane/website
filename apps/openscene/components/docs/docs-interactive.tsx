"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "../../lib/docs/types";

export type TocHeading = {
	readonly id: string;
	readonly text: string;
};

export type SidebarGroupItem = {
	readonly id: string;
	readonly title: string;
	readonly links: readonly { readonly slug: string; readonly href: string; readonly title: string }[];
};

export type LanguageOption = {
	readonly locale: Locale;
	readonly label: string;
	readonly href: string;
	readonly active: boolean;
};

export type PagerLink = {
	readonly href: string;
	readonly title: string;
};

type DocsInteractiveShellProps = {
	readonly locale: Locale;
	readonly activeSlug?: string | undefined;
	readonly repositoryUrl: string;
	readonly docsHomeHref: string;
	readonly docsLabel: string;
	readonly hubLabel: string;
	readonly languageLabel: string;
	readonly languages: readonly LanguageOption[];
	readonly groups: readonly SidebarGroupItem[];
	readonly headings?: readonly TocHeading[] | undefined;
	readonly onThisPageLabel: string;
	readonly previousLabel: string;
	readonly nextLabel: string;
	readonly previous?: PagerLink | undefined;
	readonly next?: PagerLink | undefined;
	readonly homeLabel: string;
	readonly footerCopy: string;
	readonly children: React.ReactNode;
};

export function CopyCodeButton({ text, locale }: { readonly text: string; readonly locale: Locale }) {
	const [copied, setCopied] = useState(false);

	const handleCopy = useCallback(async () => {
		try {
			await navigator.clipboard.writeText(text);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 1600);
		} catch {
			// Clipboard API may be unavailable in restricted contexts.
		}
	}, [text]);

	const copyLabel = locale === "ko" ? "복사" : "Copy";
	const copiedLabel = locale === "ko" ? "복사됨" : "Copied";

	return (
		<button type="button" className={copied ? "copy-btn copied" : "copy-btn"} onClick={handleCopy}>
			{copied ? copiedLabel : copyLabel}
		</button>
	);
}

export function TableOfContents({ headings, label }: { readonly headings: readonly TocHeading[]; readonly label: string }) {
	const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? "");

	useEffect(() => {
		if (headings.length === 0 || typeof IntersectionObserver === "undefined") return;
		const elements = headings
			.map((heading) => document.getElementById(heading.id))
			.filter((element): element is HTMLElement => element !== null);
		if (elements.length === 0) return;

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						setActiveId(entry.target.id);
					}
				}
			},
			{ rootMargin: "-84px 0px -70% 0px" },
		);

		for (const element of elements) observer.observe(element);
		return () => observer.disconnect();
	}, [headings]);

	if (headings.length === 0) return null;

	return (
		<aside className="toc" aria-label={label}>
			<div className="toc-title">{label}</div>
			<ul className="toc-list">
				{headings.map((heading) => (
					<li key={heading.id}>
						<a href={`#${heading.id}`} className={activeId === heading.id ? "active" : undefined}>
							{heading.text}
						</a>
					</li>
				))}
			</ul>
		</aside>
	);
}

export function DocsInteractiveShell({
	locale,
	activeSlug,
	repositoryUrl,
	docsHomeHref,
	docsLabel,
	hubLabel,
	languageLabel,
	languages,
	groups,
	headings,
	onThisPageLabel,
	previousLabel,
	nextLabel,
	previous,
	next,
	homeLabel,
	footerCopy,
	children,
}: DocsInteractiveShellProps) {
	const [drawerOpen, setDrawerOpen] = useState(false);
	const menuBtnRef = useRef<HTMLButtonElement>(null);
	const closeBtnRef = useRef<HTMLButtonElement>(null);

	const openDrawer = useCallback(() => {
		setDrawerOpen(true);
	}, []);

	const closeDrawer = useCallback((returnFocus = false) => {
		setDrawerOpen(false);
		if (returnFocus) {
			menuBtnRef.current?.focus();
		}
	}, []);

	useEffect(() => {
		if (!drawerOpen) {
			document.body.style.overflow = "";
			return;
		}
		document.body.style.overflow = "hidden";
		closeBtnRef.current?.focus();

		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				closeDrawer(true);
			}
		};
		document.addEventListener("keydown", onKeyDown);
		return () => {
			document.body.style.overflow = "";
			document.removeEventListener("keydown", onKeyDown);
		};
	}, [drawerOpen, closeDrawer]);

	const isArticle = Boolean(activeSlug);
	const hasToc = isArticle && Boolean(headings && headings.length > 0);
	const openNavLabel = locale === "ko" ? "문서 탐색 열기" : "Open documentation navigation";
	const closeNavLabel = locale === "ko" ? "문서 탐색 닫기" : "Close documentation navigation";

	return (
		<>
			<header className="topbar">
				<div className="container topbar-inner">
					<div className="topbar-left">
						<button
							ref={menuBtnRef}
							type="button"
							className="mobile-menu-btn"
							aria-label={openNavLabel}
							aria-controls="docsSidebar"
							aria-expanded={drawerOpen}
							onClick={openDrawer}
						>
							<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
								<line x1="3" y1="6" x2="21" y2="6" />
								<line x1="3" y1="12" x2="21" y2="12" />
								<line x1="3" y1="18" x2="21" y2="18" />
							</svg>
						</button>
						<a href="/" className="nav-brand">
							<img src="/logo.svg" alt="" width={20} height={20} />
							<span>OpenScene</span>
						</a>
						<span className="brand-sep" aria-hidden="true">/</span>
						<a href={docsHomeHref} className="doc-label">
							{docsLabel}
						</a>
					</div>

					<div className="topbar-right">
						<div className="lang-switch" role="group" aria-label={languageLabel}>
							{languages.map((lang) => (
								<a
									key={lang.locale}
									href={lang.href}
									hrefLang={lang.locale}
									className={lang.active ? "lang-btn active" : "lang-btn"}
									aria-current={lang.active ? "true" : undefined}
								>
									{lang.label}
								</a>
							))}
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

			<div className={drawerOpen ? "drawer-backdrop open" : "drawer-backdrop"} aria-hidden="true" onClick={() => closeDrawer(false)} />

			{/* The root layout declares lang="en" for the whole site, so the translated subtree marks its own. */}
			<div className={hasToc ? "container docs-shell docs-shell--article doc-layout" : "container docs-shell doc-layout"} lang={locale}>
				<aside className={drawerOpen ? "sidebar open" : "sidebar"} id="docsSidebar" aria-label={docsLabel}>
					<div className="sidebar-header-mobile">
						<span className="doc-label">{docsLabel}</span>
						<button
							ref={closeBtnRef}
							type="button"
							className="mobile-menu-btn sidebar-close-btn"
							aria-label={closeNavLabel}
							onClick={() => closeDrawer(true)}
						>
							<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
								<line x1="18" y1="6" x2="6" y2="18" />
								<line x1="6" y1="6" x2="18" y2="18" />
							</svg>
						</button>
					</div>

					<a
						href={docsHomeHref}
						className={activeSlug ? "sidebar-overview-link" : "sidebar-overview-link active"}
						aria-current={activeSlug ? undefined : "page"}
						onClick={() => closeDrawer(false)}
					>
						<span>{hubLabel}</span>
						{activeSlug ? null : <span className="sidebar-overview-dot" aria-hidden="true" />}
					</a>

					<nav aria-label={locale === "ko" ? "문서 목록" : "Documentation guides"}>
						{groups.map((group) => (
							<div key={group.id} className="sidebar-group">
								<div className="sidebar-group-title">{group.title}</div>
								<ul className="sidebar-list">
									{group.links.map((link) => {
										const isActive = link.slug === activeSlug;
										return (
											<li key={link.slug}>
												<a
													href={link.href}
													className={isActive ? "sidebar-link active" : "sidebar-link"}
													aria-current={isActive ? "page" : undefined}
													onClick={() => closeDrawer(false)}
												>
													<span>{link.title}</span>
												</a>
											</li>
										);
									})}
								</ul>
							</div>
						))}
					</nav>
				</aside>

				<main id="main-content" className={isArticle ? "article-wrap doc-main" : "docs-main doc-main"}>
					{children}
					{isArticle && (previous || next) ? (
						<nav className="pager" aria-label={`${previousLabel} / ${nextLabel}`}>
							{previous ? (
								<a href={previous.href} className="pager-card prev">
									<span className="pager-dir">← {previousLabel}</span>
									<span className="pager-title">{previous.title}</span>
								</a>
							) : (
								<span />
							)}
							{next ? (
								<a href={next.href} className="pager-card next">
									<span className="pager-dir">{nextLabel} →</span>
									<span className="pager-title">{next.title}</span>
								</a>
							) : (
								<span />
							)}
						</nav>
					) : null}
				</main>

				{hasToc && headings ? <TableOfContents headings={headings} label={onThisPageLabel} /> : null}
			</div>

			<footer className="doc-footer" lang={locale}>
				<div className="container doc-footer-inner">
					<p className="footer-copy">{footerCopy}</p>
					<div className="doc-footer-links">
						<a href="/">{homeLabel}</a>
						<a href={docsHomeHref}>{docsLabel}</a>
						<a href={repositoryUrl} target="_blank" rel="noopener noreferrer">
							GitHub
						</a>
					</div>
				</div>
			</footer>
		</>
	);
}
