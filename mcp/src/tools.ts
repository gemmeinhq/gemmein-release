// The Gemmein guide and integration check — ONE set of handlers, keyed by
// the door ids the connector's rows carry (its own ROUTES table), served
// two ways:
//
//   stdio  (index.ts, stdio.ts)     `npx -y @gemmein/mcp` on the builder's machine:
//                                    `guide` and `read_plan`, offline
//   HTTP   (the hosted connector)   https://api.gemmein.com/mcp and /mcp/core
//
// Both build their server with createGemmeinServer() below and answer the
// guide through callTool(host, "guide.topic", …), so the guide cannot say
// different things on the two doors. The host hands in what differs by
// where the server runs: how the packaged docs are read, the guide's one
// read of the dashboard section (the local server reads nothing from the
// network), and — hosted only — the SDK and the API check_integration is
// pinned to.
//
// Every door here is read-only but check_integration, which runs the
// public-key boundary checks against the caller's app: it writes nothing
// while the boundaries hold (an anonymous test write that succeeds is the
// failure it reports).
//
// Nothing here imports @gemmein/sdk at run time: the host passes the one SDK
// function check_integration needs (the hosted API carries the SDK source,
// not its build).

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { type FetchLike } from "./dashboard.ts";
import { GUIDE_ANSWER_MAX_WORDS, NO_LONGER_TRUE_PART, answerOfPart, changesPartsOf, changesWholeOf, errorsNamed, errorsPartsOf, errorsWholeText, overviewOf, partsOf, pickAnswer, referenceNamed, referencePartsOf, releaseOfPart, sectionsOf, toolTopicPartsOf, topicsForGoal, wordsOf, type ChangesSource, type ErrorsSource, type Named, type Part, type Split } from "./guideSections.ts";
import { ERROR_ROWS, KIND_ROWS } from "./errorWords.generated.ts";
import { APP_ONLY_REFUSED_SETTINGS, RULE_ACCESS_SENTENCES, RULE_SENTENCE, RULE_USE_FOR } from "./ruleSentences.generated.ts";
import { TOOL_TOPICS } from "./guideTools.generated.ts";
// T3D-5: the guide's topics live in guideTopics.ts (no MCP SDK there), so the CLI answers from the same code
import { CHANGES_SOURCE, ERRORS_SOURCE, RULES, RULES_FOOTER, answerTopic, errText, guideTopicNames, guideTopicOf, text, type GuideTopic, type TopicArgs } from "./guideTopics.ts";

/** The integration check's own verdict: a result, not a refusal — an error answer when a check failed. */
const checksFailed = (failed: number): { isError?: true } => (failed > 0 ? { isError: true } : {});
export { CHANGES_SOURCE, ERRORS_SOURCE, answerTopic, guideTopicNames, guideTopicOf, type GuideTopic, type TopicArgs };

/** The files the packaged @gemmein/sdk carries that the guide reads: the
 *  core (llms.txt), the whole guide (llms-full.txt: the core, then each
 *  section after its topic line), the SDK reference and the harness. */
export type DocName = "llms.txt" | "llms-full.txt" | "REFERENCE.md" | "reaffirm.mjs";

/** The SDK entry point check_integration drives — structural, so this file
 *  never needs the SDK's types or build. */
type SdkRecord = { id: string; data: unknown };
type SdkCollection = {
  list(): Promise<{ records: SdkRecord[] }>;
  create(data: Record<string, unknown>): Promise<SdkRecord>;
};
type SdkClient = { collection(name: string): SdkCollection };
export type GemmeinSdk = {
  gemmein(publicKey: string, options?: { apiUrl?: string; fetch?: typeof fetch }): SdkClient;
};

/** A tool exactly as a ListTools call states it. */
export type ToolDefinition = {
  name: string;
  title: string;
  description: string;
  annotations: Record<string, unknown>;
  inputSchema: Record<string, unknown>;
};
export type ToolAnswer = {
  /** text, and (a site test's result) a screenshot as an MCP image block */
  content: Array<{ type: "text"; text: string } | { type: "image"; data: string; mimeType: string }>;
  structuredContent?: Record<string, unknown>;
  isError?: boolean;
};

/** A non-error answer's structured fields: the door's own, or — when it has
 *  none of its own (`format`/`ok` don't count — every guide door among them) —
 *  its content's text, so an AI app that reads only structuredContent still
 *  sees the answer. Both servers this package's tools run behind shape their
 *  ok answers through this. */
