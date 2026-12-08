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
  type ReactElement,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { availableLanguages, messageKey, type Dictionary, type Language } from "@/lib/languages";
import { pageMeta } from "@/lib/site";

const storageKey = "bak-language";
const promptSeenKey = "bak-language-prompt-seen";
type Selection = { code: Language; dictionary: Dictionary };

const TranslationContext = createContext<{
  selection: Selection;
  pending: Language | null;
  failed: boolean;
  selectLanguage: (code: Language) => Promise<boolean>;
  showLanguagePrompt: boolean;
  dismissLanguagePrompt: () => void;
} | null>(null);

export function SiteTranslation({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [selection, setSelection] = useState<Selection>({ code: "de", dictionary: {} });
  const [pending, setPending] = useState<Language | null>(null);
  const [failed, setFailed] = useState(false);
  const [showLanguagePrompt, setShowLanguagePrompt] = useState(false);
  const sequence = useRef(0);
  const catalogs = useRef<Partial<Record<Language, Dictionary>>>({ de: {} });

  const selectLanguage = useCallback(async (code: Language) => {
    if (!availableLanguages.includes(code)) return false;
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
      if (request !== sequence.current) return false;
      setSelection({ code, dictionary });
      try {
        localStorage.setItem(storageKey, code);
      } catch {
        // A blocked browser storage does not prevent changing languages.
      }
      return true;
    } catch {
      if (request === sequence.current) setFailed(true);
      return false;
    } finally {
      if (request === sequence.current) setPending(null);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (sequence.current !== 0) return;
      try {
        const saved = localStorage.getItem(storageKey);
        const language = availableLanguages.find((code) => code === saved);
        if (language) {
          if (language !== "de") void selectLanguage(language);
          return;
        }
        if (localStorage.getItem(promptSeenKey)) return;
        localStorage.setItem(promptSeenKey, "1");
      } catch {
        // The prompt still works when browser storage is unavailable.
      }
      setShowLanguagePrompt(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [selectLanguage]);

  useEffect(() => {
    document.documentElement.lang = selection.code;
    const meta = pageMeta[pathname];
    if (meta) document.title = translate(meta.title, selection.dictionary);
  }, [selection, pathname]);

  return (
    <TranslationContext.Provider value={{
      selection,
      pending,
      failed,
      selectLanguage,
      showLanguagePrompt,
      dismissLanguagePrompt: () => setShowLanguagePrompt(false),
    }}>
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

export function GermanCopy({ children, previousText }: {
  children: ReactElement<{ children?: ReactNode }>;
  previousText: string;
}) {
  const { selection } = useSiteTranslation();
  if (selection.code === "de") return children;
  return cloneElement(children, {}, translate(previousText, selection.dictionary));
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
  const element = Object.keys(changes).length ? cloneElement(node, changes) : node;
  if (typeof props["data-reveal"] === "string") {
    return <RevealOnScroll key={node.key ?? undefined} element={element} />;
  }
  return element;
}

export function LocalizedContent({ children }: { children: ReactNode }) {
  const { selection } = useSiteTranslation();
  // Use the same keys with the empty German dictionary and translated dictionaries.
  return localize(children, selection.dictionary);
}
