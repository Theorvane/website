import { createHash } from "node:crypto";
import { resolve } from "node:path";
import { documentEditions, isSafeSourcePath, sourceCommit } from "./manifest";
import { readTrustedText } from "./repository";

/** Read only the reviewed public-site archive, never a live repository fallback. */
export async function readSnapshotDocument(sourcePath: string, root = resolve(process.cwd(), "docs-snapshot")): Promise<string> {
	if (!isSafeSourcePath(sourcePath)) throw new Error("Unsafe documentation snapshot path");
	const metadata = JSON.parse(await readTrustedText(root, "provenance.json")) as Record<string, unknown>;
	const editions = documentEditions();
	if (metadata.originalSourceCommit !== sourceCommit || metadata.license !== "MIT" || !Array.isArray(metadata.documents) || metadata.documents.length !== editions.length) {
		throw new Error("Documentation snapshot provenance does not match the manifest");
	}
	const seen = new Set<string>();
	let expectedHash: string | undefined;
	for (const value of metadata.documents as unknown[]) {
		if (!value || typeof value !== "object") throw new Error("Invalid documentation snapshot entry");
		const entry = value as Record<string, unknown>;
		const edition = editions.find((candidate) => candidate.sourcePath === entry.sourcePath);
		if (!edition || seen.has(edition.sourcePath) || entry.route !== edition.document.route || entry.url !== `https://typechain.theorvane.tech${edition.document.route}` || typeof entry.sha256 !== "string" || !/^[a-f0-9]{64}$/.test(entry.sha256)) {
			throw new Error("Invalid documentation snapshot provenance");
		}
		seen.add(edition.sourcePath);
		if (entry.sourcePath === sourcePath) expectedHash = entry.sha256;
	}
	if (!expectedHash) throw new Error("Unknown documentation snapshot path");
	const content = await readTrustedText(root, sourcePath);
	if (createHash("sha256").update(content).digest("hex") !== expectedHash) throw new Error("Documentation snapshot checksum mismatch");
	return content;
}
