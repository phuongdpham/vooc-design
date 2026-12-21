import { readdirSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const svgDir = resolve(__dirname, '../dist/svg');
const files = readdirSync(svgDir).filter((f) => f.endsWith('.svg'));

if (files.length === 0) {
  console.error('No built SVGs found in dist/svg. Run pnpm build first.');
  process.exit(1);
}

const errors = [];
for (const file of files) {
  const content = readFileSync(resolve(svgDir, file), 'utf8');
  if (!content.includes('viewBox="0 0 24 24"')) {
    errors.push(`${file}: missing standard viewBox="0 0 24 24"`);
  }
  if (/fill="#[0-9a-fA-F]{3,6}"/.test(content) || /stroke="#[0-9a-fA-F]{3,6}"/.test(content)) {
    errors.push(`${file}: contains hardcoded hex fill/stroke instead of currentColor`);
  }
  if (/<script/i.test(content)) {
    errors.push(`${file}: contains forbidden <script> tag`);
  }
}

if (errors.length > 0) {
  console.error('SVG validation FAILED:');
  for (const e of errors) console.error('  ' + e);
  process.exit(1);
}

console.log(`SVG validation PASSED: ${files.length} icons conform to 24x24 currentColor hygiene.`);
