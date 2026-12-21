import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { wcagContrast } from 'culori';

const __dirname = dirname(fileURLToPath(import.meta.url));
const pkgRoot = resolve(__dirname, '..');
const figmaPath = resolve(pkgRoot, 'dist/figma-tokens.json');
const data = JSON.parse(readFileSync(figmaPath, 'utf8'));

// WCAG 2.2 AA contrast audit matrix (normal text >= 4.5, UI/border/focus >= 3.0).
const checks = [
  // Primary & secondary text on all key surfaces
  { fg: 'text.primary', bg: 'surface.canvas', min: 4.5 },
  { fg: 'text.primary', bg: 'surface.raised', min: 4.5 },
  { fg: 'text.primary', bg: 'surface.sunken', min: 4.5 },
  { fg: 'text.primary', bg: 'surface.overlay', min: 4.5 },
  { fg: 'text.secondary', bg: 'surface.canvas', min: 4.5 },
  { fg: 'text.secondary', bg: 'surface.raised', min: 4.5 },
  { fg: 'text.muted', bg: 'surface.canvas', min: 4.5 },
  { fg: 'text.muted', bg: 'surface.raised', min: 4.5 },

  // Semantic accent & status text
  { fg: 'text.accent', bg: 'surface.canvas', min: 4.5 },
  { fg: 'text.accent', bg: 'surface.raised', min: 4.5 },
  { fg: 'text.success', bg: 'surface.raised', min: 4.5 },
  { fg: 'text.warning', bg: 'surface.raised', min: 4.5 },
  { fg: 'text.danger', bg: 'surface.raised', min: 4.5 },

  // Interactive button & soft badge pairs
  { fg: 'action.primaryFg', bg: 'action.primaryBg', min: 4.5 },
  { fg: 'action.primaryFg', bg: 'action.primaryBgHover', min: 4.5 },
  { fg: 'action.primarySoftFg', bg: 'action.primarySoftBg', min: 4.5 },
  { fg: 'action.dangerFg', bg: 'action.dangerBg', min: 4.5 },
  { fg: 'action.dangerFg', bg: 'action.dangerBgHover', min: 4.5 },
  { fg: 'action.dangerSoftFg', bg: 'action.dangerSoftBg', min: 4.5 },

  // Status banner / badge pairs
  { fg: 'status.successFg', bg: 'status.successBg', min: 4.5 },
  { fg: 'status.warningFg', bg: 'status.warningBg', min: 4.5 },
  { fg: 'status.dangerFg', bg: 'status.dangerBg', min: 4.5 },
  { fg: 'status.infoFg', bg: 'status.infoBg', min: 4.5 },

  // WCAG 2.2 SC 1.4.11 & 2.4.11 non-text UI contrast (>= 3.0)
  { fg: 'focus.ring', bg: 'surface.canvas', min: 3.0 },
  { fg: 'focus.ring', bg: 'surface.raised', min: 3.0 },
  { fg: 'border.strong', bg: 'surface.raised', min: 3.0 },
  { fg: 'border.accent', bg: 'surface.raised', min: 3.0 },
  { fg: 'border.danger', bg: 'surface.raised', min: 3.0 },
];

const failures = [];
let passCount = 0;

for (const mode of ['light', 'dark']) {
  for (const check of checks) {
    const fgEntry = data.modes[mode][check.fg];
    const bgEntry = data.modes[mode][check.bg];
    if (!fgEntry || !bgEntry) {
      failures.push(`[${mode}] missing token for ${check.fg} / ${check.bg}`);
      continue;
    }
    const ratio = wcagContrast(fgEntry.hex, bgEntry.hex);
    if (ratio < check.min) {
      failures.push(
        `[${mode}] FAIL ${check.fg} (${fgEntry.hex}) on ${check.bg} (${bgEntry.hex}) = ${ratio.toFixed(2)}:1 (min ${check.min}:1)`
      );
    } else {
      passCount++;
    }
  }
}

if (failures.length > 0) {
  console.error('WCAG 2.2 AA contrast audit FAILED:');
  for (const f of failures) console.error('  ' + f);
  process.exit(1);
}

console.log(`WCAG 2.2 AA contrast audit PASSED: ${passCount}/${passCount} semantic pairs across light & dark modes.`);
