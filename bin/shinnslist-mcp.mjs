#!/usr/bin/env node

import { DEFAULT_BASE_URL, parseArgv, SERVER_INFO, startStdioServer } from "../src/server.mjs";

const opts = parseArgv(process.argv.slice(2));

if (opts.version) {
  process.stdout.write(`${SERVER_INFO.version}\n`);
  process.exit(0);
}

if (opts.help) {
  const lines = [
    `${SERVER_INFO.name} v${SERVER_INFO.version}`,
    "Official zero-dependency stdio-to-Streamable-HTTP MCP bridge for shinnslist.com (28 live US real estate tools).",
    "",
    "Usage:",
    "  npx -y github:shinnjr/shinnslist-mcp [--profile finder] [--api-key slk_...] [--base-url https://shinnslist.com]",
    "",
    "Direct Hosted HTTP MCP (zero install):",
    "  claude mcp add --transport http shinnslist https://shinnslist.com/mcp",
    "",
    "Environment:",
    `  SHINNSLIST_BASE_URL     API origin (default: ${DEFAULT_BASE_URL})`,
    "  SHINNSLIST_API_KEY      Optional Bearer slk_... key for 300-600 RPM direct-mail access",
    "  SHINNSLIST_MCP_PROFILE  Optional profile filter (e.g. finder for 11 read-only finder tools)",
    "",
    "Free anonymous preview works with zero API key (20 RPM, zero PII).",
    "Explore all 616 niche property maps at https://shinnslist.com/find",
  ];
  process.stdout.write(`${lines.join("\n")}\n`);
  process.exit(0);
}

const stdio = startStdioServer({
  baseUrl: opts.baseUrl,
  apiKey: opts.apiKey,
  profile: opts.profile,
});

for (const sig of ["SIGINT", "SIGTERM"]) {
  process.on(sig, () => {
    stdio.close();
  });
}

await stdio.closed;
