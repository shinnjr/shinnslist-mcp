export const DEFAULT_BASE_URL = "https://shinnslist.com";

export const SERVER_INFO = Object.freeze({
  name: "shinnslist-mcp",
  version: "2.2.0",
  title: "shinnslist. US Real Estate Intelligence MCP",
});

export function buildEndpointUrl({ baseUrl = DEFAULT_BASE_URL, profile = "" } = {}) {
  const cleanBase = String(baseUrl || DEFAULT_BASE_URL).replace(/\/+$/, "");
  const cleanProfile = String(profile || "").trim();
  const base = cleanBase.endsWith("/mcp") ? cleanBase : `${cleanBase}/mcp`;
  if (!cleanProfile) return base;
  const sep = base.includes("?") ? "&" : "?";
  return `${base}${sep}profile=${encodeURIComponent(cleanProfile)}`;
}

export function buildRequestHeaders({ apiKey = "" } = {}) {
  const headers = {
    "content-type": "application/json",
    accept: "application/json, text/event-stream",
    "user-agent": `${SERVER_INFO.name}/${SERVER_INFO.version}`,
  };
  const cleanKey = String(apiKey || "").trim();
  if (cleanKey) {
    headers.authorization = cleanKey.toLowerCase().startsWith("bearer ")
      ? cleanKey
      : `Bearer ${cleanKey}`;
  }
  return headers;
}

export function parseArgv(argv = []) {
  const opts = {
    baseUrl: process.env.SHINNSLIST_BASE_URL || DEFAULT_BASE_URL,
    apiKey: process.env.SHINNSLIST_API_KEY || "",
    profile: process.env.SHINNSLIST_MCP_PROFILE || "",
    help: false,
    version: false,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "-h" || arg === "--help") opts.help = true;
    else if (arg === "-v" || arg === "--version") opts.version = true;
    else if (arg === "--base-url" && i + 1 < argv.length) opts.baseUrl = argv[++i];
    else if (arg.startsWith("--base-url=")) opts.baseUrl = arg.slice("--base-url=".length);
    else if (arg === "--api-key" && i + 1 < argv.length) opts.apiKey = argv[++i];
    else if (arg.startsWith("--api-key=")) opts.apiKey = arg.slice("--api-key=".length);
    else if (arg === "--profile" && i + 1 < argv.length) opts.profile = argv[++i];
    else if (arg.startsWith("--profile=")) opts.profile = arg.slice("--profile=".length);
  }
  return opts;
}

export async function forwardJsonRpc(
  payload,
  { baseUrl = DEFAULT_BASE_URL, apiKey = "", profile = "", fetchImpl = globalThis.fetch } = {},
) {
  const url = buildEndpointUrl({ baseUrl, profile });
  const headers = buildRequestHeaders({ apiKey });
  const res = await fetchImpl(url, {
    method: "POST",
    headers,
    body: JSON.stringify(payload),
  });
  const text = await res.text();
  if (!text.trim()) return null;
  try {
    return JSON.parse(text);
  } catch {
    const id = payload && typeof payload === "object" ? (payload.id ?? null) : null;
    return {
      jsonrpc: "2.0",
      id,
      error: {
        code: -32000,
        message: `Unexpected non-JSON response (HTTP ${res.status}) from ${url}`,
      },
    };
  }
}

export function startStdioServer({
  baseUrl = DEFAULT_BASE_URL,
  apiKey = "",
  profile = "",
  input = process.stdin,
  output = process.stdout,
  fetchImpl = globalThis.fetch,
} = {}) {
  let buffer = Buffer.alloc(0);
  let useContentLength = false;
  let closed = false;
  let pending = 0;
  let inputEnded = false;
  let resolveClosed;
  const closedPromise = new Promise((r) => {
    resolveClosed = r;
  });

  function maybeFinish() {
    if (closed || (inputEnded && pending === 0)) {
      closed = true;
      resolveClosed();
    }
  }

  function writeMessage(msg) {
    if (!msg || closed) return;
    const raw = JSON.stringify(msg);
    if (useContentLength) {
      const byteLen = Buffer.byteLength(raw, "utf8");
      output.write(`Content-Length: ${byteLen}\r\n\r\n${raw}`);
    } else {
      output.write(`${raw}\n`);
    }
  }

  async function handleRawMessage(rawStr) {
    let parsed;
    try {
      parsed = JSON.parse(rawStr);
    } catch {
      writeMessage({
        jsonrpc: "2.0",
        id: null,
        error: { code: -32700, message: "Parse error: invalid JSON" },
      });
      return;
    }

    const isNotification =
      parsed &&
      typeof parsed === "object" &&
      !Array.isArray(parsed) &&
      typeof parsed.method === "string" &&
      parsed.id === undefined;

    pending += 1;
    try {
      const reply = await forwardJsonRpc(parsed, { baseUrl, apiKey, profile, fetchImpl });
      if (!isNotification && reply !== null && reply !== undefined) {
        writeMessage(reply);
      }
    } catch (err) {
      if (!isNotification) {
        const id = parsed && typeof parsed === "object" ? (parsed.id ?? null) : null;
        writeMessage({
          jsonrpc: "2.0",
          id,
          error: {
            code: -32000,
            message: err?.message ? String(err.message) : "Upstream MCP request failed",
          },
        });
      }
    } finally {
      pending -= 1;
      maybeFinish();
    }
  }

  function drainBuffer() {
    while (buffer.length > 0) {
      const asStr = buffer.toString("utf8");
      if (/^\s*Content-Length\s*:/i.test(asStr)) {
        const sepIdx = buffer.indexOf("\r\n\r\n");
        const altSepIdx = sepIdx === -1 ? buffer.indexOf("\n\n") : -1;
        const headerEnd = sepIdx !== -1 ? sepIdx : altSepIdx;
        if (headerEnd === -1) return;
        const sepLen = sepIdx !== -1 ? 4 : 2;
        const headerText = buffer.slice(0, headerEnd).toString("utf8");
        const match = headerText.match(/Content-Length\s*:\s*(\d+)/i);
        if (!match) {
          buffer = buffer.slice(headerEnd + sepLen);
          continue;
        }
        const len = Number(match[1]);
        const bodyStart = headerEnd + sepLen;
        if (buffer.length < bodyStart + len) return;
        useContentLength = true;
        const bodyText = buffer.slice(bodyStart, bodyStart + len).toString("utf8");
        buffer = buffer.slice(bodyStart + len);
        if (bodyText.trim()) void handleRawMessage(bodyText);
      } else {
        const nlIdx = buffer.indexOf("\n");
        if (nlIdx === -1) return;
        const line = buffer.slice(0, nlIdx).toString("utf8").trim();
        buffer = buffer.slice(nlIdx + 1);
        if (line) void handleRawMessage(line);
      }
    }
  }

  input.on("data", (chunk) => {
    const bufChunk = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    buffer = Buffer.concat([buffer, bufChunk]);
    drainBuffer();
  });

  input.on("end", () => {
    const tail = buffer.toString("utf8").trim();
    if (tail && !/^\s*Content-Length\s*:/i.test(tail)) {
      buffer = Buffer.alloc(0);
      void handleRawMessage(tail);
    }
    inputEnded = true;
    maybeFinish();
  });

  input.resume?.();

  return {
    closed: closedPromise,
    close() {
      closed = true;
      resolveClosed();
    },
  };
}
