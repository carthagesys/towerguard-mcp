# towerguard-mcp

[![TowerGuard](https://www.gettowerguard.com/api/badge?domain=www.gettowerguard.com)](https://www.gettowerguard.com/?domain=www.gettowerguard.com)
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-carthagesys-towerguard-mcp-c733beb1/badge.svg)](https://www.tensorblock.co/mcp/servers/github-carthagesys-towerguard-mcp-c733beb1)


Token-optimized **Model Context Protocol (MCP)** server for [TowerGuard](https://www.gettowerguard.com) passive HTTP, TLS, security header, cookie-flag, and SPF/DMARC launch audits. Built by [Carthage Systems](https://carthagesystems.com). Listed on [Glama](https://glama.ai/mcp/servers/carthagesys/towerguard-mcp).

## Why Token-Optimized?

Most security MCP tools return multi-kilobyte raw header dumps that waste LLM context tokens. `towerguard-mcp` returns compact, deterministic JSON capped to the top 5 actionable findings, exact DMARC/SPF spam risk, live SVG badge Markdown, and direct fix-guide links.

## Tools Included

1. `audit_domain_launch({ target })` - Full passive launch score (0-100, Grade A-F), TLS status, DNS flags, and top 5 Finding IDs.
2. `check_email_deliverability({ domain })` - Public SPF, DMARC, and CAA check with spam-risk rating (`high` / `medium` / `low`) and copy-paste DNS presets.
3. `get_towerguard_badge({ domain })` - Embeddable live SVG grade badge snippets for GitHub READMEs and docs.

## Quick Setup (Claude Desktop / Cursor / Windsurf)

```json
{
  "mcpServers": {
    "towerguard": {
      "command": "npx",
      "args": ["-y", "github:carthagesys/towerguard-mcp"]
    }
  }
}
```

## Disclaimer

Strictly passive public HTTP, TLS, and DNS checks only. Zero probing of hidden paths, zero login/auth bypass, zero raw cookie value storage. Not a penetration test.

For batch audits (up to 50 domains) and store enrichment, see our Apify Actors:
- [Domain Contact Enricher (Flat $4/1K Domains)](https://apify.com/carthagesys/domain-contact-enricher)
- [Launch Security Scout](https://apify.com/carthagesys/carthage-launch-security-scout)
- [Domain Intel Scout](https://apify.com/carthagesys/carthage-domain-intel-scout)
- [Shopify Store Intel](https://apify.com/carthagesys/carthage-shopify-store-intel)
- [AI Search & llms.txt GEO Auditor](https://apify.com/carthagesys/carthage-llms-txt-geo-auditor)
