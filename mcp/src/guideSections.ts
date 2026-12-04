// THE GUIDE'S SECTIONS, READ FROM THE ONE FILE (the
// guide is a core plus sections on demand). @gemmein/sdk ships llms.txt (the
// core, which carries the index) and llms-full.txt (the core, then every
// section, each after its topic line). `guide {topic}` answers one section;
// `guide {goal}` names the sections whose index line matches the goal's
// words. The topic line's shape is its generator's TOPIC_LINE —
// tests/security/guideSections.law.test.ts holds the two to one shape.

import { searchSections } from "./docsSearch.ts";

const TOPIC_LINE_RE = /^<!-- guide topic: ([a-z][a-z0-9-]*) -->$/;
const INDEX_LINE_RE = /^- `([a-z][a-z0-9-]*)` — (.+)$/;

/** Each section of the full guide, by topic. */
export function sectionsOf(full: string): Map<string, string> {
  const out = new Map<string, string>();
  let topic: string | null = null;
  let buf: string[] = [];
  const flush = () => { if (topic !== null) out.set(topic, buf.join("\n").trim() + "\n"); };
  for (const line of full.split("\n")) {
    const m = TOPIC_LINE_RE.exec(line);
    if (m) { flush(); topic = m[1]!; buf = []; continue; }
    if (topic !== null) buf.push(line);
  }
  flush();
  return out;
}

/** The core's index: each topic and its one line. */
export function indexOf(core: string): Array<{ topic: string; line: string }> {
  return core.split("\n").flatMap((l) => {
    const m = INDEX_LINE_RE.exec(l);
    return m ? [{ topic: m[1]!, line: m[2]! }] : [];
  });
}

const STOP = new Set(["a", "an", "the", "and", "or", "to", "of", "in", "on", "for", "with", "my", "our", "your", "i", "we", "it", "is", "be", "do", "how", "what", "app", "make", "build", "want", "need", "that", "this", "can", "from", "by", "add"]);
const stems = (t: string): string[] => t.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !STOP.has(w)).map((w) => w.replace(/(ies|es|s)$/, ""));

/** The topics whose index line (or name) shares a word with the goal, best first. */
export function topicsForGoal(core: string, goal: string): Array<{ topic: string; line: string }> {
  const want = new Set(stems(goal));
  if (!want.size) return [];
  return indexOf(core)
    .map((e) => ({ ...e, score: stems(`${e.topic.replace(/-/g, " ")} ${e.line}`).filter((w) => want.has(w)).length }))
    .filter((e) => e.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ topic, line }) => ({ topic, line }));
}

// ── PARTS ────────────────────────────────────────────────────────────────
// `guide {topic}` answers a topic's OPENING and its list of PARTS (its own
// headings, each with one line); `guide {topic, name}` answers ONE part;
// `guide {topic, all: true}` answers what no name answers: a topic with parts
// is never handed back whole, and a topic with none answers whole either way.
// A part is everything under one `### ` heading of a section; a tool topic's
// part is one `- <what>: …` line. tests/security/guideParts.law.test.ts holds
// every answer, all: true included, to GUIDE_ANSWER_MAX_WORDS (a part over it
// is listed as owed, by name).
//
// THE GENERATED TOPICS IN PARTS TOO: reference, errors and changes answer
// the same way, their parts from
// their generator's own structure, never a hand heading: the reference by its
// `## ` sections, a section over the bound by its `### ` ones; errors by its
// kinds (a name may also be one code); changes by its releases (no name: the
// newest release and the list of the others), a release over the bound by
// its Changed/Added/Removed groups, a group over it by its entries. A part
// split at the next level answers its own opening and its parts. The core
// (`guide {}`) is the one exception: its own ceiling, GUIDE_CORE_MAX_WORDS.

