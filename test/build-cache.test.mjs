import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import test from "node:test";

test("a cached Next build restores the generated documents its deployment trace needs", async () => {
	const root = await mkdtemp(join(tmpdir(), "theorvane-build-cache-"));
	try {
		await mkdir(join(root, "apps/docs"), { recursive: true });
		await writeFile(join(root, "turbo.json"), await readFile("turbo.json"));
		await writeFile(join(root, ".gitignore"), ".next/\n.generated-docs/\n.turbo/\n");
		await writeFile(join(root, "package.json"), JSON.stringify({ name: "cache-fixture", private: true, packageManager: "npm@10.9.7", workspaces: ["apps/*"] }));
		await writeFile(join(root, "package-lock.json"), JSON.stringify({ name: "cache-fixture", lockfileVersion: 3, packages: { "": { name: "cache-fixture", workspaces: ["apps/*"] }, "apps/docs": { name: "@fixture/docs", version: "1.0.0" } } }));
		await writeFile(join(root, "apps/docs/package.json"), JSON.stringify({ name: "@fixture/docs", version: "1.0.0", scripts: { build: "node build.mjs" } }));
		await writeFile(join(root, "apps/docs/build.mjs"), `import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync(".next/server", { recursive: true });
mkdirSync(".generated-docs/docs/api", { recursive: true });
writeFileSync(".generated-docs/docs/api/decorator-api.md", "# Public decorator API\\n");
writeFileSync(".next/server/page.js.nft.json", JSON.stringify({ files: ["../../.generated-docs/docs/api/decorator-api.md"] }));`);
		const build = () => execFileSync(process.execPath, [resolve("node_modules/turbo/bin/turbo"), "run", "build", "--filter=@fixture/docs", "--cache=local:rw"], { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
		build();
		await rm(join(root, "apps/docs/.next"), { recursive: true });
		await rm(join(root, "apps/docs/.generated-docs"), { recursive: true });
		assert.match(build(), /1 cached/);
		const trace = JSON.parse(await readFile(join(root, "apps/docs/.next/server/page.js.nft.json"), "utf8"));
		for (const path of trace.files) {
			assert.equal(await readFile(resolve(root, "apps/docs/.next/server", path), "utf8"), "# Public decorator API\n");
		}
	} finally {
		await rm(root, { recursive: true, force: true });
	}
});
