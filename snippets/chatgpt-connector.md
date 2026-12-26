# ChatGPT / OpenAI Remote MCP Connector Setup

1. Open **ChatGPT -> Settings -> Connectors -> Create** (Developer Mode or Team/Enterprise MCP connectors).
2. Set **Name** to `shinnslist.`
3. Set **MCP Server URL** to `https://shinnslist.com/mcp`
4. Set **Authentication** to:
   - **None** for Free Anonymized Preview (20 requests/min, block-masked addresses, up to 5 rows per query), or
   - **Bearer Token** with your `slk_...` key for Acquisition Desk (300 RPM) or Institutional Feed (600 RPM).
5. Save and test with: *"Compare Boulder County, CO and Travis County, TX vacant land, zoning repricing, and assumable mortgages using shinnslist."*
