// GENERATED. Do not edit; regenerate it.

// AN ANSWER AS EVERY RENDERER TAKES IT. The engine answers once; every surface
// renders that answer and works out nothing of its own. A next is written
// once, where the answer is built, as data, and each renderer words it for
// the audience it names.
// The engine builds an answer with its own answer builders (engine-only:
// refusedAnswer, waitingAnswer, doneAnswer) and writes it on the wire once
// (the error docs' wireBody). Every renderer — the connector, the
// CLI, the dashboard's toasts, the approval page — reads that wire back with
// readAnswer() into one shape, AnswerView, and words its next with
// composeNext() for its own audience.
// This file has no runtime imports, so the dashboard imports it from
// @gemmein/contracts and the published @gemmein/mcp carries a generated copy,
// held identical to this file.
//
// A WAIT is on a person or on a system: on a person — the app's founder —
// its next is the founder's (who "founder", with the link or place); on a
// system — Gemmein carrying something out, a provider confirming — its next
// is the caller's (who "caller"), with when to call again (callAgainAfterS),
// worded by the grid's waiting cell.
//
// NEXT, AS DATA (the same shape for a refusal and for a wait):
//   who     — "caller" (whoever made the call: the AI, the CLI's user, the
//             dashboard's founder) or "founder" (the app's human must act);
//   action  — ONE plain imperative sentence addressed to whoever acts. A site
//             never writes "your human" or a leading "you": the renderer
//             does;
//   link | place — where it is done, when there is one;
//   via     — "app_file" on a caller's next whose only road is an edit of
//             app.gemmein.json and an apply (its action says both): the
//             dashboard then asks the AI, since only the file road can do it.
//
// THE WIRE, as readAnswer reads it:
//   · a REFUSAL (4xx/5xx): the door's own keys, then `kind`, `message`, `do`
//     and `docs` (the error table's row) as every refusal has —
//     `do` is the next worded for an AI (composeNext "ai"), for a
//     reader with no renderer of its own (the SDK, an app); and the answer's
//     own parts, when it has them, under ANSWER_PARTS_KEY:
//     `{ outcome: "refused", next?, nextFrom?, asked?, env?, docsForHuman? }`.
//     `nextFrom: "door"` rides beside a next the door itself wrote as data
//     (never one taken from the error table, and never one that degraded):
//     no mark means the next is not the door's. `asked` is the name an
//     unknown-name refusal looked up and didn't find, as the caller sent it:
//     compared, never rendered;
//   · a WAITING or DONE answer (2xx): the door's own keys, and its parts
//     under ANSWER_PARTS_KEY — one key no door's body uses, so no body's own
//     `waiting`, `changed` or `next` is ever read as a part:
//       { outcome: "waiting", env, next, ref?, callAgainAfterS?, docsForHuman? }
//       { outcome: "done", env, changed }.
export type OutcomeKind = "sign_in_again" | "wait_until" | "retry" | "show_upgrade" | "buy_credits" | "already_taken" | "treat_as_absent" | "show_message" | "developer_fault" | "temporarily_unavailable" | "unknown";

/** The one key an answer's parts ride under. No door's body may use it. */
export const ANSWER_PARTS_KEY = "answerParts";

/** The side an answer is about. */
export const ANSWER_ENVS = ["development", "live"] as const;
export type AnswerEnv = (typeof ANSWER_ENVS)[number];

/** Who acts on a next: whoever made the call, or the app's founder. */
export const NEXT_WHO = ["caller", "founder"] as const;
export type NextWho = (typeof NEXT_WHO)[number];
/** Where the action is done, when there is a where: a link to open, or a place to go. At most one. */
export type NextWhere = { readonly link: string; readonly place?: never } | { readonly place: string; readonly link?: never } | { readonly link?: never; readonly place?: never };
/** The road a caller's next takes, when it is the app file's: edit app.gemmein.json, then apply. */
export const NEXT_VIA = ["app_file"] as const;
export type NextVia = (typeof NEXT_VIA)[number];
/** A next, authored once at its site: who acts, the action, where, and (a caller's only) its road. */
export type NextData = ({ readonly who: "caller"; readonly via?: NextVia } | { readonly who: "founder"; readonly via?: never }) & { readonly action: string } & NextWhere;

