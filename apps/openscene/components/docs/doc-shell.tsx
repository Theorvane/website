import { SkipLink } from "@theorvane/ui";

import { docGroups, docHref, findPage, neighbours, strings } from "../../lib/docs/manifest";
import { locales, type Locale } from "../../lib/docs/types";
import { DocsInteractiveShell, type LanguageOption, type PagerLink, type SidebarGroupItem, type TocHeading } from "./docs-interactive";

const repositoryUrl = "https://github.com/Theorvane/openscene";
const localeNames: Readonly<Record<Locale, string>> = { en: "English", ko: "한국어" };

export function DocShell({
	locale,
	slug,
	headings,
	children,
}: {
	readonly locale: Locale;
	readonly slug?: string | undefined;
	readonly headings?: readonly TocHeading[] | undefined;
	readonly children: React.ReactNode;
}) {
	const text = strings(locale);

	const languages: readonly LanguageOption[] = locales.map((candidate) => ({
		locale: candidate,
		label: localeNames[candidate],
		href: docHref(candidate, slug),
		active: candidate === locale,
	}));

	const groups: readonly SidebarGroupItem[] = docGroups.map((group) => ({
		id: group.id,
		title: text.groups[group.id],
		links: group.slugs.map((itemSlug) => ({
			slug: itemSlug,
			href: docHref(locale, itemSlug),
			title: findPage(locale, itemSlug)?.title ?? itemSlug,
		})),
	}));

	const adjacent = slug ? neighbours(slug) : {};
	const previousPage = adjacent.previous ? findPage(locale, adjacent.previous) : undefined;
	const nextPage = adjacent.next ? findPage(locale, adjacent.next) : undefined;

	const previous: PagerLink | undefined =
		adjacent.previous && previousPage ? { href: docHref(locale, adjacent.previous), title: previousPage.title } : undefined;
	const next: PagerLink | undefined =
		adjacent.next && nextPage ? { href: docHref(locale, adjacent.next), title: nextPage.title } : undefined;

	const hubLabel = locale === "ko" ? "문서 허브" : "Documentation hub";
	const homeLabel = locale === "ko" ? "홈" : "Home";
	const footerCopy =
		locale === "ko"
			? "© 2026 Theorvane. OpenScene은 MIT 라이선스 오픈소스 소프트웨어입니다. 로컬 우선 설계."
			: "© 2026 Theorvane. OpenScene is open source under the MIT License. Local by design.";

	return (
		<div className="juice-docs">
			<SkipLink />
			<DocsInteractiveShell
				locale={locale}
				activeSlug={slug}
				repositoryUrl={repositoryUrl}
				docsHomeHref={docHref(locale)}
				docsLabel={text.sidebarLabel}
				hubLabel={hubLabel}
				languageLabel={text.languageLabel}
				languages={languages}
				groups={groups}
				headings={headings}
				onThisPageLabel={text.onThisPage}
				previousLabel={text.previous}
				nextLabel={text.next}
				previous={previous}
				next={next}
				homeLabel={homeLabel}
				footerCopy={footerCopy}
			>
				{children}
			</DocsInteractiveShell>
		</div>
	);
}
