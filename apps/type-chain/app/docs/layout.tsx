export default function DocumentationLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	return <>
		<aside className="release-callout" aria-label="Documentation archive version">
			<p>Archived public documentation for TypeChain 0.1.1, preserved from the official site on 7 December 2026. The audited current npm package is 0.2.3; these examples retain their original version boundary.</p>
			<a href="https://www.npmjs.com/package/@theorvane/type-chain/v/0.2.3">Read the current public package README →</a>
		</aside>
		{children}
	</>;
}
