# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # start dev server
npm run build     # tsc + vite build
npm run lint      # eslint
npm run preview   # preview production build
```

No test runner is configured.

## Architecture

This is a React + TypeScript + Vite app that showcases design patterns interactively. Each pattern has a dedicated page with two panels: **Estructura** (code walkthrough) and **Demo interactiva** (live demo).

### Routing

Routes are registered in three coordinated files — all three must be updated when adding a new pattern:

| File | Purpose |
|---|---|
| `src/routes/mapRoutes.ts` | Route path constants |
| `src/routes/lazyComponents.ts` | Lazy imports of page components |
| `src/routes/routes.ts` | Array consumed by the router |

The home grid of pattern cards is driven by `src/modules/constants/patters.ts` — add an entry there to make a card appear on the home page.

### Module structure

Each pattern lives in `src/modules/<pattern>/` and follows this layout:

```
factory/
  factory.page.tsx          # entry — renders <PatternPlayground>
  factory.modules.scss
  components/
    factoryResume/          # left panel: description + code blocks
    factoryDemo/            # right panel: interactive demo
    <shape>/                # individual renderable pieces
  factory/
    figure.factory.tsx      # factory function
  interfaces/
  enum/
  constant/
```

### Shared layout

`PatternPlayground` (`src/common/components/patternPlayground/`) is the shell for every pattern page. It receives two render props:

```tsx
<PatternPlayground
  showcase={() => <FactoryResume />}   // left panel
  demo={() => <FactoryDemo />}         // right panel
/>
```

It renders `BackNav` at the top and a two-column CSS Grid below. On desktop (`> 768px`) each panel scrolls independently with a custom styled scrollbar. On mobile the grid collapses to one column and height is unconstrained.

### Styling

- **Design tokens** live in `src/styles/_variables.scss`. Import with `@use '../../../styles/variables' as *` (adjust depth). Never hardcode colors — use the variables.
- **CSS Modules** (`.module.scss`) per component. Use `classnames/bind` for conditional classes: `const cx = classNames.bind(styles)`.
- **Palette**: dark navy backgrounds (`$bg-base` → `$bg-overlay`), indigo accent (`$color-primary: #6366f1`), violet secondary (`$color-secondary: #a78bfa`).
- **Breakpoints**: `$bp-sm: 576px`, `$bp-md: 768px`, `$bp-lg: 1200px` — mobile-first (`min-width`).

### TypeScript constraints

The tsconfig has `erasableSyntaxOnly: true` — **`enum` declarations are disallowed** because they generate runtime code incompatible with bundler-mode type stripping. Workaround: add `// @ts-nocheck` at the top of the file if an enum is strictly needed (see `src/modules/factory/enum/figure.ts`). Prefer `type` unions instead.

`verbatimModuleSyntax: true` is also enabled — always use `import type` for type-only imports.
