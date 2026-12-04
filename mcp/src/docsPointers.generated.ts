// GENERATED. Do not edit; regenerate it.
// WHAT THE AI IS HANDED POINTS TO GUIDE PARTS, NEVER TO A DOCS PAGE.
// An AI-facing answer — a tool's answer, its error body, a guide part, the
// core — names a guide part BY NAME (`guide {topic: "…"}`), never a docs
// page's address: a docs page is a second road, and a long one. The docs
// pages keep their own links: they are for people. BY CONSTRUCTION: every
// answer of the connector's one request (its runRequest)
// leaves through aiFacing(), which says each docs address as the
// guide part that answers it (guidePointer) and drops an error's `docs` link
// (it is for people, and the HTTP error body keeps it for them). The files
// the AI is told to read carry no docs address at all
// (tests/security/guideNoDocsPages.law.test.ts).
// Pure: no imports — the connector, the error words (./errorWords.ts) and
// the error-code generator read it.

/** A docs page's address, wherever it stands in a text. */
export const DOCS_PAGE_URL = /https?:\/\/docs\.gemmein\.com(?:\/[^\s)`"'\]]*)?/g;

/** Each docs page (by its path) → the guide part that answers it; the most
 *  specific first. A page with no part here is said as the core, whose index
 *  names every part. */
export const DOCS_PAGE_TOPICS: ReadonlyArray<readonly [RegExp, string]> = [
  [/^\/errors(?:\/|#|\.md#)<code>/, "errors:any"],
  [/^\/errors\/([a-z-]+)/, "errors:kind"],
  [/^\/errors(?:\.md|\.html)?#([a-z0-9_]+)/, "errors:code"],
  [/^\/errors\b/, "errors"],
  [/^\/changes\b|^\/changelog\b/, "changes"],
  [/^\/console\/go-live\b/, "go-live"],
  [/^\/console\/payments\b|^\/payments\/connect-stripe\b/, "stripe"],
  [/^\/console\/usage\b/, "pricing"],
  [/^\/console\/keys\b/, "keys"],
  [/^\/console\/inbox\b/, "inbox"],
  [/^\/console\/ai\b/, "ai-tools"],
  [/^\/console\/domains\b|^\/sites\b/, "site"],
  [/^\/console\/functions\b/, "server"],
  [/^\/console\b|^\/llms-dashboard\b/, "console"],
  [/^\/payments\b/, "payments"],
  [/^\/ai\b/, "ai-tools"],
  [/^\/credits\b/, "credits"],
  [/^\/mobile\b/, "mobile"],
  [/^\/relays\b/, "relays"],
  [/^\/data\/files\b/, "files"],
  [/^\/data\b/, "data"],
  [/^\/email\b/, "emails"],
  [/^\/auth\b/, "auth"],
  [/^\/mcp\b|^\/connect\b/, "connector"],
  [/^\/app-file\b/, "file"],
  [/^\/quickstart\b/, "start"],
  [/^\/reference\b/, "reference"],
  [/^\/contention\b/, "contention"],
  [/^\/reaffirm\b/, "prove"],
];

/** The guide part that answers a docs page's address, as the call that asks for it.
 *  A pointer carries no bracket of its own (only its call's braces), so it
 *  reads whole wherever it stands, inside another bracket too. */
export function guidePointer(url: string): string {
  const path = url.replace(/^https?:\/\/docs\.gemmein\.com/, "") || "/";
  for (const [re, topic] of DOCS_PAGE_TOPICS) {
    const m = re.exec(path);
    if (!m) continue;
    if (topic === "errors:any") return `guide {topic: "errors", name: "<code>"}`;
    if (topic === "errors:kind") return `guide {topic: "errors", name: "${m[1]!.replace(/-/g, "_")}"}`;
    if (topic === "errors:code") return `guide {topic: "errors", name: "${m[1]}"}`;
    return `guide {topic: "${topic}"}`;
  }
  return "guide with no topic, whose index names every part";
}

/** A docs link written as a mark, [words](/path): the error table's own,
 *  said by its words and its part. */
export const DOCS_PAGE_MARK = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;
export function marksAsParts(text: string): string {
  return text.replace(DOCS_PAGE_MARK, (_m, words: string, path: string) => `${words} (${PLACE_FORMS.ai(placeOfPath(path))})`);
}

/** WHO A PLACE IS WORDED FOR. A next's place is written once (a docs page as a mark,
 *  [words](/path), its address, or the guide part that answers it); each reader is
 *  handed its own form of it: the AI the guide part (`guide {topic: …}`), the CLI its
 *  own guide command (`npx gemmein guide …`), a person on the dashboard the docs page. */
export type PlaceReader = "ai" | "cli" | "dashboard";
export const DOCS_ORIGIN = "https://docs.gemmein.com";
/** A docs place: the guide part that answers it, and the docs page, when there is one. */
type DocsPlace = { readonly topic: string | null; readonly name?: string; readonly path: string };
const placeOfPath = (path: string): DocsPlace => {
  const m = /^guide \{topic: "([^"]+)"(?:, name: "([^"]+)")?\}$/.exec(guidePointer(path));
  return m ? { topic: m[1]!, ...(m[2] ? { name: m[2] } : {}), path } : { topic: null, path };
};
/** The docs page a guide part answers, from the same table read the other way (its first page). */
function pathOfPart(topic: string, name?: string): string {
  if (topic === "errors") return name && name !== "<code>" ? `/errors#${name}` : "/errors";
  for (const [re, t] of DOCS_PAGE_TOPICS) {
    if (t !== topic) continue;
    const m = /^\^((?:\\\/[a-z0-9-]+)+)/.exec(re.source);
    if (m) return m[1]!.replace(/\\\//g, "/");
  }
  return "/";
}
/** EACH READER'S FORM of a docs place, one per reader. */
export const PLACE_FORMS: Readonly<Record<PlaceReader, (p: DocsPlace) => string>> = Object.freeze({
  ai: (p: DocsPlace) => (p.topic ? `guide {topic: "${p.topic}"${p.name ? `, name: "${p.name}"` : ""}}` : "guide with no topic, whose index names every part"),
  cli: (p: DocsPlace) => `\`npx gemmein guide${p.topic ? ` ${p.topic}` : ""}${p.name ? ` --name ${p.name}` : ""}\``,
  dashboard: (p: DocsPlace) => `${DOCS_ORIGIN}${p.path}`,
});
const GUIDE_PART = /guide \{topic: "([^"]+)"(?:, name: "([^"]+)")?\}|guide with no topic, whose index names every part/g;
/** A text with every docs place in it worded for `reader`: a mark keeps its words
 *  with the place beside them, an address or a guide part becomes the reader's form. */
