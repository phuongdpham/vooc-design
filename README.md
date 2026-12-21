# Vooc Design System · Hệ thống thiết kế Vooc

Modern, concise, accessible UI/UX design system inspired by Vietnam's **Voọc chà vá chân nâu** (Red-shanked douc langur). Built with **W3C DTCG v2025.10** OKLCH tokens, native CSS `light-dark()`, **React 19 + Base UI + Tailwind CSS v4**, and first-class **English / Tiếng Việt** typography and i18n.

---

## Packages

| Package | Purpose |
|---|---|
| `@vooc/tokens` | 166 W3C DTCG OKLCH tokens (`tokens.css`, Tailwind v4 `@theme`, typed TS, Figma Variables JSON, `son-tra.css` preset) + WCAG 2.2 AA contrast audit (56/56 pairs) |
| `@vooc/icons` | 74 SVGO-optimized 24×24 stroke icons + custom `vooc-mark`, React TSX components, raw SVGs, and `<symbol>` sprite |
| `@vooc/ui` | 50+ accessible React 19 components built on Base UI with `ThemeProvider`, `LocaleProvider` (`en` / `vi`), Vietnamese NFC normalization, accent-insensitive search, and `vi-VN` collation |
| `apps/docs` | Storybook 11 workbench with live Light/Dark, Chân nâu/Sơn Trà preset, and EN/VI toolbar switchers |
| `examples/vanilla-html` | Zero-framework HTML/CSS consumer using `@vooc/tokens/css` directly |

---

## Quickstart (EN / VI)

```bash
pnpm install
pnpm build
pnpm test            # WCAG contrast + SVG hygiene + Vitest & axe-core
pnpm check:bundle    # Verify gzip bundle size budgets
pnpm storybook       # Interactive docs at http://localhost:6006
```

### Usage in a React App

```tsx
import '@vooc/ui/fonts.css';
import '@vooc/ui/styles.css';
// Optional green preset:
// import '@vooc/tokens/presets/son-tra.css';

import { Button, VoocProvider, ThemeSwitcher, LanguageSwitcher } from '@vooc/ui';

export function App() {
  return (
    <VoocProvider defaultTheme="system" defaultLocale="vi">
      <ThemeSwitcher />
      <LanguageSwitcher />
      <Button>Xác nhận lưu</Button>
    </VoocProvider>
  );
}
```

### Switching Theme & Preset (CSS-First)

- Light / Dark: set `data-theme="light"` or `data-theme="dark"` on `<html>` (defaults to OS `prefers-color-scheme`).
- Preset: default is **Chân nâu** (chestnut rust `#A12F10`). Set `data-preset="son-tra"` on `<html>` to switch primary accents to **Sơn Trà Canopy Green**.

### Quality & Visual QA Scripts

```bash
pnpm check:contrast  # 56/56 WCAG 2.2 AA semantic pairs (light & dark)
pnpm check:svg       # 74/74 SVG 24x24 currentColor hygiene
pnpm check:bundle    # Gzip size budgets
pnpm render:qa       # Render SVG banners & icon contact sheets via rsvg-convert & resvg
pnpm build:docs && pnpm qa:browser  # Real Chromium 4-matrix (EN/VI x Light/Dark) + axe-core QA
```
