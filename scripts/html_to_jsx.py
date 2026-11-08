#!/usr/bin/env python3
"""Convert cleaned Webflow HTML fragments into React/JSX source."""

from __future__ import annotations

import re
from html.parser import HTMLParser
from pathlib import Path

VOID = {
    "area",
    "base",
    "br",
    "col",
    "embed",
    "hr",
    "img",
    "input",
    "link",
    "meta",
    "param",
    "source",
    "track",
    "wbr",
}

ATTR_MAP = {
    "class": "className",
    "tabindex": "tabIndex",
    "readonly": "readOnly",
    "maxlength": "maxLength",
    "minlength": "minLength",
    "cellpadding": "cellPadding",
    "cellspacing": "cellSpacing",
    "colspan": "colSpan",
    "rowspan": "rowSpan",
    "usemap": "useMap",
    "frameborder": "frameBorder",
    "contenteditable": "contentEditable",
    "crossorigin": "crossOrigin",
    "datetime": "dateTime",
    "formaction": "formAction",
    "formenctype": "formEncType",
    "formmethod": "formMethod",
    "formnovalidate": "formNoValidate",
    "formtarget": "formTarget",
    "marginheight": "marginHeight",
    "marginwidth": "marginWidth",
    "novalidate": "noValidate",
    "radiogroup": "radioGroup",
    "spellcheck": "spellCheck",
    "srcdoc": "srcDoc",
    "srcset": "srcSet",
    "autocomplete": "autoComplete",
    "autofocus": "autoFocus",
    "autoplay": "autoPlay",
    "enctype": "encType",
    "hreflang": "hrefLang",
    "inputmode": "inputMode",
    "itemid": "itemID",
    "itemprop": "itemProp",
    "itemref": "itemRef",
    "itemscope": "itemScope",
    "itemtype": "itemType",
    "charset": "charSet",
    "accept-charset": "acceptCharset",
    "http-equiv": "httpEquiv",
    "viewbox": "viewBox",
    "preserveaspectratio": "preserveAspectRatio",
    "gradientunits": "gradientUnits",
    "gradienttransform": "gradientTransform",
    "patternunits": "patternUnits",
    "patterncontentunits": "patternContentUnits",
    "clippath": "clipPath",
    "clip-path": "clipPath",
    "fill-rule": "fillRule",
    "clip-rule": "clipRule",
    "stroke-width": "strokeWidth",
    "stroke-linecap": "strokeLinecap",
    "stroke-linejoin": "strokeLinejoin",
    "stroke-miterlimit": "strokeMiterlimit",
    "stroke-dasharray": "strokeDasharray",
    "stroke-dashoffset": "strokeDashoffset",
    "stroke-opacity": "strokeOpacity",
    "fill-opacity": "fillOpacity",
    "font-size": "fontSize",
    "font-family": "fontFamily",
    "font-weight": "fontWeight",
    "text-anchor": "textAnchor",
    "xmlns:xlink": "xmlnsXlink",
    "xlink:href": "xlinkHref",
}

BOOLEAN_ATTRS = {
    "allowFullScreen",
    "async",
    "autoFocus",
    "autoPlay",
    "checked",
    "controls",
    "default",
    "defer",
    "disabled",
    "formNoValidate",
    "hidden",
    "itemScope",
    "loop",
    "multiple",
    "muted",
    "noValidate",
    "open",
    "playsInline",
    "readOnly",
    "required",
    "reversed",
    "selected",
}

NUMERIC_ATTRS = {
    "width",
    "height",
    "tabIndex",
    "cols",
    "rows",
    "size",
    "span",
    "colSpan",
    "rowSpan",
    "maxLength",
    "minLength",
    "min",
    "max",
    "step",
}


def camel_case(name: str) -> str:
    if name.startswith("data-") or name.startswith("aria-"):
        return name
    if name in ATTR_MAP:
        return ATTR_MAP[name]
    if "-" in name:
        parts = name.split("-")
        return parts[0] + "".join(p.title() for p in parts[1:])
    return name


