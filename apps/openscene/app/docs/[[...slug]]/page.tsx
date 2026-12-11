import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { DocBlocks, extractHeadings } from "../../../components/docs/doc-blocks";
import { DocShell } from "../../../components/docs/doc-shell";
import { GuideArrow, GuideIcon } from "../../../components/docs/guide-icons";
import { docGroups, docHref, docRoutes, docSlugs, findPage, isLocale, strings } from "../../../lib/docs/manifest";
import { defaultLocale, type DocGroup, type Locale, locales } from "../../../lib/docs/types";
import { releaseTag } from "../../../lib/releases";
import "../docs.css";

const siteUrl = "https://openscene.app";

type RouteParams = { readonly slug?: string[] };

function historicalSummary(locale: Locale, summary: string): string {
	return `${locale === "ko" ? "이전 버전 문서이며 현재 릴리스의 기능 설명이 아닙니다." : "Historical guide; this does not describe the current release feature set."} ${summary}`;
}

/** Resolves a documentation URL into a locale and optional page slug, rejecting anything else. */
function resolveRoute(segments: readonly string[]): { readonly locale: Locale; readonly slug?: string | undefined } | null {
	const [first, second, ...rest] = segments;
	if (rest.length > 0) return null;
	if (first === undefined) return { locale: defaultLocale };
	if (isLocale(first) && first !== defaultLocale) return second === undefined ? { locale: first } : docSlugs.includes(second) ? { locale: first, slug: second } : null;
	if (second !== undefined) return null;
	return docSlugs.includes(first) ? { locale: defaultLocale, slug: first } : null;
}

function findGroupForSlug(slug: string): DocGroup | undefined {
	return docGroups.find((group) => group.slugs.includes(slug));
}

export function generateStaticParams(): RouteParams[] {
	return docRoutes().map(({ locale, slug }) => ({
		slug: [locale === defaultLocale ? null : locale, slug ?? null].filter((segment): segment is string => segment !== null),
	}));
}

export async function generateMetadata({ params }: { params: Promise<RouteParams> }): Promise<Metadata> {
	const route = resolveRoute((await params).slug ?? []);
	if (!route) return {};

	const { locale, slug } = route;
	const text = strings(locale);
	const page = slug ? findPage(locale, slug) : undefined;
	const title = `${locale === "ko" ? "이전 버전" : "Historical guide"} — ${page ? `${page.title} — ${text.indexTitle}` : text.indexTitle}`;
	const description = historicalSummary(locale, page?.summary ?? text.indexSummary);
	const path = docHref(locale, slug);

	return {
		title,
		description,
		alternates: {
			canonical: path,
			languages: { ...Object.fromEntries(locales.map((candidate) => [candidate, docHref(candidate, slug)])), "x-default": docHref(defaultLocale, slug) },
		},
		openGraph: { type: "article", url: `${siteUrl}${path}`, title, description, siteName: "OpenScene", locale: locale === "ko" ? "ko_KR" : "en_US" },
		twitter: { card: "summary_large_image", title, description },
	};
}

function schemaFor(locale: Locale, slug?: string | undefined) {
	const text = strings(locale);
	const page = slug ? findPage(locale, slug) : undefined;
	const url = `${siteUrl}${docHref(locale, slug)}`;
	const crumbs = [
		{ "@type": "ListItem", position: 1, name: "OpenScene", item: `${siteUrl}/` },
		{ "@type": "ListItem", position: 2, name: text.indexTitle, item: `${siteUrl}${docHref(locale)}` },
		...(page ? [{ "@type": "ListItem", position: 3, name: page.title, item: url }] : []),
	];

	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "TechArticle",
				"@id": `${url}#article`,
				headline: `${locale === "ko" ? "이전 버전" : "Historical guide"} — ${page?.title ?? text.indexTitle}`,
				description: historicalSummary(locale, page?.summary ?? text.indexSummary),
				url,
				inLanguage: locale,
				isPartOf: { "@id": `${siteUrl}/#website` },
				about: { "@id": `${siteUrl}/#application` },
				publisher: { "@id": "https://theorvane.tech/#organization" },
			},
			{ "@type": "BreadcrumbList", "@id": `${url}#breadcrumbs`, itemListElement: crumbs },
		],
	};
}

