"""Stdlib-only Python stdio bridge forwarding JSON-RPC 2.0 to https://shinnslist.com/mcp."""

from __future__ import annotations

import argparse
import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request

from . import __version__

DEFAULT_BASE_URL = "https://shinnslist.com"


def build_endpoint(base_url: str, profile: str = "") -> str:
    clean = base_url.rstrip("/")
    url = clean if clean.endswith("/mcp") else f"{clean}/mcp"
    if profile.strip():
        sep = "&" if "?" in url else "?"
        url = f"{url}{sep}profile={urllib.parse.quote(profile.strip())}"
    return url


def forward_rpc(payload: object, url: str, api_key: str = "") -> object | None:
    headers = {
        "Content-Type": "application/json",
        "Accept": "application/json, text/event-stream",
        "User-Agent": f"shinnslist-mcp-py/{__version__}",
    }
    key = api_key.strip()
    if key:
        headers["Authorization"] = key if key.lower().startswith("bearer ") else f"Bearer {key}"
    data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(url, data=data, headers=headers, method="POST")
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            raw = resp.read().decode("utf-8").strip()
            return json.loads(raw) if raw else None
    except urllib.error.HTTPError as exc:
        body = exc.read().decode("utf-8", errors="replace").strip()
        try:
            return json.loads(body)
        except json.JSONDecodeError:
            req_id = payload.get("id") if isinstance(payload, dict) else None
            return {
                "jsonrpc": "2.0",
                "id": req_id,
                "error": {"code": -32000, "message": f"HTTP {exc.code} from {url}"},
            }
    except (urllib.error.URLError, TimeoutError, json.JSONDecodeError, OSError) as exc:
        req_id = payload.get("id") if isinstance(payload, dict) else None
        return {"jsonrpc": "2.0", "id": req_id, "error": {"code": -32000, "message": str(exc)}}


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        prog="shinnslist-mcp",
        description="Zero-dependency stdio MCP bridge for shinnslist.com (22 live US real estate tools).",
    )
    parser.add_argument("--base-url", default=os.getenv("SHINNSLIST_BASE_URL", DEFAULT_BASE_URL))
    parser.add_argument("--api-key", default=os.getenv("SHINNSLIST_API_KEY", ""))
    parser.add_argument("--profile", default=os.getenv("SHINNSLIST_MCP_PROFILE", ""))
    parser.add_argument("--version", action="store_true")
    args = parser.parse_args(argv)

    if args.version:
        sys.stdout.write(f"{__version__}\n")
        return 0

    url = build_endpoint(args.base_url, args.profile)
    for line in sys.stdin:
        text = line.strip()
        if not text:
            continue
        try:
            msg = json.loads(text)
        except json.JSONDecodeError:
            err = {"jsonrpc": "2.0", "id": None, "error": {"code": -32700, "message": "Parse error"}}
            sys.stdout.write(json.dumps(err) + "\n")
            sys.stdout.flush()
            continue

        is_notification = isinstance(msg, dict) and "method" in msg and "id" not in msg
        reply = forward_rpc(msg, url, args.api_key)
        if not is_notification and reply is not None:
            sys.stdout.write(json.dumps(reply) + "\n")
            sys.stdout.flush()
    return 0
