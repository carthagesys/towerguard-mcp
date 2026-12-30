#!/usr/bin/env node
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import {
    TOWERGUARD_BASE,
    cleanDomainInput,
    buildBadgeSnippets,
    summarizeAudit,
    summarizeDeliverability,
} from './format.js';

async function runRemoteScan(target) {
    const host = cleanDomainInput(target);
    if (!host) {
        throw new Error('Provide a valid public domain or HTTP(S) URL.');
    }
    const res = await fetch(`${TOWERGUARD_BASE}/api/scan`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ target: `https://${host}` }),
    });
    const data = await res.json();
    if (!res.ok || data?.status === 'blocked') {
        throw new Error(data?.error || `TowerGuard API returned HTTP ${res.status}`);
    }
    return data;
}

const server = new McpServer({
    name: 'towerguard-mcp',
    version: '0.1.0',
});

server.tool(
    'audit_domain_launch',
    'Run a strictly passive HTTP, TLS, security header, cookie-flag, and DNS launch audit (0-100 score, token-optimized JSON).',
    { target: z.string().min(1).max(253).describe('Public domain or HTTP(S) URL, e.g. example.com') },
    async ({ target }) => {
        const raw = await runRemoteScan(target);
        const summary = summarizeAudit(raw);
        return {
            content: [{ type: 'text', text: JSON.stringify(summary, null, 2) }],
        };
    },
);

server.tool(
    'check_email_deliverability',
    'Check public SPF, DMARC, and CAA DNS records to assess spam-folder and spoofing risk with concise fix presets.',
    { domain: z.string().min(1).max(253).describe('Public domain, e.g. example.com') },
    async ({ domain }) => {
        const raw = await runRemoteScan(domain);
        const report = summarizeDeliverability(raw);
        return {
            content: [{ type: 'text', text: JSON.stringify(report, null, 2) }],
        };
    },
);

server.tool(
    'get_towerguard_badge',
    'Generate embeddable Markdown and HTML live SVG security grade badge snippets for any public domain.',
    { domain: z.string().min(1).max(253).describe('Public domain, e.g. example.com') },
    async ({ domain }) => {
        const snippets = buildBadgeSnippets(domain);
        return {
            content: [{ type: 'text', text: JSON.stringify(snippets, null, 2) }],
        };
    },
);

const transport = new StdioServerTransport();
await server.connect(transport);
