import { execFileSync } from 'node:child_process';
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, '..');
const qaDir = resolve(repoRoot, 'assets/rendered-qa');
mkdirSync(qaDir, { recursive: true });

// Use rsvg-convert (Pango + fontconfig) for crisp Vietnamese text shaping in banners/sheets,
// and resvg for fast pure-vector illustration exports.
function renderWithRsvg(svgPath, pngPath, zoom = 1) {
  execFileSync('rsvg-convert', ['-z', String(zoom), '-o', pngPath, svgPath], { stdio: 'inherit' });
}

function renderWithResvg(svgPath, pngPath, zoom = 2) {
  execFileSync('resvg', ['--zoom', String(zoom), svgPath, pngPath], { stdio: 'inherit' });
}

// 1. Render brand banners (light & dark)
renderWithRsvg(
  resolve(repoRoot, 'assets/brand/vooc-banner-light.svg'),
  resolve(qaDir, 'vooc-banner-light.png'),
  1
);
renderWithRsvg(
  resolve(repoRoot, 'assets/brand/vooc-banner-dark.svg'),
  resolve(qaDir, 'vooc-banner-dark.png'),
  1
);

// 2. Render pure-vector illustrations via resvg
const illusDir = resolve(repoRoot, 'assets/illustrations');
for (const file of readdirSync(illusDir).filter((f) => f.endsWith('.svg')).sort()) {
  const name = file.replace(/\.svg$/, '');
  renderWithResvg(resolve(illusDir, file), resolve(qaDir, `illustration-${name}.png`), 2);
}

// 3. Build & render icon contact sheets (light & dark)
const iconSvgDir = resolve(repoRoot, 'packages/icons/dist/svg');
const iconFiles = readdirSync(iconSvgDir).filter((f) => f.endsWith('.svg')).sort();

function buildIconSheet(mode) {
  const isDark = mode === 'dark';
  const bg = isDark ? '#12100E' : '#FBFAF7';
  const cardBg = isDark ? '#1B1815' : '#FFFFFF';
  const stroke = isDark ? '#2D2824' : '#E3DFDA';
  const fg = isDark ? '#FBFAF7' : '#181513';
  const muted = isDark ? '#9C9792' : '#55504B';

  const cols = 10;
  const cellW = 112;
  const cellH = 82;
  const pad = 28;
  const rows = Math.ceil(iconFiles.length / cols);
  const width = pad * 2 + cols * cellW;
  const height = pad * 2 + 44 + rows * cellH;

  const cells = iconFiles
    .map((file, idx) => {
      const name = file.replace(/\.svg$/, '');
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const x = pad + col * cellW;
      const y = pad + 44 + row * cellH;
      const raw = readFileSync(resolve(iconSvgDir, file), 'utf8');
      const inner = raw.match(/<svg[^>]*>([\s\S]*?)<\/svg>/)?.[1] ?? '';
      return `
      <g transform="translate(${x}, ${y})">
        <rect width="${cellW - 10}" height="${cellH - 10}" rx="10" fill="${cardBg}" stroke="${stroke}" stroke-width="1" />
        <g transform="translate(39, 14)" stroke="${fg}" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${inner}</g>
        <text x="${(cellW - 10) / 2}" y="58" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="${muted}">${name}</text>
      </g>`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <rect width="${width}" height="${height}" fill="${bg}" />
  <text x="${pad}" y="${pad + 22}" font-family="sans-serif" font-size="18" font-weight="700" fill="${fg}">Vooc Icon System (${iconFiles.length} icons · ${mode})</text>
  ${cells}
</svg>
`;
}

for (const mode of ['light', 'dark']) {
  const sheetSvg = resolve(qaDir, `icons-sheet-${mode}.svg`);
  const sheetPng = resolve(qaDir, `icons-sheet-${mode}.png`);
  writeFileSync(sheetSvg, buildIconSheet(mode));
  renderWithRsvg(sheetSvg, sheetPng, 1);
}

console.log(`Rendered visual QA PNGs (banners, illustrations, ${iconFiles.length}-icon sheets) to ${qaDir}.`);
