import { describe, expect, it } from "vitest";
import sitemap from "./sitemap";

describe("TypeChain sitemap", () => {
  it("includes the canonical landing page, docs index, and every static document", () => {
    const routes = sitemap().map((entry) => entry.url);
    expect(routes).toContain("https://typechain.theorvane.dev");
    expect(routes).toContain("https://typechain.theorvane.dev/docs");
    expect(routes).toContain("https://typechain.theorvane.dev/docs/core-concepts");
    expect(routes).toContain("https://typechain.theorvane.dev/docs/build/petstore-typechain-foundation");
    expect(routes).toContain("https://typechain.theorvane.dev/docs/build/petstore-policy-and-composition");
    expect(routes).toContain("https://typechain.theorvane.dev/docs/petstore-walkthrough");
    expect(routes).toContain("https://typechain.theorvane.dev/docs/guides/typemcp-bridge");
  });
});
