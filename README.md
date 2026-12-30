# towerguard-mcp

[![TowerGuard](https://www.gettowerguard.com/api/badge?domain=www.gettowerguard.com)](https://www.gettowerguard.com/?domain=www.gettowerguard.com)
[![Listed on mcpservers.org](https://mcpservers.org/badge.svg)](https://mcpservers.org/servers/carthagesys/towerguard-mcp)
[![carthagesys/towerguard-mcp MCP server](https://glama.ai/mcp/servers/carthagesys/towerguard-mcp/badges/score.svg)](https://glama.ai/mcp/servers/carthagesys/towerguard-mcp/score)
[![npm](https://img.shields.io/npm/v/towerguard-mcp)](https://www.npmjs.com/package/towerguard-mcp)

Token-optimized **Model Context Protocol (MCP)** server for [TowerGuard](https://www.gettowerguard.com) passive HTTP, TLS, security header, cookie-flag, and SPF/DMARC launch audits. Built by [Carthage Systems](https://carthagesystems.com). Listed on [mcpservers.org](https://mcpservers.org/servers/carthagesys/towerguard-mcp), [Glama](https://glama.ai/mcp/servers/carthagesys/towerguard-mcp), and [npm](https://www.npmjs.com/package/towerguard-mcp).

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
      "args": ["-y", "towerguard-mcp"]
    }
  }
}
```

## Disclaimer

Strictly passive public HTTP, TLS, and DNS checks only. Zero probing of hidden paths, zero login/auth bypass, zero raw cookie value storage. Not a penetration test.

## Need Bulk / Cloud API Scale?

Run our passive HTTP/DNS engines on thousands of domains via Apify Store (pay-per-event, zero browser overhead):

| Actor | Pricing | What It Does |
| --- | --- | --- |
| [Domain Contact Enricher](https://apify.com/carthagesys/domain-contact-enricher) | Flat `$4 / 1K` unique domains | Emails, Cloudflare decode, phones, socials, JSON-LD, and MX provider in 1 flat row per domain |
| [Shopify Store Intel](https://apify.com/carthagesys/carthage-shopify-store-intel) | `$15 / 1K` stores | Catalog pricing/discount/stock stats, installed apps/pixels, and DMARC risk |
| [AI Search & llms.txt GEO Auditor](https://apify.com/carthagesys/carthage-llms-txt-geo-auditor) | `$10 / 1K` domains | Passive `llms.txt`, AI crawler (`robots.txt`), JSON-LD, and OG audit + draft generation |
| [Domain Intel Scout](https://apify.com/carthagesys/carthage-domain-intel-scout) | `$5 / 1K` domains | Tech stack, MX/SPF email provider, public links, and security snapshot |
| [Launch Security Scout](https://apify.com/carthagesys/carthage-launch-security-scout) | `$4 / 1K` domains | Deterministic 0-100 passive launch-readiness JSON audit |
