import { describe, expect, it, vi } from "vitest";
import { cp, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { readSnapshotDocument } from "./snapshot";
import { getAllDocuments } from "./repository";
import { MarkdownArticle } from "../../components/docs/docs-components";
import { fetchPinnedDocument } from "./sync";

describe("public documentation snapshot", () => {
	it("serves the previously public guide without network access", async () => {
		vi.stubGlobal("fetch", () => { throw new Error("Network is unavailable"); });
		try {
			const document = await fetchPinnedDocument("docs/guides/getting-started.md");
			expect(document).toContain("# Getting started");
			expect(document).toContain("@theorvane/type-chain@0.1.1");
		} finally {
			vi.unstubAllGlobals();
		}
	});
	it("preserves the rendered text of every previously public article", async () => {
		const provenance = JSON.parse(await readFile(resolve("docs-snapshot/provenance.json"), "utf8")) as {
			documents: { route: string; renderedTextSha256: string; headingAnchors: string[]; links: string[] }[];
		};
		for (const article of await getAllDocuments()) {
			const container = document.createElement("div");
			container.innerHTML = renderToStaticMarkup(createElement(MarkdownArticle, { document: article }));
			container.querySelectorAll(".breadcrumb, .source-link, .curriculum-context, .release-callout, .docs-language, .sr-only").forEach((node) => node.remove());
			const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
			const chunks: string[] = [];
			while (walker.nextNode()) {
				const text = walker.currentNode.textContent?.trim();
				if (text) chunks.push(text);
			}
			const digest = createHash("sha256").update(chunks.join(" ")).digest("hex");
			const source = provenance.documents.find((entry) => entry.route === article.document.route)!;
			expect(digest, article.document.route).toBe(source.renderedTextSha256);
			expect([...container.querySelectorAll("h2[id], h3[id]")].map((node) => node.id)).toEqual(source.headingAnchors);
			expect([...container.querySelectorAll("a[href]")].map((node) => node.getAttribute("href"))).toEqual(source.links);
		}
	});
	it("rejects tampering and paths outside the reviewed archive", async () => {
		const root = await mkdtemp(join(tmpdir(), "typechain-snapshot-"));
		try {
			await cp(resolve("docs-snapshot"), root, { recursive: true });
			await writeFile(join(root, "docs/guides/getting-started.md"), "# Altered content\n");
			await expect(readSnapshotDocument("docs/guides/getting-started.md", root)).rejects.toThrow(/checksum mismatch/);
			await expect(readSnapshotDocument("../README.md", root)).rejects.toThrow(/unsafe/i);
		} finally {
			await rm(root, { recursive: true, force: true });
		}
	});
});
