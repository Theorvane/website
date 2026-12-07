import type { Metadata } from "next";
import "@theorvane/design-tokens/tokens.css";
import "@theorvane/ui/showcase.css";
import "@theorvane/ui/landing.css";
import "./globals.css";

const siteUrl = new URL("https://proxmox.theorvane.tech");
const title = "Proxmox MCP — a safety-gated MCP server for Proxmox VE";
const description = "A safety-gated local stdio MCP server for Proxmox VE. Install the verified release archive, keep TLS enabled, and authorize through Proxmox RBAC.";

export const metadata: Metadata = {
	metadataBase: siteUrl,
	title,
	description,
	applicationName: "Proxmox MCP",
	keywords: ["Proxmox MCP", "Proxmox VE", "MCP", "Model Context Protocol", "MCP server", "TypeMCP", "AI agent", "virtualization", "safety-gated", "developer tool"],
	authors: [{ name: "Theorvane", url: "https://theorvane.tech" }],
	creator: "Theorvane",
	publisher: "Theorvane",
	category: "technology",
	alternates: { canonical: "/" },
	robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
	openGraph: { type: "website", url: siteUrl, title, description, siteName: "Proxmox MCP", locale: "en_US" },
	twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="en">
			<head>
				<script src="https://rybbit.sanhouse.kr/api/script.js" data-site-id="fa6c186963f9" defer />
			</head>
			<body>{children}</body>
		</html>
	);
}
