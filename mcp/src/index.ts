#!/usr/bin/env node
// @gemmein/mcp — the Gemmein MCP server over stdio (`npx -y @gemmein/mcp`).
//
// One tool, no account, nothing read from the network (stdio.ts): `guide`.
// The offline check of app.gemmein.json is the CLI's (`npx gemmein check`);
// every other Gemmein tool is on the hosted connector at
// https://api.gemmein.com/mcp. This entry only says how the local server
// reads its docs: from this package's own bundled copy (src/guide/, generated
// from the one source by its generator and held to it by the
// gate's --check), so it depends on nothing published.

import { createRequire } from "node:module";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { packagedFile } from "./dashboard.ts";
import { createGemmeinServer, type ToolHost } from "./tools.ts";
import { offlineFetch, stdioServe } from "./stdio.ts";

const require = createRequire(import.meta.url);

const host: ToolHost = {
  // The one version, read from package.json — a literal here drifted once.
  version: (require("../package.json") as { version: string }).version,
  docs: packagedFile,
  // check_integration is the hosted connector's: nothing here loads the SDK.
  sdk: () => Promise.reject(new Error("integration_check is on the hosted connector, not the local server")),
  fetchImpl: offlineFetch,
};

const server = createGemmeinServer({ version: host.version, serve: stdioServe(host) });

await server.connect(new StdioServerTransport());
