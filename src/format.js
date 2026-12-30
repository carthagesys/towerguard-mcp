export const TOWERGUARD_BASE = 'https://www.gettowerguard.com';

export function cleanDomainInput(raw) {
    const trimmed = String(raw || '').trim();
    if (!trimmed) return '';
    try {
        const hasScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed);
        const candidate = hasScheme ? trimmed : `https://${trimmed}`;
        const parsed = new URL(candidate);
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return '';
        const host = parsed.hostname.toLowerCase();
        return host.includes('.') ? host : '';
    } catch {
        return '';
    }
}

export function buildBadgeSnippets(rawDomain) {
    const host = cleanDomainInput(rawDomain);
    if (!host) throw new Error('Provide a valid public domain or HTTP(S) URL.');
    const encoded = encodeURIComponent(host);
    const badgeUrl = `${TOWERGUARD_BASE}/api/badge?domain=${encoded}`;
    const reportUrl = `${TOWERGUARD_BASE}/?domain=${encoded}`;
    return {
        hostname: host,
        badgeUrl,
        reportUrl,
        markdown: `[![TowerGuard](${badgeUrl})](${reportUrl})`,
        html: `<a href="${reportUrl}"><img src="${badgeUrl}" alt="TowerGuard grade for ${host}" height="20" /></a>`,
    };
}

export function summarizeAudit(result) {
    const hostname = result?.hostname || '';
    const encoded = encodeURIComponent(hostname);
    const findings = Array.isArray(result?.findings) ? result.findings : [];
    const topFindings = findings.slice(0, 5).map((f) => ({
        id: f.id,
        severity: f.severity,
        title: f.title,
        fix: f.recommendation,
    }));
    const dmarcPolicy = result?.dns?.dmarc?.present ? (result.dns.dmarc.policy || 'unknown') : 'missing';
    const spfPresent = Boolean(result?.dns?.spf?.present);

    return {
        hostname,
        status: result?.status || 'error',
        score: typeof result?.score === 'number' ? result.score : null,
        grade: result?.grade || null,
        summary: result?.summary || '',
        spfPresent,
        dmarcPolicy,
        caaPresent: Boolean(result?.dns?.caa?.present),
        tlsProtocol: result?.tls?.protocol || null,
        tlsDaysRemaining: result?.tls?.daysRemaining ?? null,
        topFindings,
        totalFindings: findings.length,
        reportUrl: `${TOWERGUARD_BASE}/?domain=${encoded}`,
        badgeMarkdown: `[![TowerGuard](${TOWERGUARD_BASE}/api/badge?domain=${encoded})](${TOWERGUARD_BASE}/?domain=${encoded})`,
        fixGuidesUrl: `${TOWERGUARD_BASE}/guides/vibe-coded-saas-launch-security`,
    };
}

export function summarizeDeliverability(result) {
    const hostname = result?.hostname || '';
    const spfPresent = Boolean(result?.dns?.spf?.present);
    const dmarcPolicy = result?.dns?.dmarc?.present ? (result.dns.dmarc.policy || 'unknown') : 'missing';
    const caaPresent = Boolean(result?.dns?.caa?.present);

    let spamRisk = 'low';
    if (!spfPresent || dmarcPolicy === 'missing' || dmarcPolicy === 'none') {
        spamRisk = 'high';
    } else if (dmarcPolicy === 'quarantine') {
        spamRisk = 'medium';
    }

    const recommendedRecords = [];
    if (!spfPresent) {
        recommendedRecords.push('TXT @ "v=spf1 -all" (or include your verified email provider)');
    }
    if (dmarcPolicy === 'missing' || dmarcPolicy === 'none') {
        recommendedRecords.push('TXT _dmarc "v=DMARC1; p=quarantine; sp=quarantine;" (step up to p=reject after verifying alignment)');
    }
    if (!caaPresent) {
        recommendedRecords.push('CAA @ 0 issue "letsencrypt.org"');
    }

    return {
        hostname,
        spfPresent,
        dmarcPolicy,
        caaPresent,
        spamRisk,
        recommendedRecords,
        reportUrl: `${TOWERGUARD_BASE}/?domain=${encodeURIComponent(hostname)}`,
        guideUrl: `${TOWERGUARD_BASE}/guides/cloudflare-spf-dmarc-caa`,
    };
}
