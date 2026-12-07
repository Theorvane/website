import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

for (const outcome of ["valid", "mismatch", "missing checksum"]) {
	test(`published Proxmox shell block handles ${outcome} before extraction`, async () => {
		const source = await readFile("apps/proxmox/app/page.tsx", "utf8");
		const snippet = source.match(/<code>\{`(# Download[\s\S]*?)`\}/)?.[1];
		assert.ok(snippet, "installation block must remain testable as the displayed POSIX shell text");
		const root = await mkdtemp(join(tmpdir(), "proxmox-install-"));
		try {
			for (const name of ["fixture", "payload", "work", "bin"]) await mkdir(join(root, name));
			await writeFile(join(root, "payload/extracted-marker.txt"), "benign test archive\n");
			const archive = "proxmox-mcp-0.1.1.tar.gz";
			assert.equal(spawnSync("tar", ["-czf", join(root, "fixture", archive), "-C", join(root, "payload"), "extracted-marker.txt"]).status, 0);
			const hash = outcome === "mismatch" ? "0".repeat(64) : createHash("sha256").update(await readFile(join(root, "fixture", archive))).digest("hex");
			if (outcome !== "missing checksum") await writeFile(join(root, "fixture", `${archive}.sha256`), `${hash}  ${archive}\n`);
			// Replace only the download transport. Verification and extraction are real local tools.
			await writeFile(join(root, "bin/curl"), '#!/bin/sh\nfor arg do url=$arg; done\nname=${url##*/}\ncp "$PROXMOX_TEST_FIXTURE/$name" "$name"\n', { mode: 0o755 });
			const result = spawnSync("sh", ["-c", snippet], { cwd: join(root, "work"), env: { ...process.env, PATH: `${join(root, "bin")}:${process.env.PATH}`, PROXMOX_TEST_FIXTURE: join(root, "fixture") }, encoding: "utf8" });
			if (outcome === "valid") {
				assert.equal(result.status, 0, result.stderr);
				assert.equal(await readFile(join(root, "work/extracted-marker.txt"), "utf8"), "benign test archive\n");
			} else {
				assert.notEqual(result.status, 0, "failed verification/download must propagate a failing shell status");
				await assert.rejects(readFile(join(root, "work/extracted-marker.txt")), { code: "ENOENT" });
			}
		} finally {
			await rm(root, { recursive: true, force: true });
		}
	});
}