/** The most words one guide answer carries, all: true included: the largest answer measured, with the core as the one exception. A generated part over it splits at its generator's next level. */
export const GUIDE_ANSWER_MAX_WORDS = 2400;
/** The core's own ceiling (`guide {}` with no topic): the one named exception to GUIDE_ANSWER_MAX_WORDS. */
export const GUIDE_CORE_MAX_WORDS = 3000;
/** Words as `wc -w` counts them: runs of non-whitespace. */
export const wordsOf = (t: string): number => t.split(/\s+/).filter(Boolean).length;
/** A part: its name, its title, its whole text, its one line when the text's first sentence is not it, and — when it is over the bound and its generator has a next level — its own opening and parts. */
export type Part = { name: string; title: string; text: string; line?: string; split?: Split };
/** A topic in parts: its opening, the parts it lists, and the parts a name also reaches that the list leaves out (the release the opening shows). */
export type Split = { opening: string; parts: Part[]; more?: Part[] };
const slug = (t: string) => t.toLowerCase().replace(/`/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
/** At most ~25 words of a flat text. */
const clip25 = (flat: string): string => { const words = flat.split(" "); return words.length > 25 ? `${words.slice(0, 25).join(" ")} …` : flat; };
/** A part's one line: its first sentence of prose (headings, rules, tables and code blocks skipped), at most ~25 words. */
function lineOf(text: string): string {
  const prose: string[] = [];
  let fence = false;
  for (const l of text.split("\n")) {
    if (/^\s*```/.test(l)) { fence = !fence; continue; }
    if (!fence && !/^#{1,6} /.test(l) && !/^-{3,}\s*$/.test(l) && !/^\s*\|/.test(l)) prose.push(l);
  }
  const flat = prose.join(" ").replace(/\s+/g, " ").trim();
  return clip25(/^(.*?[.!?])(\s|$)/.exec(flat)?.[1] ?? flat);
}
/** A section's opening (everything before its first `### `) and its parts. */
export function partsOf(section: string): { opening: string; parts: Part[] } {
  const lines = section.split("\n");
  const at = lines.findIndex((l) => l.startsWith("### "));
  if (at < 0) return { opening: section, parts: [] };
  const parts: Part[] = [];
  let cur: { title: string; body: string[] } | null = null;
  const flush = () => { if (cur) parts.push({ name: slug(cur.title), title: cur.title, text: `### ${cur.title}\n${cur.body.join("\n")}`.trimEnd() + "\n" }); };
  for (const l of lines.slice(at)) {
    if (l.startsWith("### ")) { flush(); cur = { title: l.slice(4).trim(), body: [] }; } else cur!.body.push(l);
  }
  flush();
  return { opening: lines.slice(0, at).join("\n").trimEnd() + "\n", parts };
}
/** A tool topic's opening (before its first `- ` line) and its parts (one per `- <what>: …` line). */
export function toolTopicPartsOf(text: string): { opening: string; parts: Part[] } {
  const lines = text.split("\n");
  const at = lines.findIndex((l) => l.startsWith("- "));
  if (at < 0) return { opening: text, parts: [] };
  const parts: Part[] = [];
  const tail: string[] = [];
  for (const l of lines.slice(at)) {
    const m = /^- ([a-z][a-z0-9_]*): /.exec(l);
    if (m) parts.push({ name: m[1]!, title: m[1]!, text: `${l}\n` });
    else if (parts.length) parts[parts.length - 1]!.text += `${l}\n`;
    else tail.push(l);
  }
  return { opening: [...lines.slice(0, at), ...tail].join("\n").trimEnd() + "\n", parts };
}
const listLine = (p: Part) => `- \`${p.name}\` — ${p.title === p.name ? "" : `${p.title}: `}${p.line ?? lineOf(p.text.replace(/^- [a-z0-9_]+: /, ""))}`;
/** What `guide {topic}` answers for a topic with parts: its opening and the list of parts. */
export function overviewOf(topic: string, split: { opening: string; parts: Part[] }): string {
  if (!split.parts.length) return split.opening;
  return `${split.opening.trimEnd()}\n\nParts — \`guide {topic: "${topic}", name: "<part>"}\` answers one; the topic is read in parts:\n${split.parts.map(listLine).join("\n")}\n`;
}
/** What one part answers: its text, or — split at the next level — its own opening and parts. */
export function answerOfPart(topic: string, part: Part): string {
  return part.split ? overviewOf(topic, part.split) : part.text;
}
/** Every part a name reaches, depth first: the listed parts, the parts they split into, then the unlisted ones. */
export function allPartsOf(split: Split): Part[] {
  const walk = (ps: readonly Part[]): Part[] => ps.flatMap((p) => [p, ...(p.split ? walk(p.split.parts) : [])]);
  return [...walk(split.parts), ...walk(split.more ?? [])];
}
/** The part `name` names (its name, its slug or its title), or null. */
export function findPart(split: Split, name: string): Part | null {
  const raw = name.trim().toLowerCase();
  const want = slug(name);
  return allPartsOf(split).find((p) => p.name === raw || p.name === want || p.title.toLowerCase() === raw) ?? null;
}
/** The one part `name` names, or the refusal listing the parts that exist (from the same list). */
export function partOf(topic: string, split: Split, name: string): { ok: true; text: string } | { ok: false; message: string } {
  const hit = findPart(split, name);
  if (hit) return { ok: true, text: answerOfPart(topic, hit) };
  return { ok: false, message: `${topic} has no part "${name}". Its parts: ${[...new Set(allPartsOf(split).map((p) => p.name))].map((n) => `"${n}"`).join(", ")}.` };
}
/** An answer in the CLI's own words: each `guide {topic, name}` call it names, as the command that prints it. */
export function cliWordsOf(text: string): string {
  // the CLI's guide names guide parts, never a docs page: its sources carry none (its reader may be an AI)
  return text.replace(/`guide \{topic: "([^"]+)", name: "([^"]+)"\}`/g, "`npx gemmein guide $1 --name $2`");
}

