import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';
const B = process.env.BASE_URL || 'http://localhost:4173';
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || await chromium.executablePath(), args: process.env.CHROME_PATH ? ['--no-sandbox'] : chromium.args, headless: true });
const results = [];
const check = (name, cond, detail = '') => { results.push([cond ? 'PASS' : 'FAIL', name, detail]); };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// 1. Loader shows the full logo file on a first visit
{
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(B + '/', { waitUntil: 'networkidle0' }); // fresh session: loader shows
  const logo = await page.evaluate(() => { const i = document.querySelector('.loader-full-logo'); return i ? { src: i.getAttribute('src'), loaded: i.complete && i.naturalWidth > 0, w: i.naturalWidth } : null; });
  check('loader: full approved logo file shown', !!logo && logo.src === '/ventrix-logo.png' && logo.loaded, JSON.stringify(logo));
  await page.screenshot({ path: 'docs/screenshots/loader-desktop.png' });
  await wait(2200);
  const gone = await page.evaluate(() => !document.querySelector('.loader') || getComputedStyle(document.querySelector('.loader')).visibility === 'hidden');
  check('loader: disappears after about 1.8 s', gone);
  // second page in same session: loader must not show again
  await page.goto(B + '/about', { waitUntil: 'networkidle0' });
  const again = await page.evaluate(() => !!document.querySelector('.loader'));
  check('loader: not shown again in same session', !again);
  await page.close();
}

// Session-based pages: intro skipped, admin session created
async function newAdminPage(width = 1440, height = 900) {
  const page = await browser.newPage();
  await page.setViewport({ width, height });
  await page.evaluateOnNewDocument(() => sessionStorage.setItem('ventrix_intro_seen', 'yes'));
  await page.goto(B + '/admin', { waitUntil: 'networkidle0' });
  await page.evaluate(() => localStorage.setItem('ventrix_admin_session', JSON.stringify({ loggedInAt: Date.now() })));
  return page;
}

// 2. Modal focus management (admin enquiries details popup)
{
  const page = await newAdminPage();
  await page.goto(B + '/admin/dashboard/enquiries', { waitUntil: 'networkidle0' });
  const opener = await page.evaluateHandle(() => [...document.querySelectorAll('button')].find((b) => b.textContent.trim() === 'View'));
  await opener.click();
  await wait(150);
  const inside = await page.evaluate(() => { const d = document.querySelector('[role="dialog"]'); return d && d.contains(document.activeElement); });
  check('modal: focus moves into dialog when opened', inside === true);
  // Shift+Tab from the first control should wrap to the last control inside the dialog
  await page.keyboard.down('Shift'); await page.keyboard.press('Tab'); await page.keyboard.up('Shift');
  await wait(50);
  const wrappedBack = await page.evaluate(() => { const d = document.querySelector('[role="dialog"]'); return d.contains(document.activeElement) && document.activeElement.textContent.trim() === 'Close'; });
  check('modal: Shift+Tab wraps to last control inside dialog', wrappedBack);
  await page.keyboard.press('Tab');
  await wait(50);
  const wrappedFwd = await page.evaluate(() => { const d = document.querySelector('[role="dialog"]'); return d.contains(document.activeElement) && document.activeElement.getAttribute('aria-label') === 'Close'; });
  check('modal: Tab wraps to first control inside dialog', wrappedFwd);
  await page.keyboard.press('Escape');
  await wait(150);
  const closed = await page.evaluate(() => !document.querySelector('[role="dialog"]'));
  check('modal: Escape closes dialog', closed);
  const restored = await page.evaluate((el) => document.activeElement === el, opener);
  check('modal: focus returns to the View button after closing', restored);
  await page.screenshot({ path: 'docs/screenshots/admin-enquiries-after-modal.png' });
  await page.close();
}

// 3. ConsentBox privacy link navigates inside the app (no full reload)
{
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  await page.evaluateOnNewDocument(() => sessionStorage.setItem('ventrix_intro_seen', 'yes'));
  await page.goto(B + '/contact', { waitUntil: 'networkidle0' });
  await page.evaluate(() => { window.__noReloadMarker = 'still-here'; });
  const link = await page.$('.consent-label a');
  await link.click();
  await wait(400);
  const info = await page.evaluate(() => ({ path: location.pathname, marker: window.__noReloadMarker || null, h1: (document.querySelector('h1') || {}).textContent }));
  check('consent link: navigates to /privacy', info.path === '/privacy', JSON.stringify(info));
  check('consent link: no full page reload (in-app navigation)', info.marker === 'still-here');
  await page.close();
}

