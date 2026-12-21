import { readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

function walkFiles(dir, extFilter) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const full = resolve(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) out.push(...walkFiles(full, extFilter));
    else if (extFilter.some((e) => full.endsWith(e))) out.push(full);
  }
  return out;
}

function measureFiles(files) {
  let raw = 0;
  let gz = 0;
  for (const f of files) {
    const buf = readFileSync(f);
    raw += buf.length;
    gz += gzipSync(buf).length;
  }
  return { raw, gz, count: files.length };
}

const budgets = [
  {
    name: '@phuongdpham/vooc-tokens CSS',
    files: [resolve(root, 'packages/tokens/dist/tokens.css')],
    maxGzKb: 4,
  },
  {
    name: '@phuongdpham/vooc-icons sprite.svg',
    files: [resolve(root, 'packages/icons/dist/sprite.svg')],
    maxGzKb: 10,
  },
  {
    name: '@phuongdpham/vooc-ui compiled JS (all 50+ components)',
    files: walkFiles(resolve(root, 'packages/ui/dist'), ['.js']),
    maxGzKb: 35,
  },
];

let failed = false;
for (const b of budgets) {
  const { raw, gz, count } = measureFiles(b.files);
  const rawKb = (raw / 1024).toFixed(2);
  const gzKb = (gz / 1024).toFixed(2);
  const ok = gz / 1024 <= b.maxGzKb;
  if (!ok) failed = true;
  console.log(
    `${ok ? 'PASS' : 'FAIL'} ${b.name} (${count} file${count > 1 ? 's' : ''}): ${rawKb} kB raw / ${gzKb} kB gzip (budget <= ${b.maxGzKb} kB)`
  );
}

if (failed) process.exit(1);
