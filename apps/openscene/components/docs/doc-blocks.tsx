import { ExternalLink } from "@theorvane/ui";

import { parseInline, toAnchorId, toPlainText } from "../../lib/docs/inline";
import { type DocBlock, docImages, type Locale } from "../../lib/docs/types";
import { CopyCodeButton, type TocHeading } from "./docs-interactive";

export function extractHeadings(blocks: readonly DocBlock[]): readonly TocHeading[] {
	const seen = new Map<string, number>();
	const headings: TocHeading[] = [];
	for (const block of blocks) {
		if (block.kind !== "heading") continue;
		const baseId = toAnchorId(block.text);
		const count = seen.get(baseId) ?? 0;
		seen.set(baseId, count + 1);
		const id = count === 0 ? baseId : `${baseId}-${count + 1}`;
		headings.push({ id, text: toPlainText(block.text) });
	}
	return headings;
}

function Inline({ text }: { readonly text: string }) {
	return (
		<>
			{parseInline(text).map((token, index) => {
				const key = `${token.kind}-${index}`;
				if (token.kind === "code") return <code key={key}>{token.text}</code>;
				if (token.kind === "strong") return <strong key={key}>{token.text}</strong>;
				if (token.kind === "link") {
					return token.href.startsWith("/") || token.href.startsWith("#") ? (
						<a key={key} href={token.href}>
							{token.text}
						</a>
					) : (
						<ExternalLink key={key} href={token.href}>
							{token.text}
						</ExternalLink>
					);
				}
				return <span key={key}>{token.text}</span>;
			})}
		</>
	);
}

function CodeLine({ line }: { readonly line: string }) {
	const trimmed = line.trimStart();
	if (trimmed.startsWith("#")) {
		return <span className="tok-comment">{line}</span>;
	}
	const envMatch = /^([A-Z][A-Z0-9_]*)(=.*)$/.exec(line);
	if (envMatch && envMatch[1] && envMatch[2]) {
		return (
			<>
				<span className="tok-env">{envMatch[1]}</span>
				<span>{envMatch[2]}</span>
			</>
		);
	}
	return <>{line}</>;
}

function Block({ block, locale, headingId }: { readonly block: DocBlock; readonly locale: Locale; readonly headingId?: string | undefined }) {
	switch (block.kind) {
		case "heading":
			return (
				<h2 id={headingId ?? toAnchorId(block.text)}>
					<Inline text={block.text} />
				</h2>
			);
		case "paragraph":
			return (
				<p>
					<Inline text={block.text} />
				</p>
			);
		case "list": {
			const items = block.items.map((item, idx) => (
				<li key={item}>
					{block.ordered ? (
						<span className="prereq-num" aria-hidden="true">
							{String(idx + 1).padStart(2, "0")}
						</span>
					) : (
						<span className="prereq-bullet" aria-hidden="true" />
					)}
					<div className="prereq-content">
						<Inline text={item} />
					</div>
				</li>
			));
			return block.ordered ? <ol className="prereq-list">{items}</ol> : <ul className="prereq-list">{items}</ul>;
		}
		case "code": {
			const codeText = block.lines.join("\n");
			return (
				<div className="code-block">
					<div className="code-header">
						<span>{block.language}</span>
						<CopyCodeButton text={codeText} locale={locale} />
					</div>
					<pre className="doc-code" data-language={block.language}>
						<code>
							{block.lines.map((line, index) => (
								<span key={`${index}-${line}`}>
									<CodeLine line={line} />
									{index < block.lines.length - 1 ? "\n" : null}
								</span>
							))}
						</code>
					</pre>
				</div>
			);
		}
		case "table":
			return (
				<div className="table-wrap doc-table">
					<table>
						<thead>
							<tr>
								{block.head.map((cell) => (
									<th key={cell} scope="col">
										<Inline text={cell} />
									</th>
								))}
							</tr>
						</thead>
						<tbody>
							{block.rows.map((row) => (
								<tr key={row.join("|")}>
									{row.map((cell, index) => (
										<td key={`${index}-${cell}`}>
											<Inline text={cell} />
										</td>
									))}
								</tr>
							))}
						</tbody>
					</table>
				</div>
			);
		case "note":
			return (
				<div className="callout" data-tone={block.tone} role="note">
					{block.tone === "caution" ? (
						<svg className="callout-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
							<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
							<line x1="12" y1="9" x2="12" y2="13" />
							<line x1="12" y1="17" x2="12.01" y2="17" />
						</svg>
					) : (
						<svg className="callout-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
							<circle cx="12" cy="12" r="10" />
							<line x1="12" y1="16" x2="12" y2="12" />
							<line x1="12" y1="8" x2="12.01" y2="8" />
						</svg>
					)}
					<div className="callout-body">
						<p>
							<Inline text={block.text} />
						</p>
					</div>
				</div>
			);
		case "figure": {
			const image = docImages[block.image];
			return (
				<figure className="doc-figure">
					<div className="doc-figure-frame">
						<img src={image.src} alt={block.alt} width={image.width} height={image.height} loading="lazy" decoding="async" />
					</div>
					<figcaption>
						<Inline text={block.caption} />
					</figcaption>
				</figure>
			);
		}
	}
}

export function DocBlocks({ blocks, locale = "en" }: { readonly blocks: readonly DocBlock[]; readonly locale?: Locale | undefined }) {
	const headings = extractHeadings(blocks);
	let headingIndex = 0;

	return (
		<>
			{blocks.map((block, index) => {
				const headingId = block.kind === "heading" ? headings[headingIndex++]?.id : undefined;
				return <Block key={`${block.kind}-${index}`} block={block} locale={locale} headingId={headingId} />;
			})}
		</>
	);
}

export { Inline };
