import type { AnchorHTMLAttributes, ReactNode } from "react";

import { ScrollWorld } from "./scroll-world";
export { ScrollWorld };
export type { ScrollWorldManifest, ScrollWorldScene, ScrollWorldVariant, ScrollWorldAspectRatio } from "./scroll-world";
export { MOBILE_SCROLL_WORLD_BREAKPOINT, assertScrollWorldManifest, chooseScrollWorldVariant, clampScrollWorldProgress, scrollWorldTimeAtProgress } from "./scroll-world";
export { createScrollWorldController } from "./scroll-world-controller";
export type { ScrollWorldController, ScrollWorldScheduler, ScrollWorldVideo } from "./scroll-world-controller";

export function SkipLink({ children = "Skip to content" }: { readonly children?: ReactNode }) {
	return <a className="skip-link" href="#main-content">{children}</a>;
}

export function ExternalLink({ children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
	return <a {...props} rel="noreferrer" target="_blank">{children}</a>;
}

export function SectionHeading({ eyebrow, title, children }: { readonly eyebrow: string; readonly title: string; readonly children?: ReactNode }) {
	return <header><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{children}</header>;
}

export interface ProductScreenshotProps {
	readonly src: string;
	readonly srcSet?: string;
	readonly sizes?: string;
	readonly width: number;
	readonly height: number;
	readonly alt: string;
	readonly caption: string;
	readonly sourceHref: string;
	readonly loading?: "lazy" | "eager";
}

export function ProductScreenshot({ src, srcSet, sizes = "(max-width: 760px) 100vw, 1120px", width, height, alt, caption, sourceHref, loading = "lazy" }: ProductScreenshotProps) {
	return <figure className="product-screenshot">
		<img src={src} srcSet={srcSet} sizes={sizes} width={width} height={height} alt={alt} loading={loading} decoding="async" />
		<figcaption>{caption} <ExternalLink href={sourceHref}>Source screenshot ↗</ExternalLink></figcaption>
	</figure>;
}

export interface WorkflowStep {
	readonly title: string;
	readonly description: string;
	readonly example?: string;
	readonly evidenceHref: string;
	readonly evidenceLabel: string;
}

export function WorkflowSteps({ steps, columns = 2 }: { readonly steps: readonly WorkflowStep[]; readonly columns?: 2 | 3 }) {
	return <ol className={`workflow-steps workflow-steps--${columns}`}>
		{steps.map((step, index) => <li key={step.title}><article>
			<p className="workflow-steps__number">{String(index + 1).padStart(2, "0")}</p>
			<h3>{step.title}</h3><p>{step.description}</p>
			{step.example && <pre tabIndex={0} aria-label={`Example for ${step.title}`}><code>{step.example}</code></pre>}
			<ExternalLink className="workflow-evidence" href={step.evidenceHref}>{step.evidenceLabel} ↗</ExternalLink>
		</article></li>)}
	</ol>;
}
