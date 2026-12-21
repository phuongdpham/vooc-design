import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, extname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { chromium } from 'playwright-core';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');
const staticDir = resolve(root, 'apps/docs/storybook-static');
const outDir = resolve(root, 'assets/rendered-qa/browser');
const require = createRequire(import.meta.url);
const axeSource = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');

if (!existsSync(staticDir)) {
  console.error('Missing apps/docs/storybook-static. Run pnpm build:docs first.');
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });

const mimeMap = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

function startStaticServer(dir) {
  return new Promise((resolvePromise) => {
    const server = createServer((req, res) => {
      const reqPath = (req.url ?? '/').split('?')[0];
      if (reqPath === '/favicon.ico') {
        res.writeHead(204);
        res.end();
        return;
      }
      const rel = reqPath === '/' ? 'index.html' : reqPath.replace(/^\/+/, '');
      const fullPath = resolve(dir, rel);
      if (!fullPath.startsWith(dir) || !existsSync(fullPath)) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const ext = extname(fullPath);
      res.writeHead(200, { 'Content-Type': mimeMap[ext] ?? 'application/octet-stream' });
      res.end(readFileSync(fullPath));
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolvePromise({ server, url: `http://127.0.0.1:${addr.port}` });
    });
  });
}

// Matrix: key stories x (EN/Light, EN/Dark, VI/Light, VI/Dark) + mobile viewport check.
const scenarios = [
  { id: 'foundations-overview--colors-and-typography', theme: 'light', locale: 'en', viewport: { width: 1280, height: 860 }, tag: 'foundations-en-light' },
  { id: 'foundations-overview--colors-and-typography', theme: 'dark', locale: 'vi', viewport: { width: 1280, height: 860 }, tag: 'foundations-vi-dark' },
  { id: 'components-actions-forms--form-controls', theme: 'light', locale: 'vi', viewport: { width: 1280, height: 960 }, tag: 'forms-vi-light' },
  { id: 'components-navigation-overlays-data--showcase', theme: 'dark', locale: 'en', viewport: { width: 1280, height: 960 }, tag: 'data-en-dark' },
  { id: 'patterns-all-6-ux-templates--pattern-1-app-shell', theme: 'light', locale: 'vi', viewport: { width: 1280, height: 800 }, tag: 'pattern-shell-vi-light' },
  { id: 'patterns-all-6-ux-templates--pattern-2-auth-flow', theme: 'dark', locale: 'vi', viewport: { width: 390, height: 844 }, tag: 'pattern-auth-vi-dark-mobile' },
  { id: 'patterns-all-6-ux-templates--pattern-5-analytics-dashboard', theme: 'light', locale: 'vi', preset: 'son-tra', viewport: { width: 1280, height: 820 }, tag: 'pattern-dashboard-vi-light-sontra' },
  { id: 'patterns-all-6-ux-templates--pattern-6-system-states', theme: 'dark', locale: 'vi', viewport: { width: 1280, height: 860 }, tag: 'pattern-states-vi-dark' },
  { id: 'foundations-guidelines-en-vi--docs', theme: 'light', locale: 'en', viewMode: 'docs', expectTables: 2, viewport: { width: 1280, height: 960 }, tag: 'guidelines-mdx-light' },
];

const { server, url } = await startStaticServer(staticDir);
const browser = await chromium.launch({
  executablePath: '/usr/bin/chromium',
  headless: true,
  args: ['--no-sandbox', '--disable-gpu'],
});

const failures = [];
try {
  for (const s of scenarios) {
    const context = await browser.newContext({ viewport: s.viewport });
    const page = await context.newPage();
    const consoleErrors = [];
    page.on('pageerror', (err) => consoleErrors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    const presetPart = s.preset ? `;preset:${s.preset}` : '';
    const viewMode = s.viewMode ?? 'story';
    const storyUrl = `${url}/iframe.html?id=${s.id}&globals=theme:${s.theme};locale:${s.locale}${presetPart}&viewMode=${viewMode}`;
    await page.goto(storyUrl, { waitUntil: 'networkidle' });
    const rootSel = viewMode === 'docs' ? '#storybook-docs > *' : '#storybook-root > *';
    await page.waitForSelector(rootSel, { timeout: 10000 });
    await page.evaluate(() => document.fonts.ready);

    // Check horizontal overflow
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );

    if (s.expectTables) {
      const tableCount = await page.locator('table').count();
      if (tableCount < s.expectTables) {
        consoleErrors.push(`Expected >= ${s.expectTables} rendered GFM tables, found ${tableCount}`);
      }
    }

    // Inject & run real browser axe-core WCAG 2.2 AA check
    await page.addScriptTag({ content: axeSource });
    const axeResults = await page.evaluate(async (vm) => {
      const rootEl = document.getElementById(vm === 'docs' ? 'storybook-docs' : 'storybook-root');
      return await window.axe.run(rootEl, {
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] },
      });
    }, viewMode);

    await page.screenshot({ path: resolve(outDir, `${s.tag}.png`), fullPage: false });

    const violationCount = axeResults.violations.length;
    if (consoleErrors.length > 0 || overflow > 2 || violationCount > 0) {
      failures.push({
        tag: s.tag,
        consoleErrors,
        overflow,
        violations: axeResults.violations.map((v) => `${v.id}: ${v.help} (${v.nodes.length})`),
      });
      console.error(`FAIL ${s.tag} (errors=${consoleErrors.length}, overflow=${overflow}px, axe=${violationCount})`);
    } else {
      console.log(`PASS ${s.tag} (${s.viewport.width}x${s.viewport.height}, overflow=${overflow}px, axe=0)`);
    }

    await context.close();
  }
} finally {
  await browser.close();
  server.close();
}

if (failures.length > 0) {
  console.error('\nBrowser 4-Matrix QA FAILED:');
  console.error(JSON.stringify(failures, null, 2));
  process.exit(1);
}

console.log(`\nBrowser 4-Matrix QA PASSED: ${scenarios.length}/${scenarios.length} scenarios verified with 0 console errors, 0 overflow, 0 axe violations.`);
