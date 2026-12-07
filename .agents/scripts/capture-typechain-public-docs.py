"""Deliberate public-only archive capture; requires beautifulsoup4, never used by builds.

Run from the repository root after exporting documentEditions() to a JSON file.
The approved output directory must not already exist. Only the canonical public
site is fetched, without credentials, redirects, subresources, or scripts.
"""
import hashlib
from datetime import date
import json
from pathlib import Path
import re
import sys
import urllib.request
from bs4 import BeautifulSoup, Comment, NavigableString


def inline(node):
    if isinstance(node, Comment):
        return ""
    if isinstance(node, NavigableString):
        return re.sub(r"\s+", " ", str(node))
    content = "".join(inline(child) for child in node.children)
    if node.name == "code":
        fence = "`" * max(1, max((len(s) + 1 for s in re.findall(r"`+", node.get_text())), default=1))
        return fence + node.get_text() + fence
    if node.name in ("strong", "b"):
        return "**" + content + "**"
    if node.name in ("em", "i"):
        return "*" + content + "*"
    if node.name == "a":
        return "[" + content + "](" + node.get("href", "#") + ")"
    if node.name == "br":
        return "  \n"
    if node.name == "img":
        return "![" + node.get("alt", "") + "](" + node.get("src", "") + ")"
    return content


def blocks(node):
    if isinstance(node, (NavigableString, Comment)):
        return ""
    if node.name in ("h1", "h2", "h3", "h4", "h5", "h6"):
        return "#" * int(node.name[1]) + " " + inline(node).strip() + "\n\n"
    if node.name == "p":
        return inline(node).strip() + "\n\n"
    if node.name == "pre":
        code = node.find("code")
        text = (code or node).get_text()
        language = next((c.removeprefix("language-") for c in (code.get("class", []) if code else []) if c.startswith("language-")), "")
        fence = "`" * max(3, max((len(s) + 1 for s in re.findall(r"`+", text)), default=3))
        return fence + language + "\n" + text.rstrip("\n") + "\n" + fence + "\n\n"
    if node.name in ("ul", "ol"):
        result = []
        for index, item in enumerate(node.find_all("li", recursive=False), 1):
            nested = item.find_all(["ul", "ol"], recursive=False)
            for child in nested:
                child.extract()
            content = inline(item).strip()
            result.append((str(index) + ". " if node.name == "ol" else "- ") + content + "\n")
            for child in nested:
                result.append("".join("  " + line + "\n" for line in blocks(child).rstrip().splitlines()))
        return "".join(result) + "\n"
    if node.name == "table":
        rows = [[inline(cell).strip().replace("|", "\\|") for cell in row.find_all(["th", "td"], recursive=False)] for row in node.find_all("tr")]
        if not rows:
            return ""
        lines = ["| " + " | ".join(rows[0]) + " |", "| " + " | ".join("---" for _ in rows[0]) + " |"]
        lines += ["| " + " | ".join(row) + " |" for row in rows[1:]]
        return "\n".join(lines) + "\n\n"
    if node.name == "blockquote":
        content = "".join(blocks(child) for child in node.children)
        return "\n".join("> " + line for line in content.strip().splitlines()) + "\n\n"
    if node.name == "hr":
        return "---\n\n"
    return "".join(blocks(child) for child in node.children)


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        raise RuntimeError("Unexpected redirect: " + newurl)


def main():
    editions_file, output_dir = map(Path, sys.argv[1:])
    output_dir.mkdir()  # A new directory is required; no overwrite mode.
    opener = urllib.request.build_opener(NoRedirect)
    evidence = []
    for edition in json.loads(editions_file.read_text()):
        route, source_path = edition["route"], edition["sourcePath"]
        if not re.fullmatch(r"/docs/[a-z0-9/-]+", route) or ".." in route:
            raise ValueError("Unsafe route")
        if not re.fullmatch(r"docs/[a-z0-9/-]+\.md", source_path) or ".." in source_path:
            raise ValueError("Unsafe path")
        url = "https://typechain.theorvane.tech" + route
        with opener.open(url, timeout=30) as response:
            if response.status != 200 or response.url != url:
                raise ValueError("Unexpected source")
            html = response.read()
        soup = BeautifulSoup(html, "html.parser")
        article = soup.select_one("article#docs-content")
        if article is None or len(article.find_all("h1")) != 1:
            raise ValueError("Unexpected public article")
        for decoration in article.select(".breadcrumb, .source-link, .curriculum-context, .release-callout, .docs-language, .sr-only"):
            decoration.decompose()
        if article.select("script, iframe, form, img"):
            raise ValueError("Unexpected active or external article content")
        # Rendered text/code must survive the Markdown conversion in the same order.
        text = article.get_text(" ", strip=True)
        markdown = blocks(article).rstrip() + "\n"
        target = output_dir / source_path
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(markdown)
        evidence.append({"route": route, "sourcePath": source_path, "url": url, "htmlSha256": hashlib.sha256(html).hexdigest(), "renderedTextSha256": hashlib.sha256(text.encode()).hexdigest(), "sha256": hashlib.sha256(markdown.encode()).hexdigest(), "headingAnchors": [heading["id"] for heading in article.select("h2[id], h3[id]")], "links": [link["href"] for link in article.select("a[href]")]})
        print(route)
    (output_dir / "provenance.json").write_text(json.dumps({"capturedOn": date.today().isoformat(), "originalSourceCommit": "90152f97834dacfe7211786bc98227185950e2e0", "license": "MIT", "documents": evidence}, indent=2) + "\n")


if __name__ == "__main__":
    main()
