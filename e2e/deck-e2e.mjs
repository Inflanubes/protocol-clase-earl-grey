// E2E del deck Earl Grey — navegación, rueda, copy, pliegue post-animación y
// typewriter anti-reduce. Se ejecuta contra un build de producción propio:
//   npm run build && npx next start -p 3021
//   node e2e/deck-e2e.mjs 3021
// (el puerto es opcional; por defecto 3021, o usa la env PORT).
//
// Nota pliegue: el body va con overflow hidden, así que scrollHeight MIENTE.
// Medimos el bottom real (getBoundingClientRect) de todos los elementos con
// contenido visible — mismo patrón que el harness de la sesión del Lab.
import { chromium } from 'playwright-core';

const PORT = process.argv[2] ?? process.env.PORT ?? '3021';
const BASE = `http://localhost:${PORT}`;

const URLS = [
  '/', '/premisa', '/cables', '/isp', '/ip', '/dns', '/hosting', '/checklist',
  '/viaje', '/anatomia', '/url', '/familias', '/codigos',
  '/clave', '/get', '/params', '/post', '/curl', '/romper',
  '/reveal', '/ia', '/agentes', '/cierre',
];

if (URLS.length !== 23) {
  console.error(`FAIL\nURLS tiene ${URLS.length} rutas, se esperaban 23`);
  process.exit(1);
}

const fails = [];
const notes = [];
const consoleErrors = [];

function attachErrorCapture(page, tag) {
  page.on('pageerror', (e) => consoleErrors.push(`[${tag}] ${String(e).slice(0, 160)}`));
}

// Mide el bottom real del contenido visible (no scrollHeight, que miente con overflow:hidden).
async function measureFoldOverflow(page) {
  return page.evaluate(() => {
    let max = 0;
    for (const el of document.querySelectorAll('main *, [class*=slide] *')) {
      if (!el.textContent?.trim() && el.tagName !== 'IMG' && el.tagName !== 'svg') continue;
      const r = el.getBoundingClientRect();
      if (r.height > 0) max = Math.max(max, r.bottom);
    }
    return Math.round(max - document.documentElement.clientHeight);
  });
}

async function foldPass(browser, vp, { failOnOverflow }) {
  const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h } });
  const page = await ctx.newPage();
  attachErrorCapture(page, `fold@${vp.w}x${vp.h}`);
  const bad = [];
  for (const u of URLS) {
    await page.goto(BASE + u, { waitUntil: 'networkidle' });
    await page.waitForTimeout(6000); // deja asentarse animaciones de terminal
    const over = await measureFoldOverflow(page);
    if (over > 0) {
      if (!failOnOverflow) {
        // 375px: solo falla si el body scrollable realmente NO scrollea.
        const scrolled = await page.evaluate(() => {
          const el = document.querySelector('[data-scrollable="true"]');
          if (!el) return false;
          el.scrollTop = 99999;
          return el.scrollTop > 0;
        });
        if (scrolled) {
          const titleReachable = await page.evaluate(() => {
            const el = document.querySelector('[data-scrollable="true"]');
            if (!el) return false;
            el.scrollTop = 0;
            const first = el.firstElementChild;
            if (!first) return false;
            return first.getBoundingClientRect().top >= 0;
          });
          if (titleReachable) {
            notes.push(`${u}: +${over}px @${vp.w}x${vp.h} (OK — data-scrollable scrollea, scrollTop>0, título alcanzable en scrollTop=0)`);
          } else {
            bad.push(`${u}: +${over}px @${vp.w}x${vp.h} (scrollea pero el título queda fuera de vista en scrollTop=0)`);
          }
        } else {
          bad.push(`${u}: +${over}px @${vp.w}x${vp.h} (no scrollea)`);
        }
      } else {
        bad.push(`${u}: +${over}px @${vp.w}x${vp.h}`);
      }
    }
  }
  await ctx.close();
  return bad;
}

const browser = await chromium.launch({ channel: 'chrome', headless: true });

// --- 1) Pliegue: desktop (debe ser cero) ---
for (const vp of [{ w: 1280, h: 800 }, { w: 1920, h: 1080 }]) {
  const bad = await foldPass(browser, vp, { failOnOverflow: true });
  fails.push(...bad);
}

// --- 2) Pliegue: móvil 375 (reporta; solo falla si no scrollea) ---
{
  const bad = await foldPass(browser, { w: 375, h: 800 }, { failOnOverflow: false });
  fails.push(...bad);
}

// --- 3) Navegación por rueda (desktop): '/' + wheel → '/premisa' ---
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  attachErrorCapture(page, 'wheel');
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  await page.mouse.move(640, 400);
  await page.mouse.wheel(0, 120);
  await page.waitForTimeout(400);
  const path = new URL(page.url()).pathname;
  if (path !== '/premisa') fails.push(`wheel nav: esperaba /premisa, quedó en ${path}`);
  await ctx.close();
}

// --- 4) Recorrido con ArrowRight: 22 pulsaciones → '/cierre' ---
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  attachErrorCapture(page, 'keyboard-walk');
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  for (let i = 0; i < URLS.length - 1; i++) {
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(350);
  }
  const path = new URL(page.url()).pathname;
  if (path !== '/cierre') fails.push(`keyboard walk: 22 ArrowRight terminó en ${path}, esperaba /cierre`);
  await ctx.close();
}

// --- 5) Botón copiar (clipboard) en /get ---
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await ctx.newPage();
  attachErrorCapture(page, 'copy-button');
  await page.goto(BASE + '/get', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'copiar' }).first().click();
  const clip = await page.evaluate(() => navigator.clipboard.readText());
  if (!clip.includes('/api/lab/saludo')) fails.push(`copy button: clipboard no contiene /api/lab/saludo (obtuvo "${clip}")`);
  await ctx.close();
}

// --- 6) reducedMotion: 'reduce' en /get → el typewriter SIGUE animando ---
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  attachErrorCapture(page, 'reduced-motion');
  await page.goto(BASE + '/get', { waitUntil: 'networkidle' });
  const readCmdLength = () => page.evaluate(() => {
    const el = document.querySelector('[class*="cmd"]');
    return el ? el.textContent.length : -1;
  });
  await page.waitForTimeout(250);
  const lenEarly = await readCmdLength();
  await page.waitForTimeout(500);
  const lenLater = await readCmdLength();
  if (lenEarly < 0 || lenLater < 0) {
    fails.push('reduced-motion: no se encontró el nodo del comando del terminal (selector [class*="cmd"])');
  } else if (!(lenLater > lenEarly)) {
    fails.push(`reduced-motion: el typewriter no creció (t=250ms len=${lenEarly}, t=750ms len=${lenLater}) — posible regresión del bug de Chrome`);
  } else {
    notes.push(`reduced-motion OK: typewriter creció ${lenEarly} → ${lenLater} caracteres con reducedMotion:'reduce'`);
  }
  await ctx.close();
}

await browser.close();

if (consoleErrors.length) fails.push('console: ' + consoleErrors.join(' | '));

if (notes.length) {
  console.log('--- notas ---');
  for (const n of notes) console.log(n);
}

if (fails.length) {
  console.log('FAIL\n' + fails.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`PASS 23 slides`);
  process.exitCode = 0;
}