export function scOrText(a: ToolAnswer): Record<string, unknown> {
  const sc = (a.structuredContent ?? {}) as Record<string, unknown>;
  const ownFields = Object.keys(sc).some((k) => k !== "format" && k !== "ok");
  return ownFields ? sc : { ...sc, text: a.content.map((c) => ("text" in c ? c.text : "")).join("\n") };
}

export type ToolHost = {
  /** The server's version in the initialize answer (@gemmein/mcp's own). */
  version: string;
  /** Reads one of the packaged docs. */
  docs(name: DocName): string;
  /** Loads the SDK for check_integration, only when it runs. */
  sdk(): Promise<GemmeinSdk>;
  /** The guide's one GET of the dashboard section (tests hand a stub; the
   *  local server hands one that never reaches the network, so its guide
   *  ends with the section's address). Default: global fetch. */
  fetchImpl?: FetchLike;
  /** HOSTED: check_integration checks the API this server runs in and no
   *  other — an apiUrl the caller names is refused unless it is that API's
   *  own public address (`label`); the hosted server never fetches an address
   *  a caller chooses. `url` is how it reaches itself. Absent: the caller's
   *  apiUrl, else production. */
  pinnedApi?: { url: string; label: string; fetch?: typeof fetch };
  /** Not read: check_integration is always the public-key form, and its
   *  isolation note always points at prove_app. */
  connectorProof?: boolean;
};

/** THE TOOLS A SERVER LISTS: generated (the five, the facade, or stdio's
 *  two) — the server lists exactly these and every call goes to `call`. */
export type ServedTools = {
  tools: readonly ToolDefinition[];
  call(name: string, args: Record<string, unknown>): Promise<ToolAnswer>;
  /** The initialize instructions, whole. */
  instructions: string;
};

// ── search over the two docs ───────────────────────────────────────────────
function searchDocs(docs: ToolHost["docs"], query: string): string {
  const q = query.toLowerCase().trim();
  const terms = q.split(/\s+/).filter(Boolean);
  if (!terms.length) return "Empty query.";
  const files: Array<[string, string]> = [
    ["the core (guide with no topic)", docs("llms.txt")],
    ["the reference (guide {topic: \"reference\"})", docs("REFERENCE.md")],
  ];
  // the AI is pointed to guide parts by name, never to a docs page: no
  // docs-site hits here.
  const blocks: string[] = [];
  for (const [label, text] of files) {
    const lines = text.split("\n");
    const hits: number[] = [];
    lines.forEach((line, i) => {
      const l = line.toLowerCase();
      if (l.includes(q) || terms.every((t) => l.includes(t))) hits.push(i);
    });
    // merge hits into windows of ±3 lines
    let win: [number, number] | null = null;
    const windows: Array<[number, number]> = [];
    for (const h of hits) {
      const lo = Math.max(0, h - 3);
      const hi = Math.min(lines.length - 1, h + 3);
      if (win && lo <= win[1] + 1) win[1] = hi;
      else windows.push((win = [lo, hi]));
    }
    for (const [lo, hi] of windows.slice(0, 6)) {
      blocks.push(`── ${label}, lines ${lo + 1}-${hi + 1} ──\n` + lines.slice(lo, hi + 1).join("\n"));
    }
    if (windows.length > 6) blocks.push(`… ${windows.length - 6} more match block(s) in ${label} — narrow the query.`);
  }
  if (!blocks.length) return `No matches for "${query}". Try a term from the contract vocabulary (rule names, error codes, method names) — or call guide with no topic for the core, or with topic "reference" for the reference's parts.`;
  // one answer is at most GUIDE_ANSWER_MAX_WORDS: a query that matches nearly
  // every line is cut there, never the core and the reference whole
  const MORE = "… more matches — narrow the query, or ask a topic's part by name.";
  const out: string[] = [];
  let used = 0;
  for (const b of blocks) {
    const w = wordsOf(b);
    if (used + w <= GUIDE_ANSWER_MAX_WORDS) { out.push(b); used += w; continue; }
    const kept: string[] = [];
    for (const line of b.split("\n")) { const lw = wordsOf(line); if (used + lw > GUIDE_ANSWER_MAX_WORDS - wordsOf(MORE)) break; kept.push(line); used += lw; }
    if (kept.length > 1) out.push(kept.join("\n"));
    out.push(MORE);
    break;
  }
  return out.join("\n\n");
}

