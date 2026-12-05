// THE LOCAL SERVER'S ONE TOOL. `npx -y @gemmein/mcp` carries exactly
// `guide`, with no account and nothing read from the network: the guide,
// from this package's own sources (its bundled copy of the guide and the
// generated topics) — the same handler the hosted connector's guide runs
// (tools.ts callTool, door "guide.topic").
// Its definition is the facade's own (generated into stdioGuide.generated.ts
// word for word), and its answer is shaped
// exactly as the hosted connector shapes a guide call — format and ok on
// top, an error's kind, code, message and do — so a stdio answer equals the
// hosted one, byte for byte. This package imports nothing but Node, its own
// files and its one npm dependency (the guide is bundled in src/guide/).
// The offline check of app.gemmein.json is the CLI's: `npx gemmein check`.
// Every other tool name answers one line: connect the hosted connector.

import { ERROR_KINDS, GUIDE_TOOL, TOOL_FORMAT, TOOL_FORMATS } from "./stdioGuide.generated.ts";
import { callTool, scOrText, type ServedTools, type ToolAnswer, type ToolDefinition, type ToolHost } from "./tools.ts";

type Json = Record<string, unknown>;

/** The local server's tools, in listing order. */
export const STDIO_TOOL_NAMES = ["guide"] as const;

/** Their definitions: the facade's own, generated from the table. */
export const STDIO_TOOLS: readonly ToolDefinition[] = [GUIDE_TOOL];

/** Where every other Gemmein tool is. */
export const HOSTED_CONNECTOR_URL = "https://api.gemmein.com/mcp";
/** Where the offline check of app.gemmein.json is. */
export const CHECK_COMMAND = "npx gemmein check";

/** The initialize instructions: what the tool is, and where the rest are. */
export const STDIO_INSTRUCTIONS = [
  "Gemmein is the go-live system for AI-built web apps: passwordless auth, records under eight safety rules, Stripe-run subscriptions and one-off digital products.",
  "This local server has one tool, with no account and nothing read from the network: guide (how Gemmein works, the rules, the error kinds, the SDK reference and what changed; with a goal, the calls to make, in order).",
  `To check app.gemmein.json with no account, run \`${CHECK_COMMAND}\` in the project.`,
  `Every other Gemmein tool — reading and changing the app in Development and on Live — is on the hosted connector at ${HOSTED_CONNECTOR_URL}: connect it in your AI app and sign in.`,
  "Every answer carries format and ok; an error carries kind (act on it), code, message and do.",
].join(" ");

const kindOf = (code: string): string => ERROR_KINDS[code]?.kind ?? "unknown";

/** A tool name this server doesn't carry: one line, in the CLI's retired shape. */
export function notOnStdio(name: string): ToolAnswer {
  const shown = /^[A-Za-z0-9_.-]{1,64}$/.test(name) ? name : "that tool";
  // the offline check is the CLI's
  const doNext = name === "plan_read" ? `run \`${CHECK_COMMAND}\` in the project` : `connect the hosted connector at ${HOSTED_CONNECTOR_URL} and sign in`;
  const line = `\`${shown}\` is retired from the local server — ${doNext}.`;
  return { content: [{ type: "text", text: line }], isError: true, structuredContent: { format: TOOL_FORMAT, ok: false, kind: kindOf("client_outdated"), code: "client_outdated", message: line, do: doNext } };
}

/** The local server reads nothing from the network: the guide's dashboard
 *  read never leaves the process, so the guide ends with the section's address. */
export const offlineFetch = (): Promise<Response> => Promise.reject(new Error("the local server reads nothing from the network"));

/** A refusal in the hosted connector's shape, its outcome named as the hosted renderer names it. */
function errorOf(code: string, happened: string, doNext: string): ToolAnswer {
  const d = doNext || ERROR_KINDS[code]?.do || "";
  return { content: [{ type: "text", text: d ? `${happened} ${d}` : happened }], isError: true, structuredContent: { format: TOOL_FORMAT, ok: false, outcome: "refused", kind: kindOf(code), code, message: happened, do: d } };
}

/** A door's answer in the one shape (the hosted connector's shaped): format
 *  and ok on top; an error's kind, code, message and do. */
function shaped(a: ToolAnswer): ToolAnswer {
  if (!a.isError) {
    const sc = scOrText(a); // an answer with nothing structured of its own carries its text in its structured part too
    return { ...a, structuredContent: { format: TOOL_FORMAT, ok: true, ...sc } };
  }
  const sc = (a.structuredContent ?? {}) as Json;
  const text = a.content.map((c) => ("text" in c ? c.text : "")).join("\n");
  const code = typeof sc.code === "string" && sc.code ? sc.code : "refused";
  const d = typeof sc.do === "string" && sc.do.trim() ? sc.do : (ERROR_KINDS[code]?.do ?? "");
  return { ...a, structuredContent: { ...sc, format: TOOL_FORMAT, ok: false, kind: kindOf(code), code, message: text, do: d } };
}

/** The guide call, as the hosted connector carries it: the format and env
 *  checked first (the one request's own refusals), then the guide's door
 *  (the guide acts on the app as a whole: any other field goes to it). */
export async function guideAnswer(host: ToolHost, args: Json): Promise<ToolAnswer> {
  const { format, env, ...fields } = args;
  if (format !== undefined && !TOOL_FORMATS.includes(Number(format))) {
    return errorOf("client_outdated", `This call uses format ${String(format).slice(0, 12)}; this Gemmein answers format ${TOOL_FORMATS.join(" to ")}. Nothing was done.`, "Reconnect Gemmein in the AI app to get the current tools, then make the call again.");
  }
  if (env !== undefined && env !== "development" && env !== "live") {
    return errorOf("invalid_input", `env is "development" or "live"; this call sent ${JSON.stringify(env).slice(0, 40)}. Nothing was done.`, "Send env \"development\" (or leave it out) or \"live\".");
  }
  return shaped(await callTool(host, "guide.topic", fields));
}

/** The local server's tool and its one handler. */
export function stdioServe(host: ToolHost): ServedTools {
  return {
    tools: STDIO_TOOLS,
    instructions: STDIO_INSTRUCTIONS,
    call: async (name, args) => (name === "guide" ? guideAnswer(host, args) : notOnStdio(name)),
  };
}
