import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { WorkflowSteps } from "../src/index";

describe("WorkflowSteps", () => {
	it("keeps evidence and a keyboard-accessible example next to the workflow claim", () => {
		render(<WorkflowSteps steps={[{ title: "Inspect", description: "Read the declared contract.", example: "const definition = inspect();", evidenceHref: "https://example.com/released-guide", evidenceLabel: "Released inspection guide" }]} />);
		const step = screen.getByRole("heading", { name: "Inspect" }).closest("article")!;
		expect(within(step).getByRole("link", { name: /released inspection guide/i }).getAttribute("href")).toBe("https://example.com/released-guide");
		expect(within(step).getByText("const definition = inspect();").closest("pre")?.getAttribute("tabindex")).toBe("0");
	});
});
