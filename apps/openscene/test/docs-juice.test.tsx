import { createElement } from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import DocsPage from "../app/docs/[[...slug]]/page";
import NotFound from "../app/not-found";
import { docGroups, docRoutes, docSlugs } from "../lib/docs/manifest";

async function renderDocs(slug: string[]) {
	return render(await DocsPage({ params: Promise.resolve({ slug }) }));
}

describe("OpenScene Juice documentation port", () => {
	it("renders the Juice docs hub with numbered sections, 14 guide cards, and mobile drawer controls", async () => {
		const { container } = await renderDocs([]);

		expect(container.querySelector(".juice-docs")).toBeTruthy();
		expect(container.querySelector(".topbar")).toBeTruthy();
		expect(container.querySelector('a[href="https://github.com/openscene"]')).toBeNull();
		expect(container.querySelector('a[href="https://github.com/Theorvane/openscene"]')).toBeTruthy();

		const main = within(screen.getByRole("main"));
		expect(main.getByText(`${docGroups.length} sections · ${docSlugs.length} guides`)).toBeTruthy();
		expect(container.querySelectorAll(".doc-section-num")).toHaveLength(docGroups.length);
		expect(container.querySelectorAll(".guide-card")).toHaveLength(docSlugs.length);

		const menuBtn = screen.getByRole("button", { name: /open documentation navigation/i });
		expect(menuBtn.getAttribute("aria-expanded")).toBe("false");
		fireEvent.click(menuBtn);
		expect(menuBtn.getAttribute("aria-expanded")).toBe("true");
		expect(container.querySelector("#docsSidebar")?.classList.contains("open")).toBe(true);
		fireEvent.keyDown(document, { key: "Escape" });
		expect(menuBtn.getAttribute("aria-expanded")).toBe("false");
		expect(container.querySelector("#docsSidebar")?.classList.contains("open")).toBe(false);
	});

	it("renders the Juice article shell with breadcrumb, metadata pills, code copy buttons, and right-hand TOC", async () => {
		const { container } = await renderDocs(["install"]);

		expect(container.querySelector(".juice-docs")).toBeTruthy();
		expect(container.querySelector(".breadcrumb")?.textContent).toContain("Start");
		expect(container.querySelector(".breadcrumb")?.textContent).toContain("Install and run");
		expect(container.querySelectorAll(".meta-pill").length).toBeGreaterThanOrEqual(3);

		const toc = screen.getByRole("complementary", { name: "On this page" });
		const tocLinks = toc.querySelectorAll<HTMLAnchorElement>('a[href^="#"]');
		expect(tocLinks.length).toBeGreaterThanOrEqual(4);
		for (const link of tocLinks) {
			const id = decodeURIComponent(link.getAttribute("href")!.slice(1));
			expect(document.getElementById(id), `TOC target #${id}`).toBeTruthy();
		}

		const copyButtons = screen.getAllByRole("button", { name: /copy/i });
		expect(copyButtons.length).toBeGreaterThanOrEqual(1);
	});

	it("renders all 30 bilingual documentation routes cleanly with valid same-page anchors and real repository URLs", async () => {
		for (const route of docRoutes()) {
			const segments = [route.locale === "en" ? null : route.locale, route.slug ?? null].filter((s): s is string => s !== null);
			const { container, unmount } = await renderDocs(segments);

			expect(container.querySelector(".juice-docs"), `${route.locale}/${route.slug ?? "index"}`).toBeTruthy();
			expect(container.querySelector('a[href="https://github.com/openscene"]')).toBeNull();

			for (const anchor of container.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')) {
				const raw = anchor.getAttribute("href") ?? "";
				expect(raw.length, `${route.locale}/${route.slug ?? "index"} empty hash`).toBeGreaterThan(1);
				const id = decodeURIComponent(raw.slice(1));
				expect(document.getElementById(id), `${route.locale}/${route.slug ?? "index"} missing #${id}`).toBeTruthy();
			}

			unmount();
		}
	});

	it("renders a Juice-styled not-found page linking back to home and bilingual docs", () => {
		const { container } = render(createElement(NotFound));

		expect(container.querySelector(".juice-docs")).toBeTruthy();
		const main = within(screen.getByRole("main"));
		expect(main.getByRole("heading", { level: 1 })).toBeTruthy();
		expect(main.getByRole("link", { name: /back to openscene/i }).getAttribute("href")).toBe("/");
		expect(main.getByRole("link", { name: /open documentation/i }).getAttribute("href")).toBe("/docs");
		expect(main.getByRole("link", { name: /한국어 문서/i }).getAttribute("href")).toBe("/docs/ko");
	});
});