/** A name's answer, or the refusal saying why there is none. */
export type Named = { ok: true; text: string } | { ok: false; message: string };
/** Which answer a topic call gets — the ONE decision the connector and the CLI share: a topic with no parts, the whole; a name, that part, or (none of its parts) the topic's own answer for the name; no name, its opening and its parts. `all` answers as no name does: a topic with parts is read one part at a time, so it is never handed back whole (an older caller's all: true gets the opening and its parts, never an error). */
export type Pick = { kind: "whole" } | { kind: "opening" } | { kind: "part"; part: Part } | { kind: "unfound"; name: string; message: string };
export function pickAnswer(topic: string, split: Split, a: { name?: string | undefined; all?: boolean | undefined }): Pick {
  if (!split.parts.length && !split.more?.length) return { kind: "whole" };
  if (a.name) {
    const p = partOf(topic, split, a.name);
    if (p.ok) return { kind: "part", part: findPart(split, a.name)! };
    return { kind: "unfound", name: a.name, message: p.message };
  }
  return { kind: "opening" };
}

/** `text` cut at each line `starts` matches outside a ``` fence: what comes before the first, and each piece from its line to the next. */
function cutAt(text: string, starts: (line: string) => boolean): { opening: string; pieces: string[] } {
  const lines = text.split("\n");
  const at: number[] = [];
  let fence = false;
  lines.forEach((l, i) => { if (/^\s*```/.test(l)) fence = !fence; else if (!fence && starts(l)) at.push(i); });
  if (!at.length) return { opening: text, pieces: [] };
  return { opening: lines.slice(0, at[0]).join("\n"), pieces: at.map((s, k) => lines.slice(s, at[k + 1] ?? lines.length).join("\n")) };
}
const closed = (t: string) => t.trimEnd() + "\n";

// ── reference: the SDK reference by its own sections ──────────────────────
/** A heading's part name: its words before " — ", as a slug ("Data — `g.collection<T>(…)`" → "data"). */
const headingName = (title: string) => slug(title.split(" — ")[0]!);
/** REFERENCE.md in parts: one per `## ` section; a section over the bound split by its `### ` ones (named "<section>-<heading>"). */
export function referencePartsOf(doc: string): Split {
  const top = cutAt(doc, (l) => l.startsWith("## "));
  const parts = top.pieces.map((piece): Part => {
    const title = piece.split("\n")[0]!.slice(3).trim();
    const name = headingName(title);
    const part: Part = { name, title, text: closed(piece) };
    if (wordsOf(part.text) > GUIDE_ANSWER_MAX_WORDS) {
      const sub = cutAt(part.text, (l) => l.startsWith("### "));
      if (sub.pieces.length) {
        part.split = {
          opening: closed(sub.opening),
          parts: sub.pieces.map((p) => { const t = p.split("\n")[0]!.slice(4).trim(); return { name: `${name}-${headingName(t)}`, title: t, text: closed(p) }; }),
        };
      }
    }
    return part;
  });
  return { opening: closed(top.opening), parts };
}
/** The reference part an SDK name names in its heading's code ("g.auth", "g.collection", "gemmeinServer(sk).notify"), or null. */
export function referencePartNamed(split: Split, name: string): Part | null {
  const want = name.trim();
  if (!want) return null;
  return allPartsOf(split).find((p) => [...p.title.matchAll(/`([^`]+)`/g)].some((m) => m[1] === want || (m[1]!.startsWith(want) && !/[\w]/.test(m[1]![want.length]!)))) ?? null;
}

/** A name in the reference that is no part and no SDK name in a heading: the
 *  site's reference sections that match (direct links) and the parts they
 *  are — each part as the reference answers it when together they are
 *  within the bound, else the list of them; null when nothing matches. */
export function referenceSearchText(split: Split, name: string): string | null {
  const hits = searchSections(name, { limit: 5, filter: (p) => p.u === "/reference" });
  if (!hits.length) return null;
  // The site's reference headings ("Auth: g.auth", "Swift: g.credits") and
  // REFERENCE.md's ("Authentication — `g.auth`") share their first word.
  const first = (s: string) => (s.toLowerCase().match(/[a-z]+/) ?? [""])[0];
  const parts = [...new Set(hits.map((h) => {
    const k = h.heading ? first(h.heading) : "";
    return k ? split.parts.find((p) => { const r = first(p.title); return r.startsWith(k) || k.startsWith(r); }) : undefined;
  }).filter((p): p is Part => p !== undefined))];
  // the reference's own parts, by name — never the docs site's reference
  // page (it is for people)
  if (!parts.length) return null;
  const bodies = parts.map((p) => answerOfPart("reference", p).trim());
  const tail = wordsOf(bodies.join(" ")) <= GUIDE_ANSWER_MAX_WORDS
    ? bodies.map((b) => `---\n${b}`)
    : [`Their parts — \`guide {topic: "reference", name: "<part>"}\` answers one:\n${parts.map(listLine).join("\n")}`];
  return [`The reference's parts for "${name}":`, ...tail].join("\n\n");
}
/** What a name that is none of the reference's parts answers: the part its heading's SDK name is, else the matching sections, else the refusal. */
export function referenceNamed(split: Split, name: string): Named {
  const part = referencePartNamed(split, name);
  if (part) return { ok: true, text: answerOfPart("reference", part) };
  const found = referenceSearchText(split, name);
  return found ? { ok: true, text: found } : { ok: false, message: `No reference section matches "${name}". Its parts: ${[...new Set(allPartsOf(split).map((p) => p.name))].map((n) => `"${n}"`).join(", ")}; or give guide a query.` };
}

// ── errors: the error list by its kinds ────────────────────────────────────
export type KindRowOf = { readonly kind: string; readonly title: string; readonly means: string; readonly does: string };
export type ErrorRowOf = { readonly status: string; readonly kind: string; readonly happened: string; readonly do?: string; readonly says?: string };
/** The error list's generated rows. Its answers point to guide parts by
 *  name — a kind's own part, a code's own answer — never to a docs page
 *  (what an AI is handed names guide parts). */
export type ErrorsSource = {
  kinds: readonly KindRowOf[];
  rows: Readonly<Record<string, readonly ErrorRowOf[]>>;
};
/** The guide call that answers one kind or one code. */
const errorsPart = (name: string): string => `guide {topic: "errors", name: "${name}"}`;
/** A field's text with each [words](/path) docs link as its words alone. */
const unlinked = (t: string): string => t.replace(/\[([^\]]+)\]\(\/[^)\s]*\)/g, "$1");
/** A field's text without its marks (backticks, links, list lines), for a one-line list. */
export const plainText = (t: string): string => t.replace(/`([^`]*)`/g, "$1").replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1").replace(/\n- /g, " ").replace(/\s+/g, " ").trim();
const codesOfKind = (src: ErrorsSource, kind: string) => Object.entries(src.rows).filter(([, rows]) => rows.some((r) => r.kind === kind)).map(([c]) => c);
/** errors, whole: every code, with its kinds and what happened (never a guide answer: errors has parts, its kinds). */
export function errorsWholeText(src: ErrorsSource): string {
  return "Every Gemmein error code, with its kind (branch on err.kind; err.code names the case; render err.message). " +
    `The kinds: ${src.kinds.map((k) => `\`${k.kind}\` (${k.title})`).join(", ")}. One kind or one code: ${errorsPart("<kind or code>")}\n\n` +
    Object.entries(src.rows).map(([c, rows]) => `- \`${c}\` — ${[...new Set(rows.map((r) => r.kind))].join(", ")}: ${plainText(rows[0]!.happened).slice(0, 140)}`).join("\n");
}
/** One kind: what it means, what the app does, its page and its codes. */
export function errorKindText(src: ErrorsSource, k: KindRowOf): string {
  const codes = codesOfKind(src, k.kind);
  return `## The kind \`${k.kind}\` — ${k.title}\n\n**Means:** ${k.means}\n\n**What the app does:** ${k.does}` +
    (codes.length ? `\n\n**Its codes** (\`guide {topic: "errors", name: "<code>"}\` answers one): ${codes.map((c) => `\`${c}\``).join(", ")}` : "");
}
/** One code: per status, its kind, what happened and what to do — the code's own, else its kind's — or null when it is not a code. */
export function errorCodeText(src: ErrorsSource, code: string): string | null {
  const rows = Object.prototype.hasOwnProperty.call(src.rows, code) ? src.rows[code]! : null;
  if (!rows) return null;
  const kindOf = (k: string) => src.kinds.find((r) => r.kind === k);
  const at = (st: string) => (/^\d{3}$/.test(st) ? `HTTP ${st}` : /client-side/.test(st) ? "thrown by the SDK" : "no HTTP status");
  const parts = rows.map((r) => {
    const k = kindOf(r.kind);
    // a docs link in the table's words names no docs page here: its words stand
    // (a do's link is already said as its guide part, in the generated copy)
    return [
      `### ${at(r.status)} — kind \`${r.kind}\`${k ? ` (${k.title})` : ""}`,
      `**What happened:** ${unlinked(r.happened)}`,
      ...(r.says ? [`**The message says:** ${unlinked(r.says)}`] : []),
      `**What to do:** ${r.do ? unlinked(r.do) : `${k?.does ?? "Show the message."} (its kind's)`}`,
    ].join("\n\n");
  });
  const kinds = [...new Set(rows.map((r) => r.kind))];
  return `## \`${code}\`\n\n${parts.join("\n\n")}\n\n**Its kind${kinds.length > 1 ? "s" : ""}:** ${kinds.map((k) => errorsPart(k)).join(", ")}`;
}
/** errors in parts: the opening says how to ask for one code; one part per kind, with its codes. */
export function errorsPartsOf(src: ErrorsSource): Split {
  return {
    opening: `Every Gemmein error code has a kind (branch on err.kind; err.code names the case; render err.message). Each kind is a part below, with its codes. One code: \`guide {topic: "errors", name: "<code>"}\`.\n`,
    parts: src.kinds.map((k) => ({ name: k.kind, title: k.title, text: closed(errorKindText(src, k)), line: lineOf(k.means) })),
  };
}