// ── check_integration — the reaffirm boundary checks, public key only ──────
type Check = { label: string; pass: boolean; detail?: string };

type IntegrationInput = {
  publicKey: string;
  privateCollection: string;
  publicCollection?: string;
  apiUrl?: string;
  timeoutMs?: number;
  /** HOSTED only (never from a caller's arguments): the fetch the SDK uses. */
  fetchImpl?: typeof fetch;
};

/** The note every run carries: who proves cross-user isolation. */
const ISOLATION_NOTE =
  "Tier B (cross-user isolation) skipped — from this connector, call app_prove instead: it proves one user can't read another's private records as the app's test members, server-side, with no key in the chat (never paste a secret key here). Dev and live enforce the same rules, so isolation proven in dev holds in live.";

async function runIntegrationChecks(sdk: GemmeinSdk, input: IntegrationInput) {
  const checks: Check[] = [];
  const notes: string[] = [];
  const opts = { ...(input.apiUrl ? { apiUrl: input.apiUrl } : {}), ...(input.fetchImpl ? { fetch: input.fetchImpl } : {}) };
  const push = (label: string, pass: boolean, detail?: string) =>
    checks.push({ label, pass, ...(detail ? { detail } : {}) });

  const refuse = async (label: string, code: string, fn: () => Promise<unknown>) => {
    try {
      await fn();
      push(label, false, `expected error "${code}" but the call succeeded — the boundary is OPEN`);
    } catch (e: unknown) {
      const got = (e as { code?: string }).code ?? (e as Error).message;
      push(label, got === code, got === code ? undefined : `expected "${code}", got "${got}"`);
    }
  };

  const g = sdk.gemmein(input.publicKey, opts);

  // Anonymous + shape. Safe against any environment, live included.
  try {
    g.collection(input.privateCollection);
    push(`collection name "${input.privateCollection}" is valid`, true);
  } catch (e: unknown) {
    push(`collection name "${input.privateCollection}" is valid`, false, (e as Error).message);
    return { checks, notes }; // nothing downstream can run
  }
  await refuse(`anonymous CANNOT read the "${input.privateCollection}" collection`, "denied", () =>
    g.collection(input.privateCollection).list());
  await refuse(`anonymous CANNOT write the "${input.privateCollection}" collection`, "denied", () =>
    g.collection(input.privateCollection).create({ probe: "x" }));

  if (input.publicCollection) {
    try {
      const open = await g.collection(input.publicCollection).list();
      push(`"${input.publicCollection}" is anonymously readable (as its rule intends)`, true);
      notes.push(
        `"${input.publicCollection}" is public by rule — ${open.records.length} record(s) visible to ANYONE. Never put secrets or personal data in it.`,
      );
    } catch (e: unknown) {
      push(`"${input.publicCollection}" is anonymously readable (as its rule intends)`, false,
        `got "${(e as { code?: string }).code ?? (e as Error).message}" — is its rule really community/public_read?`);
    }
  }
  notes.push(ISOLATION_NOTE);
  return { checks, notes };
}

/** check_integration takes the app's public key only: no tool asks the model
 *  for a secret (a requirement of the ChatGPT app store's review process).
 *  That one person can't read another's records is prove_app's to show, as
 *  the app's test members, on the server. */
export const CONNECTOR_NO_KEY = "integration_check takes no secret key here — a key never passes through a chat. It checks with the app's public pk_ key; app_prove proves one user can't read another's records, as the app's test members, on the server.";

/** One door, answered — the whole switch both servers run. A guide door's
 *  answer names guide parts, never a docs page: every source it reads (the
 *  core, the guide parts, the reference, the error words, the feed's AI copy)
 *  is written with none, so it is served as written. */
