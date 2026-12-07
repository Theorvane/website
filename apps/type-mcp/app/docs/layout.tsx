export default function DocumentationLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	return <>
		<aside className="release-callout" aria-label="Documentation version">
			<p>This portal is a pinned TypeMCP 0.2.2 snapshot. The current audited release is 0.4.0. / 이 포털은 TypeMCP 0.2.2 문서 스냅샷입니다.</p>
			<a href="https://github.com/Theorvane/TypeMCP/tree/v0.4.0/docs">Read the 0.4.0 documentation / 현재 버전 문서 →</a>
		</aside>
		{children}
	</>;
}
