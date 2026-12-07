import type { Metadata } from "next";
import "@theorvane/design-tokens/tokens.css";
import "@theorvane/ui/showcase.css";
import "@theorvane/ui/landing.css";
import "./globals.css";

const siteUrl = new URL("https://planguard.theorvane.tech");
const title = "PlanGuard — Terraform plan review in GitHub Actions";
const description = "Terraform-plan review in GitHub Actions with optional bring-your-own AI explanation. Deterministic policy owns verdicts; your team owns apply.";

export const metadata: Metadata = {
	metadataBase: siteUrl,
	title,
	description,
	applicationName: "PlanGuard",
	keywords: ["PlanGuard", "Terraform", "Terraform plan", "infrastructure as code", "pull request review", "change review", "blast radius", "IaC", "DevOps", "Theorvane"],
	authors: [{ name: "Theorvane", url: "https://theorvane.tech" }],
	creator: "Theorvane",
	publisher: "Theorvane",
	category: "technology",
	alternates: { canonical: "/" },
	robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
	openGraph: { type: "website", url: siteUrl, title, description, siteName: "PlanGuard", locale: "en_US" },
	twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="en">
			<head>
				<script src="https://rybbit.sanhouse.kr/api/script.js" data-site-id="0b0d4eec0814" defer />
			</head>
			<body>{children}</body>
		</html>
	);
}
