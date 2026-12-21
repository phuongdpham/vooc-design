# Vooc Design System · Hệ thống thiết kế Vooc

Modern, concise, accessible UI/UX design system inspired by Vietnam's **Voọc chà vá chân nâu** (Red-shanked douc langur). Built with **W3C DTCG v2025.10** OKLCH tokens, native CSS `light-dark()`, **React 19 + Base UI + Tailwind CSS v4**, and first-class **English / Tiếng Việt** typography and i18n.

---

## Packages (GitHub Packages)

| Package | Purpose |
|---|---|
| `@phuongdpham/vooc-tokens` | 166 W3C DTCG OKLCH tokens (`tokens.css`, Tailwind v4 `@theme`, typed TS, Figma Variables JSON, `son-tra.css` preset) + WCAG 2.2 AA contrast audit (56/56 pairs) |
| `@phuongdpham/vooc-icons` | 74 SVGO-optimized 24×24 stroke icons + custom `vooc-mark`, React TSX components, raw SVGs, and `<symbol>` sprite |
| `@phuongdpham/vooc-ui` | 55+ accessible React 19 components built on Base UI with `ThemeProvider`, `LocaleProvider` (`en` / `vi`), Vietnamese NFC normalization, accent-insensitive search, and `vi-VN` collation |
| `apps/docs` | Storybook 11 workbench with live Light/Dark, Chân nâu/Sơn Trà preset, and EN/VI toolbar switchers |
| `examples/vanilla-html` | Zero-framework HTML/CSS consumer using `@phuongdpham/vooc-tokens/css` directly |

---

## Install in an External Repo (GitHub Packages)

1. Add a `.npmrc` to your consumer repo:

```ini
@phuongdpham:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

2. Export a GitHub Personal Access Token with `read:packages` (`export NODE_AUTH_TOKEN=ghp_...`) and install:

```bash
pnpm add @phuongdpham/vooc-ui @phuongdpham/vooc-icons
```

3. Import styles and wrap your app in `<VoocProvider>`:

```tsx
import '@phuongdpham/vooc-ui/fonts.css';
import '@phuongdpham/vooc-ui/styles.css';
// Optional green preset:
// import '@phuongdpham/vooc-tokens/presets/son-tra.css';

import { Button, VoocProvider, ThemeSwitcher, LanguageSwitcher } from '@phuongdpham/vooc-ui';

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

---

## Switching Theme & Preset (CSS-First)

- Light / Dark: set `data-theme="light"` or `data-theme="dark"` on `<html>` (defaults to OS `prefers-color-scheme`).
- Preset: default is **Chân nâu** (chestnut rust `#A12F10`). Set `data-preset="son-tra"` on `<html>` to switch primary accents to **Sơn Trà Canopy Green**.

---

## Local Development & Releasing

Requires **Node.js 26 LTS** (`.nvmrc`) and `pnpm`.

```bash
pnpm install
pnpm build
pnpm test            # WCAG contrast + SVG hygiene + Vitest & axe-core
pnpm check:bundle    # Verify gzip bundle size budgets
pnpm storybook       # Interactive docs at http://localhost:6006
pnpm build:docs && pnpm qa:browser  # Real Chromium 4-matrix (EN/VI x Light/Dark) + axe-core QA
```

### Publish a New Version

1. Bump `"version"` across `packages/{tokens,icons,ui}/package.json` and push to `main`.
2. Open the GitHub **Releases** page → **Draft a new release**, pick a matching tag (e.g. `v0.2.0`), and click **Publish release**.
3. GitHub Actions (`.github/workflows/release.yml`) automatically verifies the tag matches all 3 `package.json` versions, runs tests and bundle checks, and publishes to GitHub Packages.