/** Who wrote a refusal's next, as the wire marks it: "door", the door's own data. No mark: not the door's. */
export const NEXT_FROM = ["door"] as const;
export type NextFrom = (typeof NEXT_FROM)[number];

/** The audience a renderer renders for. It names itself; nothing guesses it. */
export const RENDER_AUDIENCES = ["ai", "cli", "dashboard"] as const;
export type RenderAudience = (typeof RENDER_AUDIENCES)[number];

/** The handle a waiting answer is followed by (live_action_status, the approval page). */
export type WaitingRef = { readonly kind: "approval" | "step"; readonly id: string };

/** The door's own keys, never a part. */
export type AnswerData = Readonly<Record<string, unknown>>;

export type RefusedView = {
  readonly outcome: "refused";
  /** The HTTP status: present exactly when the answer crossed HTTP (absent for one made inside the engine). */
  readonly status?: number;
  readonly code: string;
  readonly kind: OutcomeKind;
  readonly message: string;
  /** Absent only when the answer, as sent to this caller, names none. */
  readonly next?: NextData;
  /** The error table's row for the code. */
  readonly docs?: string;
  readonly env?: AnswerEnv;
  /** A page for a person to read (a provider's own help page), never the error table. */
  readonly docsForHuman?: string;
  readonly data: AnswerData;
};
export type WaitingView = {
  readonly outcome: "waiting";
  /** The HTTP status: present exactly when the answer crossed HTTP. */
  readonly status?: number;
  readonly env: AnswerEnv;
  readonly next: NextData;
  readonly ref?: WaitingRef;
  /** Seconds before calling again is useful. */
  readonly callAgainAfterS?: number;
  readonly docsForHuman?: string;
  readonly data: AnswerData;
};
export type DoneView = { readonly outcome: "done"; /** Present exactly when the answer crossed HTTP. */ readonly status?: number; readonly env: AnswerEnv; readonly changed: string; readonly data: AnswerData };
export type AnswerView = RefusedView | WaitingView | DoneView;

/** A next in words, for one audience: the sentence, and the link or place it
 *  points to (the dashboard shows a link as a button; the AI's and the CLI's
 *  sentence carries it). */
export type ComposedNext = { readonly text: string; readonly link?: string; readonly place?: string };

const where = (n: NextData): string => (n.link ? ` ${n.link}` : n.place ? ` (${n.place})` : "");
// THE RULE OF WHO, VIA AND THE WORDS.
// `who` says who CAN do it: "caller" (whoever made the call — the AI, the
// CLI's user, or the founder at the dashboard's own screen) or "founder" (the
// app's human, when the caller can't). `via: "app_file"` says the ONLY road is
// an edit of app.gemmein.json and an apply. Each renderer words a next by its
// cell in one grid, NEXT_WORDINGS — every cell decided, none composed by
// default (tests/security/answerType.test.ts asserts each cell's words):
//   · the PLAIN action wherever the reader can do it themselves: the AI and
//     the CLI, the caller acting, with or without via; the dashboard, the
//     caller acting with no via (the founder at the screen is the caller);
//   · "Your human must: <action> — tell them, then call again." ONLY for the
//     AI and the CLI when the founder acts;
//   · the dashboard when the founder acts: the action, the link beside it (a
//     button or a link);
//   · the dashboard, the caller acting via the app file: "Ask your AI to:
//     <action>" — the screen can't edit the file. A `via` row's action names
//     the edit and the apply once, so every cell reads its road once;
//   · a wait on a system (the caller's next of a waiting answer): the AI,
//     "<action>; call again in <seconds> seconds or later."; the CLI, a
//     person at a terminal, "<action>; check again in <seconds> seconds or
//     later."; the dashboard, the action (its screen looks again itself).
/** The cells of the grid: audience × who × via (a founder's next takes no via), and a caller's wait (a wait on a system). */
export type NextCell = `${RenderAudience}/caller/${"none" | NextVia}` | `${RenderAudience}/founder/none` | `${RenderAudience}/caller/waiting`;
const sentence = (next: NextData): string => `${next.action.trim().replace(/\.$/, "")}${where(next)}`;
const plainSentence = (next: NextData): string => `${sentence(next)}.`;
const bareAction = (next: NextData): string => next.action.trim();
const humanMust = (next: NextData): string => `Your human must: ${sentence(next)} — tell them, then call again.`;
const askYourAi = (next: NextData): string => `Ask your AI to: ${next.action.trim()}`;
/** A wait's seconds in words, singular or plural: "1 second", "42 seconds". */
export const secondsWords = (n: number): string => `${n} second${n === 1 ? "" : "s"}`;
const callAgainLater = (next: NextData, after?: number): string => `${sentence(next)}; call again${after ? ` in ${secondsWords(after)} or later` : ""}.`;
const checkAgainLater = (next: NextData, after?: number): string => `${sentence(next)}; check again${after ? ` in ${secondsWords(after)} or later` : ""}.`;
/** THE GRID: one wording per cell, no default. A waiting cell takes the wait's seconds before calling again. */
export const NEXT_WORDINGS: Readonly<Record<NextCell, (next: NextData, after?: number) => string>> = Object.freeze({
  "ai/caller/none": plainSentence,
  "ai/caller/app_file": plainSentence,
  "ai/founder/none": humanMust,
  "cli/caller/none": plainSentence,
  "cli/caller/app_file": plainSentence,
  "cli/founder/none": humanMust,
  "dashboard/caller/none": bareAction,
  "dashboard/caller/app_file": askYourAi,
  "dashboard/founder/none": bareAction,
  // a wait on a system: the AI calls again, a person at the CLI checks again (the dashboard's screen looks again itself)
  "ai/caller/waiting": callAgainLater,
  "cli/caller/waiting": checkAgainLater,
  "dashboard/caller/waiting": bareAction,
});
/** The cell a next falls in, for an audience; `of`: the waiting answer it is the next of, when it is one
 *  (a caller's next of a wait is a wait on a system). Read from the answer, never passed as a flag. */
