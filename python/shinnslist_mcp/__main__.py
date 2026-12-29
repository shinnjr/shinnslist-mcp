"""Run shinnslist-mcp as a zero-dependency stdio MCP bridge."""

from .cli import main

if __name__ == "__main__":
    raise SystemExit(main())