function DocIndex({ locale }: { readonly locale: Locale }) {
	const text = strings(locale);
	const badgeText =
		locale === "ko"
			? `${docGroups.length}개 섹션 · ${docSlugs.length}개 문서`
			: `${docGroups.length} sections · ${docSlugs.length} guides`;

	return (
		<>
			<header className="docs-header">
				<div className="badge">{badgeText}</div>
				<h1 className="docs-title">{text.indexTitle}</h1>
				<p className="docs-intro">{text.indexSummary}</p>
				<p className="docs-lede">{text.indexLede}</p>
			</header>

			{docGroups.map((group, groupIndex) => {
				const sectionNum = String(groupIndex + 1).padStart(2, "0");
				const headingId = `heading-${group.id}`;
				const countLabel = locale === "ko" ? `${group.slugs.length}개 문서` : `${group.slugs.length} guides`;
				const gridClass = group.slugs.length === 2 ? "guide-grid cols-2" : "guide-grid";

				return (
					<section key={group.id} className="doc-section" id={`section-${group.id}`} aria-labelledby={headingId}>
						<div className="doc-section-header">
							<div className="doc-section-title-wrap">
								<span className="doc-section-num">{sectionNum}</span>
								<h2 className="doc-section-title" id={headingId}>
									{text.groups[group.id]}
								</h2>
							</div>
							<span className="doc-section-count">{countLabel}</span>
						</div>

						<div className={gridClass}>
							{group.slugs.map((slug) => {
								const page = findPage(locale, slug);
								if (!page) return null;
								return (
									<article key={slug} className="guide-card">
										<div>
											<div className="guide-card-top">
												<GuideIcon slug={slug} />
												<GuideArrow />
											</div>
											<h3 className="guide-title">
												<a href={docHref(locale, slug)} className="guide-card-link">
													{page.title}
												</a>
											</h3>
											<p className="guide-desc">{page.summary}</p>
										</div>
									</article>
								);
							})}
						</div>
					</section>
				);
			})}
		</>
	);
}

export default async function DocsPage({ params }: { params: Promise<RouteParams> }) {
	const route = resolveRoute((await params).slug ?? []);
	if (!route) notFound();

	const { locale, slug } = route;
	const page = slug ? findPage(locale, slug) : undefined;
	if (slug && !page) notFound();

	const text = strings(locale);
	const group = slug ? findGroupForSlug(slug) : undefined;
	const headings = page ? extractHeadings(page.blocks) : undefined;

	return (
		<DocShell locale={locale} slug={slug} headings={headings}>
			<aside className="notice-banner" aria-label={locale === "ko" ? "이전 버전 문서 안내" : "Historical documentation notice"}>
				<div className="notice-top">
					<span className="notice-pill">
						<span className="notice-dot" aria-hidden="true" />
						{locale === "ko" ? "이전 버전 안내 · OpenScene 0.11.0" : "Historical guide · OpenScene 0.11.0"}
					</span>
				</div>
				<p className="notice-text">
					{locale === "ko"
						? "이 페이지는 이전 버전의 사용 안내입니다. 현재 OpenScene 0.11.0은 타임라인·캔버스 편집과 자막·쇼츠·FFmpeg 내보내기를 지원합니다. 영상 생성, 음성 합성 및 모바일 앱은 현재 범위에 포함되지 않습니다. macOS 빌드는 서명되었지만 Apple 공증은 받지 않았습니다. 아래의 이전 기능 설명과 화면은 현재 버전을 나타내지 않습니다."
						: "This is a historical usage guide. Current OpenScene 0.11.0 focuses on timeline and canvas editing, captions, shorts and FFmpeg export. Source-video generation, voice synthesis and mobile apps are outside the active scope. macOS builds are signed but not notarized. The older feature descriptions and screenshots below do not describe the current release."}
				</p>
				<a href="https://github.com/Theorvane/OpenScene/tree/v0.11.0/docs" className="notice-link" target="_blank" rel="noopener noreferrer">
					{locale === "ko" ? "현재 버전 문서 보기 →" : "Read current versioned documentation →"}
				</a>
			</aside>

			<script data-testid="openscene-docs-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFor(locale, slug)) }} />

			{page ? (
				<article className="doc-article">
					<header className="article-header">
						<div className="breadcrumb">
							<span>{group ? text.groups[group.id] : text.sidebarLabel}</span>
							<span aria-hidden="true">/</span>
							<span>{page.title}</span>
						</div>
						<h1 className="article-title">{page.title}</h1>
						<p className="article-lead">{page.summary}</p>
						<div className="article-meta">
							<span className="meta-pill">{releaseTag}</span>
							<span className="meta-pill">{locale === "ko" ? "MIT 라이선스" : "MIT License"}</span>
							<span className="meta-pill">{locale === "ko" ? "로컬 우선 · FFmpeg" : "Local-first · FFmpeg"}</span>
						</div>
					</header>

					<DocBlocks blocks={page.blocks} locale={locale} />
				</article>
			) : (
				<DocIndex locale={locale} />
			)}
		</DocShell>
	);
}
