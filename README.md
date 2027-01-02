# towerguard-mcp

[![TowerGuard](https://www.gettowerguard.com/api/badge?domain=www.gettowerguard.com)](https://www.gettowerguard.com/?domain=www.gettowerguard.com)
[![Listed on mcpservers.org](https://mcpservers.org/badge.svg)](https://mcpservers.org/servers/carthagesys/towerguard-mcp)
[![carthagesys/towerguard-mcp MCP server](https://glama.ai/mcp/servers/carthagesys/towerguard-mcp/badges/score.svg)](https://glama.ai/mcp/servers/carthagesys/towerguard-mcp/score)
[![npm](https://img.shields.io/npm/v/towerguard-mcp)](https://www.npmjs.com/package/towerguard-mcp)

Token-optimized **Model Context Protocol (MCP)** server for [TowerGuard](https://www.gettowerguard.com) passive HTTP, TLS, security header, cookie-flag, and SPF/DMARC launch audits. Built by [Carthage Systems](https://carthagesystems.com).

## Live Listings

- **Official MCP Registry**: [`io.github.carthagesys/towerguard-mcp@0.1.1`](https://registry.modelcontextprotocol.io/v0/servers?search=towerguard)
- **npm**: [`towerguard-mcp@0.1.1`](https://www.npmjs.com/package/towerguard-mcp)
- **Glama (Grade A)**: [carthagesys/towerguard-mcp](https://glama.ai/mcp/servers/carthagesys/towerguard-mcp)
- **mcpservers.org**: [carthagesys/towerguard-mcp](https://mcpservers.org/servers/carthagesys/towerguard-mcp)
- **AI Anytime MCP Directory**: [towerguard-mcp](https://mcp.aianytime.net/s/towerguard-mcp/)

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

## Bulk Cloud API & Remote MCP Servers (Apify Store)

Run our passive HTTP/DNS engines on thousands of domains via Apify Store (pay-per-event, zero browser overhead) or connect directly via Apify's hosted Remote MCP endpoints:

| Actor | Pricing | What It Does | Remote MCP Endpoint |
| --- | --- | --- | --- |
| [Domain Contact Enricher](https://apify.com/carthagesys/domain-contact-enricher) | Flat `$4 / 1K` unique domains | Emails, Cloudflare decode, phones, socials, JSON-LD, and MX provider in 1 flat row per domain | `https://mcp.apify.com?actors=carthagesys/domain-contact-enricher` |
| [Shopify Store Intel](https://apify.com/carthagesys/carthage-shopify-store-intel) | `$15 / 1K` stores | Catalog pricing/discount/stock stats, installed apps/pixels, and DMARC risk | `https://mcp.apify.com?actors=carthagesys/carthage-shopify-store-intel` |
| [AI Search & llms.txt GEO Auditor](https://apify.com/carthagesys/carthage-llms-txt-geo-auditor) | `$10 / 1K` domains | Passive `llms.txt`, AI crawler (`robots.txt`), JSON-LD, and OG audit + draft generation | `https://mcp.apify.com?actors=carthagesys/carthage-llms-txt-geo-auditor` |
| [Domain Intel Scout](https://apify.com/carthagesys/carthage-domain-intel-scout) | `$5 / 1K` domains | Tech stack, MX/SPF email provider, public links, and security snapshot | `https://mcp.apify.com?actors=carthagesys/carthage-domain-intel-scout` |
| [Launch Security Scout](https://apify.com/carthagesys/carthage-launch-security-scout) | `$4 / 1K` domains | Deterministic 0-100 passive launch-readiness JSON audit | `https://mcp.apify.com?actors=carthagesys/carthage-launch-security-scout` |

## Done-For-You Audits & Async Remediation

Need a human-verified checklist delivered async within 24 hours (no calls, no admin access)?

- Start an intake request at [carthagesystems.com/intake](https://www.carthagesystems.com/intake)
- Read the live [124-Launch Security Benchmark](https://www.gettowerguard.com/benchmark) or run a free scan at [gettowerguard.com](https://www.gettowerguard.com)
- Agencies managing multiple domains: [Agency 25-Domain Monitor ($149/mo)](https://www.gettowerguard.com/api/checkout?product=agency)
- Explore our free MIT Shopify CLI: [carthagesys/shopify-scripttag-audit](https://github.com/carthagesys/shopify-scripttag-audit)
