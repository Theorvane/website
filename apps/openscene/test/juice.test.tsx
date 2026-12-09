import { createElement } from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HomePage from "../app/page";

describe("Juice landing navigation", () => {
	it("provides real docs and locale links and resolves every local anchor", () => {
		const { container } = render(createElement(HomePage));
		expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("OpenScene edits with you.");
		const primary = screen.getByRole("navigation", { name: "Primary" });
		expect(within(primary).getByRole("link", { name: "Docs" }).getAttribute("href")).toBe("/docs");
		expect(screen.getByRole("link", { name: "한국어 문서" }).getAttribute("href")).toBe("/docs/ko");
		for (const anchor of container.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')) {
			expect(anchor.hash.length).toBeGreaterThan(1);
			expect(container.querySelector(anchor.hash), anchor.hash).toBeTruthy();
		}
		expect(container.querySelector('a[href="https://github.com/openscene"]')).toBeNull();
	});

	it("keeps the workflow and FAQ usable without page scripts", () => {
		render(createElement(HomePage));
		const workflow = screen.getByText("Describe the edit").closest("details");
		expect(workflow?.hasAttribute("open")).toBe(true);
		const question = screen.getByText("Does OpenScene work offline?").closest("summary");
		expect(question).toBeTruthy();
		expect(question?.parentElement?.hasAttribute("open")).toBe(false);
		fireEvent.click(question!);
		expect(question?.parentElement?.hasAttribute("open")).toBe(true);
	});
});
