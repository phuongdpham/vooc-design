# Vooc Design System

Modern, concise, accessible UI/UX design system with first-class **Light/Dark** theming and **English/Vietnamese** (`en-US` / `vi-VN`) support.

## Packages

- `packages/tokens` (`@vooc/tokens`): W3C DTCG v2025.10 tokens, OKLCH palettes, native CSS `light-dark()` + Tailwind CSS v4 `@theme`, TypeScript tokens, Figma export, and automated WCAG 2.2 AA contrast audit.
- `packages/icons` (`@vooc/icons`): Curated 24x24 stroke icons + Vooc brand SVGs, SVGO pipeline, SVG sprite, tree-shakeable React components, and `resvg` visual contact sheets.
- `packages/ui` (`@vooc/ui`): Accessible React 19 + TypeScript components built on Base UI and Tailwind CSS v4, with built-in `ThemeProvider` and bilingual `LocaleProvider`.
- `apps/docs`: Storybook interactive documentation with live Light/Dark and EN/VI toolbar switchers.

## Scripts

```bash
pnpm install
pnpm build
pnpm check:contrast
pnpm test
pnpm storybook
```
