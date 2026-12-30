import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
    cleanDomainInput,
    buildBadgeSnippets,
    summarizeAudit,
    summarizeDeliverability,
} from '../src/format.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

test('cleanDomainInput normalizes valid domains and rejects bad schemes', () => {
    assert.equal(cleanDomainInput('https://Example.COM/foo'), 'example.com');
    assert.equal(cleanDomainInput('gettowerguard.com'), 'gettowerguard.com');
    assert.equal(cleanDomainInput('file:///etc/passwd'), '');
    assert.equal(cleanDomainInput(''), '');
});

test('buildBadgeSnippets outputs valid Markdown and HTML snippets', () => {
    const out = buildBadgeSnippets('example.com');
    assert.equal(out.hostname, 'example.com');
    assert.match(out.markdown, /api\/badge\?domain=example\.com/);
    assert.match(out.html, /<img src="https:\/\/www\.gettowerguard\.com\/api\/badge/);
});

test('summarizeAudit stays compact and caps topFindings at 5', () => {
    const fake = {
        hostname: 'acme.com',
        status: 'ok',
        score: 52,
        grade: 'F',
        summary: 'Grade F',
        dns: { spf: { present: false }, dmarc: { present: false }, caa: { present: false } },
        tls: { protocol: 'TLSv1.3', daysRemaining: 80 },
        findings: Array.from({ length: 9 }, (_, i) => ({
            id: `F-${i}`,
            severity: 'medium',
            title: `Finding ${i}`,
            recommendation: `Fix ${i}`,
        })),
    };
    const out = summarizeAudit(fake);
    assert.equal(out.topFindings.length, 5);
    assert.equal(out.totalFindings, 9);
    assert.equal(out.dmarcPolicy, 'missing');
    assert.equal(out.spfPresent, false);
});

test('summarizeDeliverability rates spam risk clearly', () => {
    const high = summarizeDeliverability({ hostname: 'bad.com', dns: { spf: { present: false }, dmarc: { present: false }, caa: { present: false } } });
    assert.equal(high.spamRisk, 'high');
    assert.equal(high.recommendedRecords.length, 3);

    const low = summarizeDeliverability({ hostname: 'good.com', dns: { spf: { present: true }, dmarc: { present: true, policy: 'reject' }, caa: { present: true } } });
    assert.equal(low.spamRisk, 'low');
    assert.equal(low.recommendedRecords.length, 0);
});

test('Zero U+2014 em dashes across towerguard-mcp files', async () => {
    const hits = [];
    async function walk(dir) {
        const entries = await fs.readdir(dir, { withFileTypes: true });
        for (const entry of entries) {
            if (entry.name === 'node_modules' || entry.name === '.git') continue;
            const full = path.join(dir, entry.name);
            if (entry.isDirectory()) await walk(full);
            else {
                const text = await fs.readFile(full, 'utf8');
                if (text.includes('\u2014')) hits.push(full);
            }
        }
    }
    await walk(ROOT);
    assert.deepEqual(hits, [], `Em dash found in: ${hits.join(', ')}`);
});
