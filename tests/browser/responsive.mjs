import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';
const BASE = process.env.BASE_URL || 'http://localhost:4173';
const VIEWPORTS = [
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'laptop-1024', width: 1024, height: 768 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'mobile-375', width: 375, height: 812 },
];
const PAGES = ['/', '/about', '/products', '/products/myservicehub', '/products/ventrixcarros', '/careers', '/contact', '/privacy', '/nope'];
const ADMIN_PAGES = ['/admin', '/admin/dashboard', '/admin/dashboard/applications', '/admin/dashboard/enquiries', '/admin/dashboard/jobs', '/admin/dashboard/portfolio', '/admin/dashboard/waitlist', '/admin/dashboard/content'];

const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || await chromium.executablePath(), args: process.env.CHROME_PATH ? ['--no-sandbox'] : chromium.args, headless: true });
const results = [];

// Finds elements that stick out past the right edge of the screen
const OVERFLOW_SCRIPT = () => {
  const vw = document.documentElement.clientWidth;
  const offenders = [];
  document.querySelectorAll('body *').forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return;
    const style = getComputedStyle(el);
    if (style.position === 'fixed') return; if (el.closest('svg')) return; // fixed buttons are meant to sit at the edge
    // skip children of scrollable containers (tables scroll inside their own box on purpose)
    let p = el.parentElement, inScroller = false;
    while (p && p !== document.body) { if (getComputedStyle(p).overflowX === 'auto' || getComputedStyle(p).overflowX === 'scroll') { inScroller = true; break; } p = p.parentElement; }
    if (inScroller) return;
    if (r.right > vw + 1) offenders.push(`${el.tagName.toLowerCase()}.${(el.className && el.className.baseVal === undefined ? el.className : '').toString().split(' ')[0]} right=${Math.round(r.right)}`);
  });
  return { scrollWidth: document.documentElement.scrollWidth, clientWidth: vw, offenders: offenders.slice(0, 5) };
};

for (const vp of VIEWPORTS) {
  const page = await browser.newPage();
  await page.setViewport({ width: vp.width, height: vp.height, deviceScaleFactor: 1 });
  await page.evaluateOnNewDocument(() => sessionStorage.setItem('ventrix_intro_seen', 'yes'));
  for (const path of PAGES) {
    await page.goto(BASE + path, { waitUntil: 'networkidle0' });
    await new Promise((r) => setTimeout(r, 300));
    const r = await page.evaluate(OVERFLOW_SCRIPT);
    const bad = r.scrollWidth > r.clientWidth + 1 || r.offenders.length > 0;
    results.push({ vp: vp.name, page: path, horizontalOverflow: r.scrollWidth > r.clientWidth + 1, scrollWidth: r.scrollWidth, width: r.clientWidth, offenders: r.offenders, status: bad ? 'FAIL' : 'PASS' });
    if (path === '/' || path === '/products') await page.screenshot({ path: `docs/screenshots/${vp.name}${path.replace(/\//g, '_') || '_home'}.png` });
  }
  // admin pages (login first, then session stored)
  await page.goto(BASE + '/admin', { waitUntil: 'networkidle0' });
  await page.evaluate(() => localStorage.setItem('ventrix_admin_session', JSON.stringify({ loggedInAt: Date.now() })));
  for (const path of ADMIN_PAGES.slice(1)) {
    await page.goto(BASE + path, { waitUntil: 'networkidle0' });
    await new Promise((r) => setTimeout(r, 300));
    const r = await page.evaluate(OVERFLOW_SCRIPT);
    const bad = r.scrollWidth > r.clientWidth + 1 || r.offenders.length > 0;
    results.push({ vp: vp.name, page: path, horizontalOverflow: r.scrollWidth > r.clientWidth + 1, scrollWidth: r.scrollWidth, width: r.clientWidth, offenders: r.offenders, status: bad ? 'FAIL' : 'PASS' });
    if (path === '/admin/dashboard') await page.screenshot({ path: `docs/screenshots/${vp.name}_admin_dashboard.png` });
  }
  await page.close();
}

// Print results: only failing rows in detail
const fails = results.filter((r) => r.status === 'FAIL');
console.log(`total checks: ${results.length}, passed: ${results.length - fails.length}, failed: ${fails.length}`);
for (const f of fails) console.log('FAIL', f.vp, f.page, 'scrollWidth', f.scrollWidth, 'width', f.width, JSON.stringify(f.offenders));
await browser.close();
