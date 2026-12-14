import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';
const B = process.env.BASE_URL || 'http://localhost:4173';
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || await chromium.executablePath(), args: process.env.CHROME_PATH ? ['--no-sandbox'] : chromium.args, headless: true });
const page = await browser.newPage();
await page.evaluateOnNewDocument(() => sessionStorage.setItem('ventrix_intro_seen', 'yes'));
const pages = ['/', '/about', '/products', '/products/myservicehub', '/careers', '/contact', '/privacy'];
const found = new Map();
for (const p of pages) {
  await page.goto(B + p, { waitUntil: 'networkidle0' });
  const links = await page.$$eval('a[href]', (as) => as.map((a) => a.getAttribute('href')));
  for (const h of links) if (!found.has(h)) found.set(h, p);
}
console.log('unique links found:', found.size);
const internal = [...found.keys()].filter((h) => h.startsWith('/'));
const external = [...found.keys()].filter((h) => /^https?:|^mailto:/.test(h));
// internal: each must render a page (SPA serves index.html for every path, so check the router's real pages)
const realRoutes = ['/', '/about', '/products', '/products/myservicehub', '/products/ventrixcarros', '/products/ventrixhire-ai', '/products/ventrix-whatsapp-ai', '/careers', '/contact', '/privacy', '/admin'];
const badInternal = internal.filter((h) => !realRoutes.includes(h.split('#')[0]) && !h.startsWith('/#'));
console.log('internal links:', internal.join(', '));
console.log('internal links not matching a known route:', badInternal.length ? badInternal : 'none');
console.log('external links:', external.join('\n  '));
for (const h of external.filter((x) => x.startsWith('http'))) {
  try { const r = await fetch(h, { method: 'HEAD', redirect: 'follow', signal: AbortSignal.timeout(8000) }); console.log('external', r.status, h); }
  catch (e) { console.log('external UNREACHABLE from sandbox (network limit, not necessarily broken):', h, e.cause?.code || e.message); }
}
await browser.close();
