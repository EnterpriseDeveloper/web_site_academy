#!/usr/bin/env python3
"""Download the live Webflow site and write local pages plus assets."""

from __future__ import annotations

import hashlib
import json
import os
import posixpath
import re
from concurrent.futures import ThreadPoolExecutor, as_completed
from html import unescape
from pathlib import Path
from urllib.parse import quote, unquote, urlparse
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
SRC = Path("/tmp/bak-scrape")
PUBLIC = ROOT / "public" / "assets"
CONTENT = ROOT / "content"

PAGE_FILES = [
    "index",
    "ueber-uns",
    "deutschkurse",
    "massnahmen",
    "weiterbildung",
    "standorte",
    "partner",
    "kontakt",
    "impressum",
    "datenschutz",
    "kiel-zentrum",
    "kiel-wellsee",
    "hamburg-steindamm",
]

URL_RE = re.compile(
    r"https://(?:cdn\.prod\.website-files\.com|d3e54v103j8qbb\.cloudfront\.net)/[^\s\"'<>)]+"
)
TOKEN_RE = re.compile(
    r"<script\b[^>]*>[\s\S]*?</script>|<style\b[^>]*>[\s\S]*?</style>",
    re.I,
)


def clean_url(raw: str) -> str:
    url = raw.rstrip(".,;\\")
    while url.endswith("%5C"):
        url = url[:-3]
    return url


def collect_urls(texts: list[str]) -> list[str]:
    found: set[str] = set()
    for text in texts:
        for match in URL_RE.findall(text):
            url = clean_url(match)
            if url.rstrip("/") in {
                "https://cdn.prod.website-files.com",
                "https://d3e54v103j8qbb.cloudfront.net",
            }:
                continue
            found.add(url)
    return sorted(found, key=len, reverse=True)


def filename_for(url: str, used: dict[str, str]) -> str:
    base = posixpath.basename(unquote(urlparse(url).path)) or "asset"
    base = base.replace("\x00", "").replace("/", "_")
    if base in used and used[base] != url:
        stem, ext = os.path.splitext(base)
        digest = hashlib.sha1(url.encode()).hexdigest()[:8]
        base = f"{stem}-{digest}{ext}"
    used[base] = url
    return base


def download(url: str, dest: Path) -> None:
    if dest.exists() and dest.stat().st_size > 0:
        return
    request = Request(
        url,
        headers={"User-Agent": "Mozilla/5.0 (compatible; BAK-migration/1.0)"},
    )
    with urlopen(request, timeout=90) as response:
        dest.write_bytes(response.read())


def inside_svg(html: str, pos: int) -> bool:
    before = html[:pos]
    return before.rfind("<svg") > before.rfind("</svg>")


def public_path(name: str) -> str:
    return "/assets/" + quote(name)


def apply_map(text: str, mapping: list[tuple[str, str]]) -> str:
    for remote, local in mapping:
        text = text.replace(remote, local)
    return text


def tokenize(fragment: str) -> list[dict]:
    segments: list[dict] = []
    pos = 0
    for match in TOKEN_RE.finditer(fragment):
        tag = match.group(0)
        if tag.lower().startswith("<style") and inside_svg(fragment, match.start()):
            continue
        before = fragment[pos:match.start()]
        if before:
            if segments and segments[-1]["type"] == "html":
                segments[-1]["html"] += before
            else:
                segments.append({"type": "html", "html": before})
        pos = match.end()
        if tag.lower().startswith("<script"):
            attr_match = re.match(r"<script\b([^>]*)>", tag, re.I)
            attrs = attr_match.group(1) if attr_match else ""
            code_match = re.search(r">([\s\S]*)</script>\s*$", tag, re.I)
            code = code_match.group(1) if code_match else ""
            if "cookiebot" in attrs.lower() or "consent.cookiebot.com" in tag:
                continue
            if code.lstrip().startswith("!function(o,c){var n=c.documentElement,t=\" w-mod-\""):
                continue
            src_match = re.search(r"""src=["']([^"']+)["']""", attrs)
            if src_match:
                segments.append({"type": "script", "src": src_match.group(1)})
                continue
            if "application/ld+json" in attrs:
                segments.append({"type": "jsonld", "json": code.strip()})
                continue
            segments.append(
                {"type": "script", "code": code.replace("</script", "<\\/script")}
            )
            continue
        css_match = re.search(r">([\s\S]*)</style>\s*$", tag, re.I)
        segments.append({"type": "style", "css": css_match.group(1) if css_match else ""})
    tail = fragment[pos:]
    if tail:
        if segments and segments[-1]["type"] == "html":
            segments[-1]["html"] += tail
        else:
            segments.append({"type": "html", "html": tail})
    return [segment for segment in segments if not (segment["type"] == "html" and not segment["html"].strip())]


