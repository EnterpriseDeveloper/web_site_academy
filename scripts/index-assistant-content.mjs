import { readFile, readdir, writeFile } from "node:fs/promises";
import ts from "typescript";

const root = new URL("../", import.meta.url);
const headings = /^h[1-6]$/;
const blocks = /^(h[1-6]|p|li|dt|dd|address|td|th)$/;
const entities = { amp: "&", nbsp: " ", lt: "<", gt: ">", quot: '"', apos: "'" };

function normalize(text) {
  return text.replace(/&(amp|nbsp|lt|gt|quot|apos);/g, (_, key) => entities[key])
    .replace(/[\s\u200b]+/gu, " ").trim();
}

async function parse(path) {
  const contents = await readFile(new URL(path, root), "utf8");
  return ts.createSourceFile(path, contents, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
}

function renderedText(node) {
  if (ts.isJsxText(node) || ts.isStringLiteral(node)) return node.text;
  if (ts.isJsxExpression(node) && node.expression && ts.isStringLiteral(node.expression)) {
    return node.expression.text;
  }
  if (ts.isJsxElement(node) || ts.isJsxFragment(node)) {
    return node.children.map(renderedText).join("");
  }
  if (ts.isJsxSelfClosingElement(node) && node.tagName.getText() === "br") return " ";
  return "";
}

const entries = [];
const officeCards = await parse("components/OfficeCards.tsx");
for (const path of ["app/page.tsx", ...(await readdir(new URL("app/", root), { withFileTypes: true }))
  .filter((entry) => entry.isDirectory() && entry.name !== "api")
  .map(({ name }) => `app/${name}/page.tsx`).sort()]) {
  const source = await parse(path).catch((error) => {
    if (error.code !== "ENOENT") throw error;
    return null;
  });
  if (!source) continue;

  const href = path.slice(3, -"/page.tsx".length) || "/";
  const lines = [];
  function visit(node) {
    if (ts.isJsxSelfClosingElement(node) && node.tagName.getText() === "OfficeCards") {
      visit(officeCards);
      return;
    }
    if (ts.isJsxElement(node) && blocks.test(node.openingElement.tagName.getText())) {
      const line = normalize(renderedText(node));
      if (line) lines.push({ line, heading: headings.test(node.openingElement.tagName.getText()) });
      return;
    }
    ts.forEachChild(node, visit);
  }
  visit(source);

  let chunk = "";
  let section = href;
  for (const { line, heading } of lines) {
    if (chunk && ((heading && chunk.length > 450) || chunk.length + line.length > 1600)) {
      entries.push({ href, section, text: chunk });
      chunk = "";
    }
    if (heading && !chunk) section = line;
    chunk = chunk ? `${chunk}\n${line}` : line;
  }
  if (chunk) entries.push({ href, section, text: chunk });
}

const faq = await parse("components/FaqAccordion.tsx");
function collectFaq(node) {
  if (ts.isObjectLiteralExpression(node)) {
    const fields = new Map(node.properties.flatMap((property) =>
      ts.isPropertyAssignment(property) && ts.isStringLiteral(property.initializer)
        ? [[property.name.getText(), normalize(property.initializer.text)]]
        : [],
    ));
    if (fields.has("question") && fields.has("answer")) {
      entries.push({
        href: "/#faq",
        section: fields.get("question"),
        text: fields.get("answer"),
      });
    }
  }
  ts.forEachChild(node, collectFaq);
}
collectFaq(faq);

const output = `[\n${entries.map((entry) => `  ${JSON.stringify(entry)}`).join(",\n")}\n]\n`;
await writeFile(new URL("content/assistant-index.json", root), output);
