import type { Metadata } from "next";
import "@theorvane/design-tokens/tokens.css";
import "@theorvane/ui/showcase.css";
import "./globals.css";
import "./landing.css";

const siteUrl = new URL("https://openscene.app");
const title = "OpenScene — the local-first video editor that edits with you";
const description = "An open-source desktop video editor with an editing assistant, timeline, connected canvas, transcript-grounded shorts and local FFmpeg export. Connected models may receive authorized project context.";

export const metadata: Metadata = {
	metadataBase: siteUrl,
	title,
	description,
	applicationName: "OpenScene",
	keywords: ["OpenScene", "AI video editor", "AI agent", "local-first", "video editor", "timeline", "node canvas", "Electron", "open source"],
	authors: [{ name: "Theorvane", url: "https://theorvane.tech" }],
	creator: "Theorvane",
	publisher: "Theorvane",
	category: "technology",
	alternates: { canonical: "/" },
	robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
	openGraph: { type: "website", url: siteUrl, title, description, siteName: "OpenScene", locale: "en_US" },
	twitter: { card: "summary_large_image", title, description },
	icons: {
		icon: [{ url: "/icon.png", sizes: "460x460", type: "image/png" }],
		apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
		shortcut: ["/favicon.ico"],
	},
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="en">
			<head>
				<script src="https://rybbit.sanhouse.kr/api/script.js" data-site-id="c2c0972a916f" defer />
			</head>
			<body>{children}</body>
		</html>
	);
}