export const nextCellOf = (next: NextData, audience: RenderAudience, of?: WaitingView): NextCell =>
  (of && next.who === "caller" ? `${audience}/caller/waiting` : `${audience}/${next.who}/${next.who === "caller" && next.via ? next.via : "none"}`) as NextCell;

/** THE ONE WORDING of a next, for one audience, from its cell of the grid. The
 *  dashboard's text carries no link (it shows the link beside it); the AI's and
 *  the CLI's sentence carries it. A cell nobody decided throws. */
export function composeNext(next: NextData, audience: RenderAudience, of?: WaitingView): ComposedNext {
  const cell = nextCellOf(next, audience, of);
  const words = Object.prototype.hasOwnProperty.call(NEXT_WORDINGS, cell) ? NEXT_WORDINGS[cell] : undefined;
  if (!words) throw new Error(`composeNext: no wording decided for ${cell}`);
  const at = { ...(next.link ? { link: next.link } : {}), ...(next.place ? { place: next.place } : {}) };
  // a waiting cell's seconds are the answer's own
  return { text: words(next, of?.callAgainAfterS), ...at };
}

const str = (v: unknown): string | null => (typeof v === "string" && v.trim() ? v : null);
const oneOf = <T extends string>(list: readonly T[], v: unknown): T | null => (typeof v === "string" && (list as readonly string[]).includes(v) ? (v as T) : null);
const without = (b: Record<string, unknown>, keys: ReadonlySet<string>): AnswerData => Object.fromEntries(Object.entries(b).filter(([k]) => !keys.has(k)));
const REFUSAL_WIRE = new Set(["code", "kind", "message", "do", "docs", ANSWER_PARTS_KEY]);
const SUCCESS_WIRE = new Set([ANSWER_PARTS_KEY]);

/** A next as the wire carries it, or null. */
export function readNext(v: unknown): NextData | null {
  if (!v || typeof v !== "object" || Array.isArray(v)) return null;
  const n = v as Record<string, unknown>;
  const who = oneOf(NEXT_WHO, n.who), action = str(n.action), link = str(n.link), place = str(n.place), via = oneOf(NEXT_VIA, n.via);
  if (!who || !action || (link && place) || (via && who !== "caller")) return null;
  const at = link ? { link } : place ? { place } : {};
  return who === "caller" ? { who, action, ...(via ? { via } : {}), ...at } : { who, action, ...at };
}

