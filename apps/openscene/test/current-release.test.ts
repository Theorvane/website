import { describe, expect, it } from "vitest";
import { releaseVersion, releaseAssets } from "../lib/releases";

describe("Audited OpenScene release", () => {
	it("offers the actual v0.11.0 Windows release filename", () => {
		expect(releaseVersion).toBe("0.11.0");
		expect(releaseAssets.find((asset) => asset.platform === "windows")?.file).toBe("OpenScene-Setup-0.11.0.exe");
	});
});