// 4. Mobile menu and responsive navbar
{
  const page = await browser.newPage();
  await page.setViewport({ width: 375, height: 812 });
  await page.evaluateOnNewDocument(() => sessionStorage.setItem('ventrix_intro_seen', 'yes'));
  await page.goto(B + '/', { waitUntil: 'networkidle0' });
  const toggleVisible = await page.evaluate(() => getComputedStyle(document.querySelector('.menu-toggle')).display !== 'none');
  check('navbar 375px: hamburger visible', toggleVisible);
  const navBefore = await page.evaluate(() => getComputedStyle(document.querySelector('.navbar-links')).display);
  await page.click('.menu-toggle'); await wait(150);
  const navAfter = await page.evaluate(() => getComputedStyle(document.querySelector('.navbar-links')).display);
  check('navbar 375px: menu opens on tap', navBefore === 'none' && navAfter !== 'none', `${navBefore} -> ${navAfter}`);
  await page.screenshot({ path: 'docs/screenshots/mobile-menu-open.png' });
  // chatbot panel stays on screen
  await page.click('.chatbot-btn'); await wait(300);
  const box = await page.evaluate(() => { const r = document.querySelector('.chat-window').getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom, w: innerWidth, h: innerHeight }; });
  check('chatbot 375px: window fully on screen', box.l >= 0 && box.r <= box.w && box.t >= 0 && box.b <= box.h, JSON.stringify(box));
  await page.screenshot({ path: 'docs/screenshots/mobile-chatbot-open.png' });
  await page.close();
  const page2 = await browser.newPage();
  await page2.setViewport({ width: 1440, height: 900 });
  await page2.evaluateOnNewDocument(() => sessionStorage.setItem('ventrix_intro_seen', 'yes'));
  await page2.goto(B + '/', { waitUntil: 'networkidle0' });
  const desktopToggle = await page2.evaluate(() => getComputedStyle(document.querySelector('.menu-toggle')).display);
  check('navbar 1440px: hamburger hidden', desktopToggle === 'none');
  await page2.close();
}

// 5. Content page edits appear on the home page
{
  const page = await newAdminPage(1440, 900);
  await page.goto(B + '/admin/dashboard/content', { waitUntil: 'networkidle0' });
  await page.click('#heroTitle', { clickCount: 3 });
  await page.type('#heroTitle', 'Test Headline From Admin');
  await page.click('form.content-form button[type="submit"]');
  await wait(200);
  const saved = await page.evaluate(() => (document.querySelector('.form-status') || {}).textContent || '');
  check('content: save shows confirmation', saved.includes('Saved in this browser'), saved);
  // bad email is rejected
  await page.click('#contactEmail', { clickCount: 3 });
  await page.type('#contactEmail', 'not-an-email');
  await page.click('form.content-form button[type="submit"]');
  await wait(150);
  const err = await page.evaluate(() => !!document.querySelector('#contactEmail-error'));
  check('content: invalid email rejected', err);
  await page.goto(B + '/', { waitUntil: 'networkidle0' });
  const h1 = await page.evaluate(() => document.querySelector('h1').textContent);
  check('content: edited headline appears on home page', h1 === 'Test Headline From Admin', h1);
  await page.goto(B + '/admin/dashboard/content', { waitUntil: 'networkidle0' });
  page.once('dialog', (d) => d.accept());
  await page.click('button.btn-outline');
  await wait(200);
  await page.goto(B + '/', { waitUntil: 'networkidle0' });
  const restoredH1 = await page.evaluate(() => document.querySelector('h1').textContent);
  check('content: restore original text works', restoredH1.startsWith('Powering the Future'), restoredH1);
  await page.screenshot({ path: 'docs/screenshots/admin-content.png' });
  await page.close();
}

const fails = results.filter((r) => r[0] === 'FAIL');
for (const r of results) console.log(r[0], '-', r[1], r[2] ? `(${r[2]})` : '');
console.log(`\n${results.length - fails.length} passed, ${fails.length} failed`);
await browser.close();