def style_to_object_literal(value: str) -> str:
    entries: list[str] = []
    for part in value.split(";"):
        part = part.strip()
        if not part or ":" not in part:
            continue
        prop, raw = part.split(":", 1)
        prop = prop.strip()
        raw = raw.strip()
        if prop.startswith("--"):
            key = prop
        else:
            key = "".join(
                p.title() if i else p for i, p in enumerate(prop.split("-"))
            )
        entries.append(f'"{key}": {json_dumps(raw)}' if key.startswith("--") else f"{key}: {json_dumps(raw)}")
    return "{ " + ", ".join(entries) + " }"


def json_dumps(value: str) -> str:
    return '"' + value.replace("\\", "\\\\").replace('"', '\\"') + '"'


def jsx_attr_value(name: str, value: str | None) -> str:
    if value is None or name in BOOLEAN_ATTRS:
        if value in {None, "", name, "true"}:
            return "{true}"
        if value == "false":
            return "{false}"
    if name == "style" and value is not None:
        return "{" + style_to_object_literal(value) + "}"
    if value is not None and re.fullmatch(r"-?\d+(\.\d+)?", value) and name in NUMERIC_ATTRS:
        return "{" + value + "}"
    if value is None:
        return "{true}"
    escaped = (
        value.replace("\\", "\\\\")
        .replace('"', '\\"')
        .replace("\n", "\\n")
        .replace("\r", "")
    )
    return f'"{escaped}"'


