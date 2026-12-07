import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HomePage from "../app/page";

describe("Public portfolio", () => {
	it("separates source development from released products and exposes supporting repositories", () => {
		render(<HomePage />);
		for (const name of ["OpenGranter", "TrueNavo"]) {
			const article = screen.getByRole("heading", { name }).closest("article")!;
			expect(within(article).getByText(/in development/i)).toBeTruthy();
			expect(within(article).getByRole("link").getAttribute("href")).toBe(`https://github.com/Theorvane/${name}`);
		}
		expect(screen.getByRole("link", { name: /api-to-typemcp/i })).toBeTruthy();
		expect(screen.getByRole("link", { name: /runnable examples/i })).toBeTruthy();
		expect(screen.getByText(/v0.4.0/)).toBeTruthy();
		expect(screen.getByText(/v0.11.0/)).toBeTruthy();
		expect(screen.queryByText(/no cloud uploads, accounts, or analytics/i)).toBeNull();
	});
});