export async function callTool(host: ToolHost, name: string, args: Record<string, unknown>): Promise<ToolAnswer> {
  try {
    switch (name) {
      // THE GUIDE, ONE TOOL: a topic, an error code, a rule
      // or a goal in; the answer from the packaged, generated sources. Each
      // topic reads the same source its own reader always did.
      case "guide.topic": {
        const a = args as { topic?: unknown; name?: unknown; since?: unknown; query?: unknown; goal?: unknown; all?: unknown };
        for (const k of ["topic", "name", "since", "query", "goal"] as const) if (a[k] !== undefined && typeof a[k] !== "string") return errText(`${k} must be a string.`);
        if (a.all !== undefined && typeof a.all !== "boolean") return errText("all must be true or false.");
        const topic = typeof a.topic === "string" ? a.topic.trim().toLowerCase() : "";
        const named = typeof a.name === "string" && a.name.trim() ? a.name.trim() : undefined;
        if (typeof a.goal === "string" && a.goal.trim()) return callTool(host, "guide", { topic: a.goal });
        if (typeof a.query === "string" && a.query.trim() && !topic) return callTool(host, "guide.search", { query: a.query });
        // every topic, one way: no name, its opening and its parts; a name, that one part; all: true, as no name
        const entry = topic ? guideTopicOf(host, topic) : null;
        if (entry) return answerTopic(topic, entry, { ...(named ? { name: named } : {}), all: a.all === true, ...(typeof a.since === "string" ? { since: a.since } : {}) });
        return callTool(host, "guide", topic ? { topic } : {});
      }
      case "guide": {
        const topic = (args as { topic?: unknown }).topic;
        if (topic !== undefined && typeof topic !== "string") return errText("topic must be a string, like \"refund a payment\".");
        if (typeof topic === "string" && topic.trim()) {
          const core = host.docs("llms.txt");
          const ours = topicsForGoal(core, topic).slice(0, 6);
          const guidePart = ours.length
            ? `The guide's sections for "${topic}" — call guide with each topic, the first first:\n\n${ours.map((e) => `- \`${e.topic}\` — ${e.line}`).join("\n")}`
            : "";
          // guide parts by name only — never a docs page's address
          return text(guidePart
            ? [guidePart, "The core (the ladder, the five tools, the kinds and the index): call guide with no topic."].join("\n\n")
            : `No section matches "${topic}". The index of every section is in the core: call guide with no topic.`);
        }
        return text(host.docs("llms.txt").trimEnd() + "\n");
      }
      // The guide's other doors answer as the topic does (one handler: answerTopic).
      case "guide.changes": {
        const { since, name: release, all } = args as { since?: unknown; name?: unknown; all?: unknown };
        if (since !== undefined && typeof since !== "string") return errText("since must be a Gemmein version string, like \"0.22.1\".");
        return answerTopic("changes", guideTopicOf(host, "changes")!, { ...(typeof release === "string" && release.trim() ? { name: release.trim() } : {}), all: all === true, ...(since === undefined ? {} : { since }) });
      }
      case "guide.reference": {
        const { topic, all } = args as { topic?: unknown; all?: unknown };
        return answerTopic("reference", guideTopicOf(host, "reference")!, { ...(typeof topic === "string" && topic.trim() ? { name: topic.trim() } : {}), all: all === true });
      }
      case "guide.search":
        return text(searchDocs(host.docs, String((args as { query?: string }).query ?? "")));
      case "guide.rules": {
        const rule = (args as { rule?: unknown }).rule;
        return answerTopic("rules", guideTopicOf(host, "rules")!, { ...(typeof rule === "string" && rule ? { name: rule } : {}), all: false });
      }
      case "guide.errors": {
        // THE FIELDS WHERE THE ERROR IS MET: the same
        // rows an app's error body is built from (errorWords.generated.ts,
        // from its generator): per status, the code's kind,
        // what happened and what to do — the code's own, else its kind's.
        const { code, all } = args as { code?: unknown; all?: unknown };
        return answerTopic("errors", guideTopicOf(host, "errors")!, { ...(typeof code === "string" && code ? { name: code } : {}), all: all === true });
      }
      case "guide.reaffirm":
        return answerTopic("reaffirm", guideTopicOf(host, "reaffirm")!, { all: true });
      case "check_integration": {
        const { fetchImpl: _never, ...input } = args as IntegrationInput & { secretKey?: unknown; testUsers?: unknown }; // a fetch is the host's, never an argument
        if (input.secretKey !== undefined || input.testUsers !== undefined) return errText(CONNECTOR_NO_KEY);
        if (typeof input.publicKey !== "string" || !input.publicKey.startsWith("pk_")) {
          return errText("publicKey must be the app's public pk_ key (never an sk_ secret).");
        }
        // A wrong field name (e.g. "collection") leaves privateCollection
        // undefined; the check must not run anyway against a collection
        // literally named "undefined" — refused by name instead.
        if (typeof input.privateCollection !== "string" || !input.privateCollection) {
          return errText("privateCollection is required: the private collection's name to check anonymous access against.");
        }
        const pinned = host.pinnedApi;
        if (pinned && input.apiUrl !== undefined && String(input.apiUrl).replace(/\/+$/, "") !== pinned.label) {
          return errText(`apiUrl can't be set here: this server checks the Gemmein API it runs on (${pinned.label}) and no other address. Leave apiUrl out.`);
        }
        // HOSTED: the wait is the server's, so its budget is capped at 30 s.
        const timeoutMs = pinned ? Math.min(Math.max(Number(input.timeoutMs) || 30_000, 1_000), 30_000) : input.timeoutMs ?? 30_000;
        const { secretKey: _k, testUsers: _u, ...checked } = input;
        const run = runIntegrationChecks(await host.sdk(), pinned ? { ...checked, apiUrl: pinned.url, ...(pinned.fetch ? { fetchImpl: pinned.fetch } : {}) } : checked);
        const timeout = new Promise<never>((_, rej) =>
          setTimeout(() => rej(new Error(`integration_check timed out after ${timeoutMs}ms — is the API reachable?`)), timeoutMs).unref?.());
        const { checks, notes } = await Promise.race([run, timeout]);
        const failed = checks.filter((c) => !c.pass);
        const lines = checks.map((c) => `${c.pass ? "✓" : "✗"} ${c.label}${c.detail ? ` — ${c.detail}` : ""}`);
        const verdict = failed.length
          ? `${failed.length} boundary check(s) FAILED — treat this as drift between the app's assumptions and its rules; fix before shipping.`
          : "All boundaries reaffirmed.";
        return {
          content: [{
            type: "text" as const,
            text: [lines.join("\n"), notes.map((n) => `ℹ ${n}`).join("\n"), verdict].filter(Boolean).join("\n\n"),
          }],
          structuredContent: { checks, notes, failedCount: failed.length, passed: failed.length === 0 },
          ...checksFailed(failed.length),
        };
      }
      default:
        return errText(`Unknown tool "${name}".`);
    }
  } catch (e: unknown) {
    const err = e as { code?: string; message?: string };
    return errText(`${name} failed: ${err.code ? `[${err.code}] ` : ""}${err.message ?? String(e)}`);
  }
}

