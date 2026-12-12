// app/components/Lang.tsx
//
// The writing in two languages, on pages rendered on the server.
//
// The language a visitor picked lives in localStorage (useLang.ts), which the
// server cannot read, so a page cannot choose one version before it is sent.
// Both are sent instead, each wrapped in <Only>, and a rule in globals.css
// hides the one that is not picked. LANG_INIT_SCRIPT sets that choice on
// <html> before the first paint, so a visitor who chose Indonesian never sees
// the English flash past, and React hydrates the same markup the server made.
//
// The wrapper is display: contents, so it adds no box and the layout it sits
// in is the layout the page already had. It goes around whole sections, never
// between paragraphs inside one: a section spaces its own children, and a
// wrapper among them would take their margins.
import type { Lang } from "@/app/lib/ui-text";

/** Runs in <head>. The key and the value are the ones useLang.ts writes. */
export const LANG_INIT_SCRIPT = `
try {
  if (localStorage.getItem('sw-lang') === 'id') document.documentElement.setAttribute('data-ui-lang', 'id');
} catch (e) {}
`;

/** The language a screen reader and a search engine should read it in. */
export const HTML_LANG: Record<Lang, string> = { en: "en-GB", id: "id" };

/** Shown only while the interface is in `lang`. */
export function Only({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <div className="lang-only" data-only={lang} lang={HTML_LANG[lang]}>
      {children}
    </div>
  );
}

/** A few words inside a line: a heading, a label, a caption. */
export function Tx({ en, id }: { en: React.ReactNode; id: React.ReactNode }) {
  return (
    <>
      <span className="lang-only" data-only="en" lang={HTML_LANG.en}>{en}</span>
      <span className="lang-only" data-only="id" lang={HTML_LANG.id}>{id}</span>
    </>
  );
}

/**
 * A whole page body written once and rendered once per language: the body
 * takes the language and picks its words with `pick(en, id)`.
 */
export function Both({ children }: { children: (lang: Lang) => React.ReactNode }) {
  return (
    <>
      <Only lang="en">{children("en")}</Only>
      <Only lang="id">{children("id")}</Only>
    </>
  );
}