const refusedPartsOfWire = (body: unknown): Record<string, unknown> | null => {
  const raw = body && typeof body === "object" && !Array.isArray(body) ? (body as Record<string, unknown>)[ANSWER_PARTS_KEY] : null;
  const parts = raw && typeof raw === "object" && !Array.isArray(raw) ? (raw as Record<string, unknown>) : null;
  return parts?.outcome === "refused" ? parts : null;
};
/** A refusal's next as its door wrote it, read off the wire: its parts' next when they carry the mark
 *  `nextFrom: "door"`, else null. The source is the mark alone; a next's words are never compared. */
export function doorNextOfWire(body: unknown): NextData | null {
  const parts = refusedPartsOfWire(body);
  return parts && oneOf(NEXT_FROM, parts.nextFrom) === "door" ? readNext(parts.next) : null;
}
export const refusalLine = (message: string, next: NextData): string => `${message} ${plainSentence(next)}`;
/** The name an unknown-name refusal looked up and didn't find, read off the wire's parts, or null. */
export function askedOfWire(body: unknown): string | null {
  const asked = refusedPartsOfWire(body)?.asked;
  return typeof asked === "string" ? asked : null;
}

/** An answer read off its wire (the CLI, the SDK, the connector's own call
 *  over loopback; in the engine, errorDocs.ts viewOfAnswer writes the wire
 *  first), or null for a body that is none of the three: a success no
 *  constructor built, or a refusal with no code. A refusal whose site gave no
 *  next as data (one still on the marker) has the wire's own `do` as its next,
 *  the caller's to do. */
export function readAnswer(status: number | null, body: unknown): AnswerView | null {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  const b = body as Record<string, unknown>;
  const raw = b[ANSWER_PARTS_KEY];
  const parts = raw && typeof raw === "object" && !Array.isArray(raw) ? (raw as Record<string, unknown>) : null;
  // a waiting or done answer: by its parts, with a 2xx status when it crossed HTTP, none when it didn't
  const success = parts && (parts.outcome === "waiting" || parts.outcome === "done") && (status === null || status < 400);
  if (!success && (status === null || status >= 400)) {
    const code = str(b.code);
    if (!code) return null;
    const legacy = str(b.do);
    const next = readNext(parts?.next) ?? (legacy ? { who: "caller" as const, action: legacy } : null);
    const docs = str(b.docs), env = oneOf(ANSWER_ENVS, parts?.env), human = str(parts?.docsForHuman);
    return {
      outcome: "refused", ...(status === null ? {} : { status }), code,
      // the wire always carries both (withErrorWords); an older engine's answer may not
      kind: (str(b.kind) ?? "unknown") as OutcomeKind,
      message: str(b.message) ?? (status === null ? code : `status ${status}`),
      ...(next ? { next } : {}), ...(docs ? { docs } : {}), ...(env ? { env } : {}), ...(human ? { docsForHuman: human } : {}),
      data: without(b, REFUSAL_WIRE),
    };
  }
  if (!parts || !success) return null;
  const env = oneOf(ANSWER_ENVS, parts.env);
  const st = status === null ? {} : { status };
  if (!env) return null;
  const data = without(b, SUCCESS_WIRE);
  if (parts.outcome === "done") {
    const changed = str(parts.changed);
    return changed ? { outcome: "done", ...st, env, changed, data } : null;
  }
  if (parts.outcome !== "waiting") return null;
  const next = readNext(parts.next);
  if (!next) return null;
  const r = parts.ref as { kind?: unknown; id?: unknown } | undefined;
  const ref: WaitingRef | null = r && (r.kind === "approval" || r.kind === "step") && str(r.id) ? { kind: r.kind, id: String(r.id) } : null;
  const after = typeof parts.callAgainAfterS === "number" && Number.isInteger(parts.callAgainAfterS) && parts.callAgainAfterS > 0 ? parts.callAgainAfterS : null;
  const human = str(parts.docsForHuman);
  return { outcome: "waiting", ...st, env, next, ...(ref ? { ref } : {}), ...(after !== null ? { callAgainAfterS: after } : {}), ...(human ? { docsForHuman: human } : {}), data };
}
