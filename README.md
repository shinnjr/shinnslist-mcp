# shinnslist. MCP Server (`https://shinnslist.com/mcp`)

[![shinnslist. MCP connector](https://glama.ai/mcp/connectors/com.shinnslist/shinnslist-mcp/badges/score.svg)](https://glama.ai/mcp/connectors/com.shinnslist/shinnslist-mcp)

Official remote Model Context Protocol (MCP) server for **[shinnslist.](https://shinnslist.com)**, exposing 20 live US real estate, vacant land feasibility, zoning repricing, assumable mortgage, ShinnRent, waterfront/private island, county distress, and 27-desk off-market intelligence tools over Streamable HTTP JSON-RPC 2.0.

Browse the live connector listing and test tools online via [Glama MCP Connector](https://glama.ai/mcp/connectors/com.shinnslist/shinnslist-mcp) and [MCP Inspector](https://glama.ai/mcp/inspector).

## Live Coverage

- **142,955,247** canonical US parcels (127,191,434 ML-scored) across **2,904** live counties (50 states + DC; 2,961 civic-live counties)
- **48,141,107** vacant land parcels (31,335,204 buildable candidates)
- **317,291** open dead-trail records (11,577 confirmed dissolved-entity + 300,105 estate/trust + private)
- **601,801** zoning-repricing lag parcels across **310** counties (483 Tier 1 confirmed dockets)
- **259,962** rent-tracked buildings across **24,561** cities (420 global rent-ordinance cities)
- **112,060,222** outdoor basecamp properties
- **616** unified off-market & niche property maps: https://shinnslist.com/find
- **189** verified scale & data stats (Brag Book): https://shinnslist.com/stats
- **11,025,451** assumable FHA/VA/USDA mortgages (5,813,782 sub-4% rate loans)
- **6,032,751** waterfront parcels across **24,664** US islands
- **3,142** US counties enriched with Census BPS, HUD SAFMR, FEMA NRI hazard risk, USACE dams, and civic zoning signals
- **Open CC-BY 4.0 Data Center:** https://shinnslist.com/data-center
- **Public Open-Data GitHub Mirror (9 core county CSVs + 25 themed niche packs):** https://github.com/shinnjr/shinnslist-open-data
- **Free Learning Hub (8 Lessons):** https://shinnslist.com/learn

## Quick Install

### Claude Code (CLI)

```bash
claude mcp add --transport http shinnslist https://shinnslist.com/mcp
```

### Claude Desktop (`claude_desktop_config.json`)

```json
{
  "mcpServers": {
    "shinnslist": {
      "command": "npx",
      "args": [
        "-y",
        "mcp-remote",
        "https://shinnslist.com/mcp"
      ]
    }
  }
}
```

### Cursor (`.cursor/mcp.json`)

```json
{
  "mcpServers": {
    "shinnslist": {
      "url": "https://shinnslist.com/mcp",
      "headers": {
        "Accept": "application/json"
      }
    }
  }
}
```

### ChatGPT / OpenAI MCP Connector

- **Server URL:** `https://shinnslist.com/mcp`
- **Transport:** Streamable HTTP (JSON-RPC 2.0)
- **Auth:** Optional `Authorization: Bearer slk_...` header (omit for Free Anonymized Preview)

### Quick `curl` Smoke Test

```bash
curl -sS -X POST https://shinnslist.com/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}'
```

## Available Tools (20 Live Tools)

### Zero-PII Public Intelligence Tools (No Auth Needed)

| Tool | Description |
|---|---|
| `check_rent_cap` | Statutory rent-increase caps, exemption rules, notice windows, and tracked city rent series |
| `get_county_distress_summary` | Zero-PII county rollup of reconciled parcels, vacant lots, code violations, tax/foreclosure distress, and FEMA/hazard baselines |
| `check_parcel_zoning_and_hazards` | Zero-PII ADU and state zoning preemption rules, GridShock electric grid pressure, TapWall moratoriums, and county hazard signals |

### Core Land, Distress & 27-Desk Intelligence Tools

| Tool | Description |
|---|---|
| `screen_land` | Sub-second 8-pillar reverse land screener across live US counties |
| `get_parcel_proforma` | Development pro-forma, 8-pillar scorecard, and residual land offer |
| `list_data_packs` | Live catalog of proof wedges ($49 County Preview Drop / $99 Property Packet) and off-market segments |
| `preview_lead_list` | Query live masked preview rows from curated off-market segments |
| `get_county_coverage` | Live state and county parcel, vacant land, and zoning coverage |
| `compare_markets` | Side-by-side county and state supply and land benchmark comparison |
| `create_checkout_link` | Human-in-the-loop Stripe Checkout quote and link builder |
| `global_coverage` | Global ISO-3166-1/2 real-estate and entity coverage |
| `global_signals` | Verified global parcel, permitting, weather, and economic catalysts |
| `list_desks` | Full 27-Desk Real Estate OS catalog (Desks 1-27) |
| `query_desk_feed` | Query live deal predictions across any Trade or Expansion Desk |
| `check_territory_availability` | Live 0-to-3 seat availability and dynamic territory quote |
| `search_waterfront_islands` | Desk #26 nationwide Waterfront and Private Islands search |
| `check_zoning_repricing` | Nationwide 51-jurisdiction Zoning Repricing Lag signals |
| `lookup_assumable_loans` | FHA/VA/USDA sub-4% assumable mortgage inventory |
| `lookup_rent_cap_building` | Desk #10 ShinnRent global rent-cap and building ticker |
| `lookup_buy_box_mirror` | Repeat-buyer Buy-Box DNA search and parcel mirror |

## Tiers & Privacy Guardrails

- **Free Anonymized Preview (No API Key):** 20 tool calls/min per IP, up to 5 preview rows, block-masked street addresses, masked private owners, 2-decimal coordinates, and zero personal phone numbers.
- **Acquisition Desk (`Bearer slk_...`, $1,500/mo):** 300 RPM with direct-mail owner records (`CALL_LIST_GATE=on`).
- **Institutional Feed (`Bearer slk_...`, $4,000/mo):** 600 RPM with full direct-mail intelligence (`CALL_LIST_GATE=on`).
- **Open Aggregate Benchmarks:** Free CC-BY 4.0 CSV downloads at https://shinnslist.com/data-center and https://github.com/shinnjr/shinnslist-open-data.
