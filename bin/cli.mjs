#!/usr/bin/env node
const args = process.argv.slice(2);
const failOnLeak = args.includes('--fail-on-leak');
const urls = args.filter(a => /^https?:\/\//i.test(a));
if (urls.length === 0) {
  console.log('Usage: npx -y github:toxicdreamsnederland/revenueguard-link-auditor https://example.com/product?tag=mytag-20 [--fail-on-leak]');
  process.exit(0);
}
const OOS_RE = /(out[\s_-]?of[\s_-]?stock|currently unavailable|niet leverbaar|uitverkocht|sold out|schema\.org\/OutOfStock)/i;
let leaks = 0;
const report = [];
for (const url of urls.slice(0, 20)) {
  try {
    const reqUrl = new URL(url);
    const trackingParams = [...reqUrl.searchParams.entries()].filter(([k]) => /^(tag|ref|utm_source|aff|awc|tt|site_id)$/i.test(k));
    const r = await fetch(url, { redirect: 'follow', headers: { 'User-Agent': 'RevenueGuard-CLI/1.0' }, signal: AbortSignal.timeout(12000) });
    const html = r.status < 400 ? (await r.text()).slice(0, 250000) : '';
    const finalParsed = new URL(r.url);
    const stripped = trackingParams.filter(([k]) => !finalParsed.searchParams.has(k)).map(([k]) => k);
    const outOfStock = r.status === 200 && OOS_RE.test(html);
    let verdict = 'healthy';
    if (r.status >= 400) verdict = 'broken_http';
    else if (outOfStock) verdict = 'silent_200_out_of_stock';
    else if (stripped.length > 0) verdict = 'tag_stripped_redirect';
    if (verdict !== 'healthy') leaks++;
    report.push({ url, finalUrl: r.url, status: r.status, verdict, strippedParams: stripped });
  } catch (e) {
    leaks++;
    report.push({ url, status: 0, verdict: 'fetch_error', error: e.message });
  }
}
console.log(JSON.stringify({ ok: true, checked: report.length, leaks, report }, null, 2));
if (failOnLeak && leaks > 0) process.exit(2);