class JsxBuilder(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.parts: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        if tag == "script":
            self._skip_script = True
            return
        attr_bits = []
        for raw_name, raw_value in attrs:
            if raw_name in DROP_ATTRS:
                continue
            if raw_name == "for":
                # Only <label for> becomes htmlFor in React.
                name = "htmlFor" if tag == "label" else "data-for"
            else:
                name = camel_case(raw_name)
            if name == "className" and raw_value:
                # Drop Webflow current markers; Header handles active state.
                raw_value = re.sub(r"\bw--current\b", "", raw_value).strip()
                raw_value = re.sub(r"\s+", " ", raw_value)
            if name == "href" and raw_value == "#":
                raw_value = "#"
            # Invalid JSX: width="Auto"
            if name in {"width", "height"} and raw_value and not re.fullmatch(
                r"-?\d+(\.\d+)?", raw_value
            ):
                continue
            attr_bits.append(f"{name}={jsx_attr_value(name, raw_value)}")
        attrs_str = (" " + " ".join(attr_bits)) if attr_bits else ""
        if tag in VOID:
            self.parts.append(f"<{tag}{attrs_str} />")
        else:
            self.parts.append(f"<{tag}{attrs_str}>")

    def handle_endtag(self, tag: str) -> None:
        if tag == "script":
            self._skip_script = False
            return
        if getattr(self, "_skip_script", False):
            return
        if tag in VOID:
            return
        self.parts.append(f"</{tag}>")

    def handle_data(self, data: str) -> None:
        if getattr(self, "_skip_script", False):
            return
        if not data:
            return
        # Preserve whitespace that matters between tags lightly
        text = data.replace("{", "&#123;").replace("}", "&#125;")
        # Use JSX text; encode < >
        text = text.replace("<", "&lt;").replace(">", "&gt;")
        self.parts.append(text)

    def handle_comment(self, data: str) -> None:
        return

    def handle_entityref(self, name: str) -> None:
        self.parts.append(f"&{name};")

    def handle_charref(self, name: str) -> None:
        self.parts.append(f"&#{name};")


DROP_ATTRS = {
    "data-wf-target",
    "data-wf-page-id",
    "data-wf-element-id",
    "data-wf-site",
    "data-wf-page",
    "data-wf-domain",
    "data-wf-collection",
    "data-wf-item-slug",
    "data-turnstile-sitekey",
}


def sanitize_html(html: str) -> str:
    # Remove Webflow editor / runtime attrs that are invalid or useless in React.
    for attr in DROP_ATTRS:
        html = re.sub(
            rf'\s{re.escape(attr)}="[^"]*"',
            "",
            html,
        )
    # Empty w-embed wrappers left after style/script removal
    html = re.sub(r'<div class="w-embed(?: w-script)?">\s*</div>', "", html)
    return html


def html_to_jsx(html: str) -> str:
    parser = JsxBuilder()
    parser.feed(sanitize_html(html))
    parser.close()
    jsx = "".join(parser.parts)
    # Pretty-ish: break between major tags
    jsx = re.sub(r"><(section|div|header|footer|nav|form|ul|ol|li|h[1-6]|p|a|img)", r">\n<\1", jsx)
    return jsx


def wrap_page(component_name: str, jsx: str, css_import: str | None) -> str:
    imports = ['import type { Metadata } from "next";']
    if css_import:
        imports.append(f'import "{css_import}";')
    body = "\n".join(imports)
    return f"""{body}

export default function {component_name}() {{
  return (
    <>
{jsx}
    </>
  );
}}
"""


def main() -> None:
    parts = Path("/tmp/bak-parts")
    app = Path(__file__).resolve().parents[1] / "app"
    styles_out = Path(__file__).resolve().parents[1] / "styles" / "pages"
    styles_out.mkdir(parents=True, exist_ok=True)

    mapping = {
        "home": ("page.tsx", "HomePage", None),
        "ueber-uns": ("ueber-uns/page.tsx", "UeberUnsPage", "ueber-uns"),
        "deutschkurse": ("deutschkurse/page.tsx", "DeutschkursePage", "deutschkurse"),
        "massnahmen": ("massnahmen/page.tsx", "MassnahmenPage", "massnahmen"),
        "weiterbildung": ("weiterbildung/page.tsx", "WeiterbildungPage", "weiterbildung"),
        "standorte": ("standorte/page.tsx", "StandortePage", "standorte"),
        "partner": ("partner/page.tsx", "PartnerPage", "partner"),
        "kontakt": ("kontakt/page.tsx", "KontaktPage", "kontakt"),
        "impressum": ("impressum/page.tsx", "ImpressumPage", "impressum"),
        "datenschutz": ("datenschutz/page.tsx", "DatenschutzPage", "datenschutz"),
        "kiel-zentrum": ("kiel-zentrum/page.tsx", "KielZentrumPage", "kiel-zentrum"),
        "kiel-wellsee": ("kiel-wellsee/page.tsx", "KielWellseePage", "kiel-wellsee"),
        "hamburg-steindamm": (
            "hamburg-steindamm/page.tsx",
            "HamburgSteindammPage",
            "hamburg-steindamm",
        ),
    }

    src_styles = parts / "styles"
    for key, (rel, component, style_key) in mapping.items():
        html = (parts / f"{key}.main.html").read_text(encoding="utf-8")
        jsx = html_to_jsx(html)
        css_import = None
        if style_key:
            css_src = src_styles / f"{style_key}.css"
            if not css_src.exists() and key == "home":
                css_src = src_styles / "home.css"
            if key == "home":
                css_src = src_styles / "home.css"
            else:
                css_src = src_styles / f"{style_key}.css"
            if css_src.exists():
                dest = styles_out / f"{style_key}.css"
                dest.write_text(css_src.read_text(encoding="utf-8"), encoding="utf-8")
                css_import = f"@/styles/pages/{style_key}.css"
        if key == "home":
            css_src = src_styles / "home.css"
            dest = styles_out / "home.css"
            dest.write_text(css_src.read_text(encoding="utf-8"), encoding="utf-8")
            css_import = "@/styles/pages/home.css"

        # Indent JSX body
        indented = "\n".join(
            ("      " + line if line.strip() else line) for line in jsx.splitlines()
        )
        content = wrap_page(component, indented, css_import)
        target = app / rel
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(content, encoding="utf-8")
        print("wrote", target.relative_to(app.parent), "chars", len(content))


if __name__ == "__main__":
    main()