def meta_content(html: str, name: str) -> str:
    pattern = (
        rf'<meta[^>]*(?:name|property)="{re.escape(name)}"[^>]*content="([^"]*)"'
        rf'|<meta[^>]*content="([^"]*)"[^>]*(?:name|property)="{re.escape(name)}"'
    )
    match = re.search(pattern, html, re.I)
    if not match:
        return ""
    return unescape(match.group(1) or match.group(2) or "")


def parse_page(name: str, html: str) -> dict:
    title_match = re.search(r"<title>([\s\S]*?)</title>", html)
    title = unescape(title_match.group(1).strip()) if title_match else name
    head_match = re.search(r"<head[^>]*>([\s\S]*)</head>", html)
    body_match = re.search(r"<body([^>]*)>([\s\S]*)</body>", html)
    head = head_match.group(1) if head_match else ""
    body_attrs = body_match.group(1) if body_match else ""
    body = body_match.group(2) if body_match else ""
    class_match = re.search(r'class="([^"]*)"', body_attrs)
    wf_page = re.search(r'data-wf-page="([^"]+)"', html)
    wf_site = re.search(r'data-wf-site="([^"]+)"', html)
    head_segments = tokenize(head)
    body_segments = tokenize(body)
    styles = [segment for segment in head_segments if segment["type"] == "style"]
    json_ld = [segment["json"] for segment in head_segments if segment["type"] == "jsonld"]
    json_ld.extend(segment["json"] for segment in body_segments if segment["type"] == "jsonld")
    segments = styles + [segment for segment in body_segments if segment["type"] != "jsonld"]
    return {
        "slug": "" if name == "index" else name,
        "title": title,
        "description": meta_content(html, "description"),
        "ogImage": meta_content(html, "og:image"),
        "bodyClass": class_match.group(1) if class_match else "body",
        "wfPage": wf_page.group(1) if wf_page else "",
        "wfSite": wf_site.group(1) if wf_site else "",
        "jsonLd": json_ld,
        "segments": segments,
    }


def icon_links(html: str) -> list[dict]:
    icons: list[dict] = []
    for match in re.finditer(r"<link\b([^>]*)>", html, re.I):
        attrs = match.group(1)
        rel_match = re.search(r'rel="([^"]+)"', attrs)
        href_match = re.search(r'href="([^"]+)"', attrs)
        if not rel_match or not href_match:
            continue
        rel = rel_match.group(1)
        if rel not in {"icon", "apple-touch-icon"}:
            continue
        sizes = re.search(r'sizes="([^"]+)"', attrs)
        media = re.search(r'media="([^"]+)"', attrs)
        icons.append(
            {
                "rel": rel,
                "url": href_match.group(1),
                "sizes": sizes.group(1) if sizes else "",
                "media": media.group(1) if media else "",
            }
        )
    return icons


def main() -> None:
    html_by_name = {name: (SRC / f"{name}.html").read_text(encoding="utf-8") for name in PAGE_FILES}
    css_url = "https://cdn.prod.website-files.com/6a86fdbbc0531eb12c057e04/css/bildungsakademie-kiel-komplett-neu.webflow.shared.0ef3a61ea.css"
    css_text = (SRC / "site.css").read_text(encoding="utf-8")
    urls = collect_urls([*html_by_name.values(), css_text, css_url])
    used: dict[str, str] = {}
    names = {url: filename_for(url, used) for url in urls}
    PUBLIC.mkdir(parents=True, exist_ok=True)
    failures: list[str] = []

    def fetch(url: str) -> None:
        try:
            download(url, PUBLIC / names[url])
        except Exception as error:  # noqa: BLE001
            failures.append(f"{url} :: {error}")

    with ThreadPoolExecutor(max_workers=12) as pool:
        futures = [pool.submit(fetch, url) for url in urls]
        for future in as_completed(futures):
            future.result()

    mapping = [(url, public_path(names[url])) for url in urls]
    rewritten_css = apply_map(css_text, mapping)
    css_name = names[css_url]
    (PUBLIC / css_name).write_text(rewritten_css, encoding="utf-8")

    pages = []
    rewritten_index = ""
    for name in PAGE_FILES:
        rewritten = apply_map(html_by_name[name], mapping)
        if name == "index":
            rewritten_index = rewritten
        pages.append(parse_page(name, rewritten))

    CONTENT.mkdir(parents=True, exist_ok=True)
    (CONTENT / "pages.json").write_text(
        json.dumps(pages, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    site = {
        "css": public_path(css_name),
        "wfSite": pages[0]["wfSite"],
        "description": pages[0]["description"],
        "icons": icon_links(rewritten_index),
    }
    (CONTENT / "site.json").write_text(
        json.dumps(site, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    leftover = URL_RE.findall(rewritten_css)
    print(f"pages={len(pages)} assets={len(urls)} failures={len(failures)} css_leftovers={len(leftover)}")
    for failure in failures:
        print("FAIL", failure)


if __name__ == "__main__":
    main()
