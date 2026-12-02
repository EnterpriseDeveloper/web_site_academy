"use client";

import {
  Children,
  cloneElement,
  createContext,
  isValidElement,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { availableLanguages, languages, messageKey, type Dictionary, type Language } from "@/lib/languages";
import { pageMeta } from "@/lib/site";

const storageKey = "bak-language";
type Selection = { code: Language; dictionary: Dictionary };

const TranslationContext = createContext<{
  selection: Selection;
  pending: Language | null;
  failed: boolean;
  selectLanguage: (code: Language) => Promise<void>;
} | null>(null);

export function SiteTranslation({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [selection, setSelection] = useState<Selection>({ code: "de", dictionary: {} });
  const [pending, setPending] = useState<Language | null>(null);
  const [failed, setFailed] = useState(false);
  const sequence = useRef(0);
  const catalogs = useRef<Partial<Record<Language, Dictionary>>>({ de: {} });

  const selectLanguage = useCallback(async (code: Language) => {
    if (!availableLanguages.includes(code)) return;
    const request = ++sequence.current;
    setFailed(false);
    setPending(code);

    try {
      let dictionary = catalogs.current[code];
      if (!dictionary) {
        const response = await fetch(`/translations/${code}.json`);
        if (!response.ok) throw new Error("Missing translation catalog");
        dictionary = await response.json() as Dictionary;
        catalogs.current[code] = dictionary;
      }
      if (request !== sequence.current) return;
      setSelection({ code, dictionary });
      try {
        localStorage.setItem(storageKey, code);
      } catch {
        // A blocked browser storage does not prevent changing languages.
      }
    } catch {
      if (request === sequence.current) setFailed(true);
    } finally {
      if (request === sequence.current) setPending(null);
    }
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      const language = languages.find(({ code }) => code === saved);
      if (language && language.code !== "de") {
        const timer = window.setTimeout(() => {
          if (sequence.current === 0) void selectLanguage(language.code);
        }, 0);
        return () => window.clearTimeout(timer);
      }
    } catch {
      // German is the default when browser storage is unavailable.
    }
  }, [selectLanguage]);

  useEffect(() => {
    document.documentElement.lang = selection.code;
    const meta = pageMeta[pathname];
    if (meta) document.title = translate(meta.title, selection.dictionary);
  }, [selection, pathname]);

  return (
    <TranslationContext.Provider value={{ selection, pending, failed, selectLanguage }}>
      {children}
    </TranslationContext.Provider>
  );
}

export function useSiteTranslation() {
  const context = useContext(TranslationContext);
  if (!context) throw new Error("SiteTranslation provider is missing");
  return context;
}

function translate(source: string, dictionary: Dictionary) {
  const key = messageKey(source);
  if (!Object.hasOwn(dictionary, key)) return source;
  const leading = source.match(/^\s*/u)?.[0] ?? "";
  const trailing = source.match(/\s*$/u)?.[0] ?? "";
  return leading + dictionary[key] + trailing;
}

const textAttributes = ["alt", "title", "aria-label", "placeholder", "label", "ariaLabel"];

function localize(node: ReactNode, dictionary: Dictionary): ReactNode {
  if (typeof node === "string") return translate(node, dictionary);
  if (Array.isArray(node)) return Children.map(node, (child) => localize(child, dictionary));
  if (!isValidElement<Record<string, unknown>>(node)) {
    if (!node || typeof node !== "object") return node;
    // React can defer parts of the server JSX tree during streaming.
    const children = Children.map(node, (child) => child === node ? child : localize(child, dictionary));
    return children?.length === 1 ? children[0] : children;
  }
  const { props } = node;
  if (props.translate === "no") return node;

  const changes: Record<string, unknown> = {};
  for (const name of textAttributes) {
    const value = props[name];
    if (typeof value === "string") {
      const translated = translate(value, dictionary);
      if (translated !== value) changes[name] = translated;
    }
  }
  if (node.type === "input" && ["submit", "reset", "button"].includes(String(props.type))) {
    if (typeof props.value === "string") changes.value = translate(props.value, dictionary);
  }
  if (node.type === "option" && props.value === undefined && typeof props.children === "string") {
    changes.value = props.children;
  }
  if (props.children !== undefined) changes.children = localize(props.children as ReactNode, dictionary);
  return Object.keys(changes).length ? cloneElement(node, changes) : node;
}

export function LocalizedContent({ children }: { children: ReactNode }) {
  const { selection } = useSiteTranslation();
  // Use the same keys with the empty German dictionary and translated dictionaries.
  return localize(children, selection.dictionary);
}