/** The brand an AI app draws beside the connector (MCP Implementation.title
 *  and .icons, spec 2025-11-25): without them Claude.ai shows a placeholder.
 *  The images are the site's own brand assets. */
export const GEMMEIN_SERVER_TITLE = "Gemmein";
export const GEMMEIN_SERVER_ICONS = [
  { src: "https://gemmein.com/icon-512.png", mimeType: "image/png", sizes: ["512x512"] },
  { src: "https://gemmein.com/favicon.svg", mimeType: "image/svg+xml" },
];

/** Every hint spelled out, following a ChatGPT app directory scan: a
 *  read-only tool states destructiveHint false and idempotentHint true instead
 *  of leaving them to the spec's defaults (destructive true when omitted). The
 *  definitions stay as written; only the listing fills what a read implies. */
export function withExplicitHints<T extends { annotations?: Record<string, unknown> }>(tool: T): T {
  const a = tool.annotations;
  if (!a || a.readOnlyHint !== true) return tool;
  return { ...tool, annotations: { destructiveHint: false, idempotentHint: true, ...a } };
}

/** The MCP server both doors connect: stdio (index.ts) and HTTP (the hosted
 *  connector). It lists exactly the generated tools it is handed and sends
 *  every call to their `call`. One server per connection; nothing is shared
 *  between them. */
export function createGemmeinServer(host: Pick<ToolHost, "version"> & { serve: ServedTools }): Server {
  const server = new Server(
    { name: "gemmein", title: GEMMEIN_SERVER_TITLE, version: host.version, icons: GEMMEIN_SERVER_ICONS },
    { capabilities: { tools: {} }, instructions: host.serve.instructions },
  );
  const serve = host.serve;
  const listed = serve.tools.map(withExplicitHints);
  server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: listed as unknown as Array<{ name: string; inputSchema: { type: "object" } }> }));
  server.setRequestHandler(CallToolRequestSchema, async (req) => {
    const { name, arguments: args = {} } = req.params;
    return serve.call(name, args as Record<string, unknown>) as unknown as Promise<Record<string, unknown> & { content: [] }>;
  });
  return server;
}
