import assert from "node:assert/strict";
import { PassThrough } from "node:stream";
import test from "node:test";
import {
  buildEndpointUrl,
  buildRequestHeaders,
  parseArgv,
  startStdioServer,
} from "../src/server.mjs";

test("buildEndpointUrl and buildRequestHeaders handle profiles and Bearer keys", () => {
  assert.equal(buildEndpointUrl(), "https://shinnslist.com/mcp");
  assert.equal(
    buildEndpointUrl({ baseUrl: "https://shinnslist.com/", profile: "finder" }),
    "https://shinnslist.com/mcp?profile=finder",
  );
  const h = buildRequestHeaders({ apiKey: "slk_test123" });
  assert.equal(h.authorization, "Bearer slk_test123");
});

test("parseArgv reads CLI flags cleanly", () => {
  const opts = parseArgv(["--profile", "finder", "--base-url=https://example.com"]);
  assert.equal(opts.profile, "finder");
  assert.equal(opts.baseUrl, "https://example.com");
});

test("startStdioServer forwards newline-delimited and Content-Length JSON-RPC", async () => {
  const input = new PassThrough();
  const output = new PassThrough();
  let captured = "";
  output.on("data", (chunk) => {
    captured += chunk.toString("utf8");
  });
  const mockFetch = async (_url, init) => {
    const body = JSON.parse(init.body);
    return {
      ok: true,
      status: 200,
      async text() {
        return JSON.stringify({ jsonrpc: "2.0", id: body.id, result: { echoed: body.method } });
      },
    };
  };
  const srv = startStdioServer({ input, output, fetchImpl: mockFetch });
  input.write(`${JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list", params: {} })}\n`);
  const frameBody = JSON.stringify({ jsonrpc: "2.0", id: 2, method: "ping", params: {} });
  input.write(`Content-Length: ${Buffer.byteLength(frameBody, "utf8")}\r\n\r\n${frameBody}`);
  input.end();
  await srv.closed;
  assert.ok(captured.includes('"echoed":"tools/list"'));
  assert.ok(captured.includes('"echoed":"ping"'));
});
