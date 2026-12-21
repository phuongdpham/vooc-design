import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { basename, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { optimize } from 'svgo';

const __dirname = dirname(fileURLToPath(import.meta.url));
const pkgRoot = resolve(__dirname, '..');
const customDir = resolve(pkgRoot, 'src/custom');
const generatedDir = resolve(pkgRoot, 'generated');
const distDir = resolve(pkgRoot, 'dist');
const require = createRequire(import.meta.url);
const lucideDir = resolve(dirname(require.resolve('lucide-static/package.json')), 'icons');

// Curated essential UI icon set (concise, uniform 24x24, 1.5px stroke).
const curatedLucideIcons = [
  // Navigation & directional
  'arrow-left', 'arrow-right', 'arrow-up', 'arrow-down', 'arrow-up-right',
  'chevron-left', 'chevron-right', 'chevron-up', 'chevron-down', 'chevrons-up-down',
  'house', 'menu', 'panel-left', 'panel-left-close', 'external-link', 'compass',
  // Actions & editing
  'plus', 'minus', 'x', 'check', 'search', 'funnel', 'sliders-horizontal',
  'pencil', 'trash-2', 'copy', 'download', 'upload', 'share-2', 'refresh-cw',
  'ellipsis', 'ellipsis-vertical', 'command', 'sparkles',
  // Theme & i18n
  'sun', 'moon', 'monitor', 'globe', 'languages',
  // Status & feedback
  'info', 'circle-check', 'triangle-alert', 'circle-alert', 'bell', 'loader-circle',
  // Forms & data
  'eye', 'eye-off', 'calendar', 'clock', 'lock', 'lock-open', 'mail', 'key',
  'user', 'users', 'settings', 'shield-check', 'file-text', 'folder',
  'inbox', 'layers', 'layout-grid', 'list', 'table-2', 'chart-column',
  'tag', 'bookmark', 'star', 'heart', 'zap', 'terminal', 'code', 'wifi-off',
];

function toPascal(name) {
  return name
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join('');
}

function optimizeSvg(rawSvg, name) {
  const result = optimize(rawSvg, {
    path: `${name}.svg`,
    multipass: true,
    plugins: ['preset-default', 'removeDimensions'],
  });

  // Normalize stroke width to 1.5 for quiet, crisp modern feel (except custom brand mark).
  let svg = result.data;
  if (!name.startsWith('vooc-')) {
    svg = svg.replace(/stroke-width="2"/g, 'stroke-width="1.5"');
  }
  return svg;
}

function extractInner(svg) {
  const match = svg.match(/<svg[^>]*>([\s\S]*?)<\/svg>/);
  if (!match) throw new Error(`Invalid SVG markup: ${svg.slice(0, 80)}`);
  return match[1].trim();
}

function innerToJsx(inner) {
  return inner
    .replace(/stroke-width=/g, 'strokeWidth=')
    .replace(/stroke-linecap=/g, 'strokeLinecap=')
    .replace(/stroke-linejoin=/g, 'strokeLinejoin=')
    .replace(/fill-rule=/g, 'fillRule=')
    .replace(/clip-rule=/g, 'clipRule=');
}

rmSync(generatedDir, { recursive: true, force: true });
mkdirSync(generatedDir, { recursive: true });
mkdirSync(distDir, { recursive: true });
mkdirSync(resolve(distDir, 'svg'), { recursive: true });

const entries = [];

// 1. Custom Vooc icons
if (existsSync(customDir)) {
  for (const file of readdirSync(customDir).filter((f) => f.endsWith('.svg')).sort()) {
    const name = basename(file, '.svg');
    const raw = readFileSync(resolve(customDir, file), 'utf8');
    entries.push({ name, source: 'custom', svg: optimizeSvg(raw, name) });
  }
}

// 2. Curated Lucide icons
for (const name of curatedLucideIcons) {
  const filePath = resolve(lucideDir, `${name}.svg`);
  if (!existsSync(filePath)) {
    console.warn(`Skipping missing lucide icon: ${name}`);
    continue;
  }
  const raw = readFileSync(filePath, 'utf8');
  entries.push({ name, source: 'lucide', svg: optimizeSvg(raw, name) });
}

// Write shared IconProps & createIcon helper
writeFileSync(
  resolve(generatedDir, 'types.ts'),
  `import type { SVGProps } from 'react';

export interface VoocIconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  strokeWidth?: number;
  title?: string;
}
`
);

const exportLines = [`export type { VoocIconProps } from './types.js';`];
const manifest = [];
const spriteSymbols = [];
const mapEntries = [];

for (const item of entries) {
  const componentName = `${toPascal(item.name)}Icon`;
  const inner = extractInner(item.svg);
  const jsxInner = innerToJsx(inner);
  const defaultStroke = item.name.startsWith('vooc-') ? 1.75 : 1.5;

  // Save raw optimized SVG
  writeFileSync(resolve(distDir, 'svg', `${item.name}.svg`), item.svg + '\n');

  // Add to sprite
  spriteSymbols.push(
    `  <symbol id="vooc-${item.name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${defaultStroke}" stroke-linecap="round" stroke-linejoin="round">${inner}</symbol>`
  );

  // Generate React component
  const tsx = `import type { VoocIconProps } from './types.js';

export function ${componentName}({
  size = 20,
  strokeWidth = ${defaultStroke},
  title,
  'aria-label': ariaLabel,
  ...props
}: VoocIconProps) {
  const isDecorative = !title && !ariaLabel;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={isDecorative ? true : undefined}
      aria-label={ariaLabel}
      role={isDecorative ? undefined : 'img'}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      ${jsxInner}
    </svg>
  );
}
`;
  writeFileSync(resolve(generatedDir, `${componentName}.tsx`), tsx);
  exportLines.push(`export { ${componentName} } from './${componentName}.js';`);
  mapEntries.push(`  ${JSON.stringify(item.name)}: ${componentName},`);
  manifest.push({ name: item.name, componentName, source: item.source });
}

// Registry map for dynamic lookup in docs & menus
const indexTs = `${exportLines.join('\n')}
${entries.map((i) => `import { ${toPascal(i.name)}Icon } from './${toPascal(i.name)}Icon.js';`).join('\n')}

export const iconRegistry = {
${mapEntries.join('\n')}
} as const;

export type VoocIconName = keyof typeof iconRegistry;
`;
writeFileSync(resolve(generatedDir, 'index.ts'), indexTs);

const spriteSvg = `<svg xmlns="http://www.w3.org/2000/svg" style="display:none">
${spriteSymbols.join('\n')}
</svg>
`;
writeFileSync(resolve(distDir, 'sprite.svg'), spriteSvg);
writeFileSync(resolve(distDir, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');

console.log(`Built ${entries.length} optimized SVG icons -> dist/svg/, dist/sprite.svg, generated/*.tsx`);
