import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProductScreenshot } from "../src/index";

describe("ProductScreenshot", () => {
	it("reserves image space, offers responsive sources and attributes the real screenshot", () => {
		render(<ProductScreenshot src="/screen.webp" srcSet="/screen-small.webp 800w, /screen.webp 1600w" width={1600} height={1000} alt="An editing timeline with imported clips" caption="Actual application screenshot." sourceHref="https://github.com/Theorvane/OpenScene" />);
		const image = screen.getByRole("img", { name: /editing timeline/i });
		expect(image.getAttribute("width")).toBe("1600");
		expect(image.getAttribute("height")).toBe("1000");
		expect(image.getAttribute("srcset")).toContain("800w");
		expect(image.getAttribute("loading")).toBe("lazy");
		expect(screen.getByRole("link", { name: /source screenshot/i }).getAttribute("href")).toBe("https://github.com/Theorvane/OpenScene");
	});
});
