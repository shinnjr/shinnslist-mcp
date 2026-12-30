# shinnslist. MCP Server (`https://shinnslist.com/mcp`)

[![shinnslist. MCP connector](https://glama.ai/mcp/connectors/com.shinnslist/shinnslist-mcp/badges/score.svg)](https://glama.ai/mcp/connectors/com.shinnslist/shinnslist-mcp)

Official MCP server and zero-dependency Node (`npx`) + Python (`uvx`) stdio-to-HTTP bridge for **[shinnslist.](https://shinnslist.com)**, exposing **28 live US real estate tools** across **142.9M parcels**, **2,904 US counties**, and **616 niche property maps** (gem/mineral deposits, Gold Medal fly fishing, walk-to-crag climbing, hot springs, decommissioned churches, airstrips, abandoned/dead-trail parcels, water rights, rent caps, zoning lag, and assumable mortgages).

Browse the live listing and test tools online via [Glama MCP Connector](https://glama.ai/mcp/connectors/com.shinnslist/shinnslist-mcp) and [MCP Inspector](https://glama.ai/mcp/inspector).

## Live Coverage

- **142,955,247** canonical US parcels (127,191,434 ML-scored) across **2,904** live counties (50 states + DC; 2,961 civic-live counties)
- **616** unified off-market & niche property maps: https://shinnslist.com/find
- **48,141,107** vacant land parcels (31,335,204 buildable candidates)
- **317,291** open dead-trail records (11,577 confirmed dissolved-entity + 300,105 estate/trust + private)
- **601,801** zoning-repricing lag parcels across **310** counties (483 Tier 1 confirmed dockets)
- **259,962** rent-tracked buildings across **24,561** cities (420 global rent-ordinance cities)
- **112,060,222** outdoor basecamp properties
- **189** verified scale & data stats (Brag Book): https://shinnslist.com/stats
- **Open CC-BY 4.0 Data Packs (9 core county CSVs + 25 niche packs):** https://github.com/shinnjr/shinnslist-open-data
- **Agent Skills (`skills.sh`):** https://github.com/shinnjr/real-estate-agent-skills

## Quick Install

### Option 1: Hosted Streamable HTTP (Zero Install)

```bash
claude mcp add --transport http shinnslist https://shinnslist.com/mcp
```

For the 11 read-only finder tools profile:

```bash
claude mcp add --transport http shinnslist "https://shinnslist.com/mcp?profile=finder"
```

### Option 2: Zero-Dependency `npx` Bridge (Node >= 20)

```json
{
  "mcpServers": {
    "shinnslist": {
      "command": "npx",
      "args": ["-y", "github:shinnjr/shinnslist-mcp"]
    }
  }
}
```

### Option 3: Zero-Dependency Python Bridge (Python >= 3.10)

```bash
pip install "git+https://github.com/shinnjr/shinnslist-mcp.git"
shinnslist-mcp
```

### Option 4: Cursor (`.cursor/mcp.json`)

```json
{
  "mcpServers": {
    "shinnslist": {
      "url": "https://shinnslist.com/mcp",
      "headers": { "Accept": "application/json" }
    }
  }
}
```

### Option 5: Agent Skills (`skills.sh`)

```bash
npx skills add shinnjr/real-estate-agent-skills
```

### Quick `curl` Smoke Test

```bash
curl -sS -X POST https://shinnslist.com/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}'
```

## Available Tools (28 Live Tools)

### Zero-PII Public Discovery, Niche Atlas & Water Rights Tools (No API Key Needed)

| Tool | Description |
|---|---|
| `search_niche_atlas` | Search all 616 US off-market and niche property maps (gems, trout water, climbing crags, hot springs, churches, airstrips, abandoned, water rights, zoning lag) |
| `get_niche_hotspots` | State and top-county breakdown for any niche slug, with live map URL, embed URL, CC-BY 4.0 CSV, and Markdown mirror |
| `check_rent_cap` | Statutory rent-increase caps, exemption rules, notice windows, and tracked city rent series |
| `get_county_distress_summary` | Zero-PII county rollup of reconciled parcels, vacant lots, code violations, tax/foreclosure distress, and FEMA/hazard baselines |
| `check_parcel_zoning_and_hazards` | Zero-PII ADU and state zoning preemption rules, GridShock electric grid pressure, TapWall moratoriums, and county hazard signals |
| `get_water_rights_summary` | Nationwide zero-PII US water-rights and registered groundwater well coverage across all 50 states + DC |
| `search_water_rights` | Search parcel-matched US water rights, withdrawal permits, and registered groundwater wells across all 50 states + DC (zero PII) |
| `lookup_parcel_water_rights` | Look up verified state water-right decrees, withdrawal permits, and registered groundwater wells linked to a canonical US `parcel_key` (zero PII) |

### Core Land, Distress, Rights, Builder & 27-Desk Intelligence Tools

| Tool | Description |
|---|---|
| `screen_land` | Sub-second 8-pillar reverse land screener across live US counties |
| `get_parcel_proforma` | Development pro-forma, 8-pillar scorecard, and residual land offer |
| `list_data_packs` | Live catalog of proof wedges ($200 DD Packet / $300 County Proof Drop) and off-market segments |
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
| `rights_search` | Search all 10 live US Rights verticals (water, mineral, air, conservation, solar/wind, telecom, timber, billboards, carbon/wetlands, grazing) |
| `build_developer_search` | Search all 7 Land Developer and Builder workflows (rezoned/upzoned parcels, legal ADU houses, teardowns, storage yards/IOS) |
| `weird_places_search` | Search all 8 live Weird and Odd Places categories (watermills, churches, camps, airstrips, brownfields, mining claims, zombie REOs, atypical relics) |

## Tiers & Privacy Guardrails

- **Free Anonymized Preview (No API Key):** 20 tool calls/min per IP, up to 5 preview rows, block-masked street addresses, masked private owners, 2-decimal coordinates, and zero personal phone numbers.
- **Acquisition Desk (`Bearer slk_...`, $1,500/mo):** 300 RPM with direct-mail owner records only (no cold-call phone numbers).
- **Institutional Feed (`Bearer slk_...`, $4,000/mo):** 600 RPM with full direct-mail intelligence only (no cold-call phone numbers).
- **Open Aggregate Benchmarks:** Free CC-BY 4.0 CSV downloads at https://shinnslist.com/data-center and https://github.com/shinnjr/shinnslist-open-data.

## License

MIT (client bridge and configs in this repository). Underlying open aggregate summary datasets are CC-BY 4.0.
