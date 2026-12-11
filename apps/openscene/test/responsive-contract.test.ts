import { readFile } from "node:fs/promises";
import { describe, expect, it } from "vitest";

describe("OpenScene narrow layout", () => {
	it("stacks the header and CTA actions below the compact breakpoint", async () => {
		const css = await readFile("app/globals.css", "utf8");

		expect(css).toMatch(/@media\(max-width:760px\)\{header\{[^}]*flex-direction:column[^}]*align-items:flex-start/);
		expect(css).toMatch(/@media\(max-width:760px\)\{[\s\S]*?nav\{[^}]*flex-wrap:wrap[^}]*width:100%/);
		expect(css).toMatch(/@media\(max-width:760px\)\{[\s\S]*?\.actions\{[^}]*flex-direction:column/);
	});

	it("collapses the Juice documentation layout and sidebar drawer on narrow screens", async () => {
		const css = await readFile("app/docs/docs.css", "utf8");

		expect(css).toMatch(/@media\s*\(max-width:\s*1200px\)\s*\{[\s\S]*?\.toc\s*\{[^}]*display:\s*none/);
		expect(css).toMatch(/@media\s*\(max-width:\s*860px\)\s*\{[\s\S]*?\.mobile-menu-btn\s*\{[^}]*display:\s*inline-flex/);
		expect(css).toMatch(/@media\s*\(max-width:\s*860px\)\s*\{[\s\S]*?\.docs-shell[^{]*\{[^}]*grid-template-columns:\s*1fr/);
		expect(css).toMatch(/@media\s*\(max-width:\s*860px\)\s*\{[\s\S]*?\.sidebar\s*\{[^}]*position:\s*fixed[^}]*transform:\s*translateX\(-100%\)/);
		expect(css).toMatch(/@media\s*\(max-width:\s*860px\)\s*\{[\s\S]*?\.guide-grid[^{]*\{[^}]*grid-template-columns:\s*1fr/);
	});

	it("keeps wide documentation blocks scrolling inside their own container", async () => {
		const css = await readFile("app/docs/docs.css", "utf8");

		expect(css).toMatch(/\.doc-table\s*\{[^}]*overflow-x:\s*auto/);
		expect(css).toMatch(/\.doc-code\s*\{[^}]*overflow-x:\s*auto/);
		expect(css).toMatch(/\.doc-figure img\s*\{[^}]*width:\s*100%[^}]*height:\s*auto/);
	});
});
