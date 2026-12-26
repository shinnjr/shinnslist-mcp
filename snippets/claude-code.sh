#!/usr/bin/env bash
# Free anonymized preview tier (20 RPM, zero API key required)
claude mcp add --transport http shinnslist https://shinnslist.com/mcp

# Authenticated Acquisition Desk (300 RPM) or Institutional Feed (600 RPM)
# claude mcp add --transport http shinnslist https://shinnslist.com/mcp \
#   --header "Authorization: Bearer slk_your_api_key"