export function placeWords(text: string, reader: PlaceReader): string {
  const form = PLACE_FORMS[reader];
  return text
    .replace(DOCS_PAGE_MARK, (_m, words: string, path: string) => `${words} (${form(placeOfPath(path))})`)
    .replace(DOCS_PAGE_URL, (url) => {
      const tail = /[.,;:!?]+$/.exec(url)?.[0] ?? "";
      const at = tail ? url.slice(0, -tail.length) : url;
      return `${reader === "dashboard" ? at : form(placeOfPath(at.slice(DOCS_ORIGIN.length) || "/"))}${tail}`;
    })
    .replace(GUIDE_PART, (whole, topic?: string, name?: string) => (reader === "ai" ? whole : form(topic ? { topic, ...(name ? { name } : {}), path: pathOfPart(topic, name) } : { topic: null, path: "/" })));
}

/** A text with every docs address said as its guide part (trailing punctuation kept). */
export function withoutDocsPages(text: string): string {
  // a docs address quoted as a value (a `docs` field's) is a link for your human; the feed's
  // file with its JSON twin is the `changes` part; every other address is its guide part
  return text
    .replace(/"https?:\/\/docs\.gemmein\.com[^"\s]*"/g, '"a docs link, for your human"')
    .replace(/https?:\/\/docs\.gemmein\.com\/changes\.txt \(and \.json\)/g, 'guide {topic: "changes"}')
    .replace(DOCS_PAGE_URL, (url) => {
    const tail = /[.,;:!?]+$/.exec(url)?.[0] ?? "";
    return `${guidePointer(tail ? url.slice(0, -tail.length) : url)}${tail}`;
  });
}

/** A text's own words with every docs address said as its guide part; what
 *  a customer wrote (inside <customer_text …>…</customer_text>) is left as it is. */
function outsideCustomerText(text: string): string {
  const span = /<customer_text\b[^>]*>[\s\S]*?<\/customer_text>/g;
  let out = "", at = 0;
  for (const m of text.matchAll(span)) { out += withoutDocsPages(text.slice(at, m.index)) + m[0]; at = m.index! + m[0].length; }
  return out + withoutDocsPages(text.slice(at));
}

/** The fields an answer's engine authors (connectorTools.ts ENGINE_ANSWER_FIELDS). */
const ENGINE_FIELDS = ["message", "do", "hints"] as const;

/** An answer as the AI is handed it:
 *  - its text: every docs address said as its guide part, outside what a
 *    customer wrote — unless the answer is STORED CONTENT read back as it is
 *    (`stored`: a file, a template, a function's source), which is never
 *    rewritten;
 *  - its structured content: the engine's own fields (message, do, hints — at
 *    the top and in each action's result) said the same way, and every
 *    error's `docs` link to a docs page (for people) left out. Nothing else
 *    in it is touched: a customer's words and stored content stay as they are. */
export function aiFacing<T extends { content: Array<{ type: string; text?: string }>; structuredContent?: Record<string, unknown> }>(answer: T, stored = false): T {
  const isDocs = (k: string, x: unknown) => k === "docs" && typeof x === "string" && /^https?:\/\/docs\.gemmein\.com/.test(x);
  const dropDocs = (v: unknown): unknown => {
    if (Array.isArray(v)) return v.map(dropDocs);
    if (!v || typeof v !== "object") return v;
    const o = v as Record<string, unknown>;
    if (o.trust === "untrusted") return v;
    const out: Record<string, unknown> = {};
    for (const [k, x] of Object.entries(o)) if (!isDocs(k, x)) out[k] = dropDocs(x);
    return out;
  };
  const say = (o: unknown): unknown => {
    if (!o || typeof o !== "object" || Array.isArray(o)) return o;
    const out = { ...(o as Record<string, unknown>) };
    for (const k of ENGINE_FIELDS) {
      const v = out[k];
      if (typeof v === "string") out[k] = outsideCustomerText(v);
      else if (Array.isArray(v) && v.every((x) => typeof x === "string")) out[k] = v.map((x: string) => outsideCustomerText(x));
    }
    return out;
  };
  let sc = answer.structuredContent ? (dropDocs(answer.structuredContent) as Record<string, unknown>) : undefined;
  if (sc) {
    sc = say(sc) as Record<string, unknown>;
    if (Array.isArray(sc.results)) sc = { ...sc, results: sc.results.map(say) };
  }
  return {
    ...answer,
    content: stored ? answer.content : answer.content.map((c) => (c.type === "text" && typeof c.text === "string" ? { ...c, text: outsideCustomerText(c.text) } : c)),
    ...(sc ? { structuredContent: sc } : {}),
  };
}
