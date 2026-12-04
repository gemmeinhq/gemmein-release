# @gemmein/mcp

The [Gemmein](https://gemmein.com) MCP server for your editor: the whole
Gemmein guide as one tool, offline.

Gemmein is the backend for web and mobile apps: hosting, sign-in, protected data, payments, AI tools and a dashboard to run your customers.
One tool works without an account, and it is read-only. It opens no
connection: the guide, the rules, the error kinds, the SDK reference and
what changed all ship inside this package, which depends on nothing else
of Gemmein's.

## Setup

Claude Code:

```sh
claude mcp add gemmein -- npx -y @gemmein/mcp
```

Cursor / any MCP client (`mcpServers` config):

```json
{ "gemmein": { "command": "npx", "args": ["-y", "@gemmein/mcp"] } }
```

To check app.gemmein.json with no account, run `npx gemmein check` in the
project. Everything else — reading and changing the app in Development and
on Live — is on the hosted connector at `https://api.gemmein.com/mcp/core`
(MCP over Streamable HTTP, OAuth sign-in): add it in Claude, Lovable,
Replit, Bolt or v0 and connect once. ChatGPT's app uses
`https://api.gemmein.com/mcp`. Secret keys and files never pass through the
chat.

## Tools

- **`guide`** — the guide's core with no input: the ladder, the file at a
  glance, the five tools, the eleven error kinds and the index of every
  section. `topic` answers one section (`"relays"`, `"payments"`,
  `"file"`), `topic: "errors"` with `name` one error code, `topic: "rules"`
  with `name` one safety rule, `topic: "changes"` (with `since`) what changed
  in each release, `goal` the sections for what you want done, and `query`
  any words. Every other tool name answers one line: where that tool is.

## The companion SDK

Your app talks to Gemmein through [`@gemmein/sdk`](https://www.npmjs.com/package/@gemmein/sdk).
This server teaches your agent to use it correctly.

MIT © Gemmein Limited
