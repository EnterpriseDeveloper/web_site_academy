import { mkdir, readFile, readdir, rename, writeFile } from "node:fs/promises";
import { loadEnvFile } from "node:process";
import ts from "typescript";
import { languages, messageKey } from "../lib/languages.ts";

try {
  loadEnvFile(".env.local");
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}

const visibleAttributes = new Set(["alt", "title", "aria-label", "placeholder", "label", "ariaLabel"]);
const displayProperties = new Set(["question", "answer", "label", "title", "description", "caption"]);
const messages = new Set();
const decoded = { "&amp;": "&", "&nbsp;": " " };

function add(text) {
  const key = messageKey(text.replace(/&(?:amp|nbsp);/g, (entity) => decoded[entity]));
  if (/\p{L}/u.test(key) && /\p{Script=Latin}/u.test(key) && key !== "Bildungsakademie Kiel") {
    messages.add(key);
  }
}

function collectExpression(node) {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) add(node.text);
  if (ts.isConditionalExpression(node)) {
    collectExpression(node.whenTrue);
    collectExpression(node.whenFalse);
  }
}

async function collect(path) {
  const source = ts.createSourceFile(path, await readFile(path, "utf8"), ts.ScriptTarget.Latest, true);

  function visit(node) {
    if (ts.isJsxText(node)) add(node.text);
    if (ts.isJsxAttribute(node) && node.initializer) {
      const name = node.name.getText(source);
      const element = node.parent.parent;
      const isButtonValue = name === "value" && element.tagName.getText(source) === "input"
        && element.attributes.properties.some(
          (attribute) => ts.isJsxAttribute(attribute)
            && attribute.name.getText(source) === "type"
            && attribute.initializer && ts.isStringLiteral(attribute.initializer)
            && ["button", "submit", "reset"].includes(attribute.initializer.text),
        );
      if (visibleAttributes.has(name) || isButtonValue) {
        const expression = ts.isJsxExpression(node.initializer) ? node.initializer.expression : node.initializer;
        if (expression) collectExpression(expression);
      }
    }
    if (ts.isJsxExpression(node) && !ts.isJsxAttribute(node.parent) && node.expression) {
      collectExpression(node.expression);
    }
    if (ts.isPropertyAssignment(node) && displayProperties.has(node.name.getText(source))) {
      collectExpression(node.initializer);
    }
    ts.forEachChild(node, visit);
  }

  visit(source);
}

const directories = await readdir("app", { withFileTypes: true });
const pages = ["app/page.tsx", ...(await Promise.all(
  directories.filter((entry) => entry.isDirectory() && entry.name !== "api").map(async ({ name }) => {
    const directory = `app/${name}`;
    return (await readdir(directory)).includes("page.tsx") ? `${directory}/page.tsx` : [];
  }),
)).flat()];
await Promise.all([
  ...pages,
  "components/Header.tsx",
  "components/Footer.tsx",
  "components/ContactForm.tsx",
  "components/FaqAccordion.tsx",
  "components/KielZentrumGallery.tsx",
  "components/LocationFinder.tsx",
  "components/OfficeCards.tsx",
  "components/LanguageSwitcher.tsx",
  "lib/site.ts",
  "lib/site-faq.ts",
].map(collect));

const sources = [...messages].sort();
if (process.argv.includes("--list")) {
  console.log(JSON.stringify(sources, null, 2));
} else {
  const key = process.env.AZURE_TRANSLATOR_KEY;
  if (!key) throw new Error("Set AZURE_TRANSLATOR_KEY in .env.local before generating translations.");
  const region = process.env.AZURE_TRANSLATOR_REGION;
  const output = "public/translations";
  await mkdir(output, { recursive: true });

  for (const { code } of languages) {
    if (code === "de") continue;
    const target = `${output}/${code}.json`;
    let dictionary = {};
    try {
      dictionary = JSON.parse(await readFile(target, "utf8"));
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }

    const missing = sources.filter((source) => !dictionary[source]);
    const endpoint = new URL("https://api.cognitive.microsofttranslator.com/translate");
    endpoint.search = new URLSearchParams({ "api-version": "3.0", from: "de", to: code }).toString();

    while (missing.length) {
      const batch = [];
      let characters = 0;
      for (const text of missing) {
        if (batch.length && (characters + text.length > 5000 || batch.length >= 100)) break;
        batch.push(text);
        characters += text.length;
      }
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Ocp-Apim-Subscription-Key": key,
          ...(region ? { "Ocp-Apim-Subscription-Region": region } : {}),
        },
        body: JSON.stringify(batch.map((text) => ({ Text: text }))),
        signal: AbortSignal.timeout(30000),
      });
      if (!response.ok) throw new Error(`Azure Translator returned HTTP ${response.status} for ${code}.`);
      const translations = await response.json();
      if (translations.length !== batch.length || translations.some(
        (result) => typeof result.translations?.[0]?.text !== "string",
      )) throw new Error(`Incomplete translation response for ${code}.`);

      for (let index = 0; index < batch.length; index++) {
        dictionary[batch[index]] = translations[index].translations[0].text;
      }
      missing.splice(0, batch.length);
    }

    const catalog = Object.fromEntries(sources.map((source) => [source, dictionary[source]]));
    await writeFile(`${target}.tmp`, JSON.stringify(catalog, null, 2) + "\n");
    await rename(`${target}.tmp`, target);
    console.log(`${code}: ${sources.length} translated strings`);
  }
}