/** What a name that is no kind answers: that code, or the refusal. */
export function errorsNamed(src: ErrorsSource, name: string): Named {
  const code = errorCodeText(src, name);
  return code ? { ok: true, text: code } : { ok: false, message: `"${name}" is not a stable Gemmein error code. guide with topic "errors" and no name lists the kinds, and each kind's part lists its codes.` };
}

// ── changes: the feed by its releases ──────────────────────────────────────
type ReleaseOf = { readonly version: string; readonly date: string; readonly summary: string };
export type ChangesAnswerOf<R> = { readonly ok: true; readonly releases: readonly R[]; readonly note: string | null } | { readonly ok: false; readonly message: string };
/** The changes feed's generated module (changes.generated.ts, the CLI's copy or the connector's). */
export type ChangesSource<R extends ReleaseOf = ReleaseOf> = {
  releases: readonly R[];
  text: Readonly<Record<string, string>>;
  noLongerTrue: (shown?: readonly string[]) => string;
  since: (since?: string) => ChangesAnswerOf<R>;
};
/** The "No longer true" list, as a part. */
export const NO_LONGER_TRUE_PART = "no-longer-true";
const KIND_GROUP = /^(Changed|Added|Removed):$/;
/** One release as a part (its text exactly as changes.txt carries it); over the bound, split by its Changed/Added/Removed groups, a group over it by its entries. */
function releasePart(src: ChangesSource, r: ReleaseOf): Part {
  const text = closed(src.text[r.version] ?? `Gemmein ${r.version} (${r.date})\n${r.summary}`);
  const part: Part = { name: r.version, title: `Gemmein ${r.version} (${r.date})`, text, line: lineOf(r.summary) };
  if (wordsOf(text) <= GUIDE_ANSWER_MAX_WORDS) return part;
  const groups = cutAt(text, (l) => KIND_GROUP.test(l));
  if (!groups.pieces.length) return part;
  part.split = {
    opening: closed(groups.opening),
    parts: groups.pieces.map((piece): Part => {
      const kind = piece.split("\n")[0]!.slice(0, -1);
      const name = `${r.version}-${kind.toLowerCase()}`;
      const entries = cutAt(piece, (l) => l.startsWith("- "));
      const areaOf = (e: string) => e.split("\n")[0]!.slice(2).split(": ")[0]!.trim();
      const group: Part = { name, title: kind, text: closed(piece), line: clip25([...new Set(entries.pieces.map(areaOf))].join(", ")) };
      if (wordsOf(group.text) > GUIDE_ANSWER_MAX_WORDS && entries.pieces.length) {
        group.split = {
          opening: closed(entries.opening),
          parts: entries.pieces.map((e, i) => ({ name: `${name}-${i + 1}`, title: areaOf(e), text: closed(e), line: lineOf(e.replace(/^- [^\n:]*(: |\n)/, "")) })),
        };
      }
      return group;
    }),
  };
  return part;
}
/** changes in parts: the opening is the newest release (newer than `since`, when given); the parts, the "No longer true" list and the other releases; a name reaches any release. */
export function changesPartsOf(src: ChangesSource, since?: string): { ok: true; split: Split; shown: string | null; note: string | null } | { ok: false; message: string } {
  const answer = since === undefined ? { ok: true as const, releases: src.releases, note: null } : src.since(since);
  if (!answer.ok) return answer;
  const every = src.releases.map((r) => releasePart(src, r));
  const listed = answer.releases.map((r) => every.find((p) => p.name === r.version)!);
  const [newest, ...rest] = listed;
  const list = src.noLongerTrue([]);
  const head = /^No longer true \((.+)\):$/.exec(list.split("\n")[0]!)?.[1];
  const nlt: Part = { name: NO_LONGER_TRUE_PART, title: "No longer true", text: closed(list), ...(head ? { line: head } : {}) };
  // each release by its part (the parts list says how), never the feed's docs address
  const opening = [newest ? answerOfPart("changes", newest).trimEnd() : "", answer.note ?? ""].filter((p) => p.length > 0).join("\n\n");
  return { ok: true, split: { opening: closed(opening), parts: [nlt, ...rest], more: every.filter((p) => !rest.includes(p)) }, shown: newest?.name ?? null, note: answer.note };
}
/** changes, whole: every release (newer than `since`, when given) in full, the "No longer true" list and the feed — changes.txt's own blocks (never a guide answer: changes has parts, its releases). */
export function changesWholeOf<R extends ReleaseOf>(src: ChangesSource<R>, since?: string): { ok: true; text: string; releases: readonly R[]; note: string | null } | { ok: false; message: string } {
  const answer = since === undefined ? { ok: true as const, releases: src.releases, note: null } : src.since(since);
  if (!answer.ok) return answer;
  const blocks = answer.releases.map((r) => src.text[r.version] ?? `Gemmein ${r.version} (${r.date})\n${r.summary}`);
  const text = [blocks.join(`\n\n${"-".repeat(72)}\n\n`), answer.note ?? "", src.noLongerTrue(answer.releases.map((r) => r.version))].filter((p) => p.length > 0).join("\n\n");
  return { ok: true, text, releases: answer.releases, note: answer.note };
}
/** The release a changes part belongs to (a release, its group or its entry), or null for the "No longer true" list. */
export const releaseOfPart = (name: string): string | null => /^(\d+\.\d+\.\d+)/.exec(name)?.[1] ?? null;
