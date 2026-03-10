# AGENTS.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Overview

This is `@flance/bardge-design-system`, a React 19 component library built with Tailwind CSS v4 and bundled via Vite 7 as a distributable package (ESM + CJS + type declarations). It is consumed by other Flance-Inc applications.

## Commands

- `yarn install` — install dependencies
- `yarn dev` — start Vite dev server for local component testing
- `yarn build` — type-check (`tsc -b`) then build the library to `dist/` (outputs `index.mjs`, `index.cjs`, `index.d.ts`, `style.css`)
- `yarn lint` — run ESLint across the project
- `yarn preview` — preview the built output

There is no test runner configured in this project.

## Architecture

### Library entry point

`src/index.ts` re-exports every public component and its Props interface. Any new component **must** be added here to be part of the published package.

### Tailwind CSS v4 — no config file

There is **no `tailwind.config.js`**. All theme tokens (colors, typography, gradients) are defined via the `@theme` directive in `src/styles/index.css`. The Tailwind Vite plugin (`@tailwindcss/vite`) handles processing.

### Design token conventions

- Colors use the `brg-*` namespace (e.g. `bg-brg-purple-700`, `text-brg-black-800`). Never use raw hex values in components — always reference the token classes.
- Semantic mappings exist for text (`text-primary`, `text-secondary`, `text-disabled`, `text-placeholder`), backgrounds (`background-page`), and statuses (`status-success`, `status-error`, `status-warning`, `status-info`).
- Typography tokens follow `text-heading-{xxl..xs}` and `text-body-{xl..xs}` naming. The font is Inter, loaded via local `.ttf` files in `src/styles/`.

### Icon system

`src/components/Icon.tsx` uses `import.meta.glob` to lazy-load SVGs from `src/assets/icons/solid/`. Components reference icons by name string (e.g. `<Icon name="home" />`), not by importing SVG files directly.

### Component patterns

- **Floating labels** (Input, Textarea): Use CSS-only `:focus-within` + `:not(:placeholder-shown)` via Tailwind `peer` classes. The `placeholder=" "` (space) is required on the input for this to work. Do not add JS state to track input value for label animation.
- **Intent/state mapping**: Components like Chip, Alert, Toast use an `intent` prop with a static mapping object that returns the correct Tailwind classes. Do not dynamically construct class names.
- **Interactive cards** (CheckboxCard, RadioCard): The outer `<label>` wraps the control, using `:has(:checked)` (`has-[:checked]:`) to style the container on selection.
- **Button variant matrix**: 3 variants × 3 sizes × 2 color schemes, with a separate disabled branch. See `Button.tsx` for the mapping structure.

### Build configuration

`vite.config.ts` configures library mode with `react`, `react-dom`, `react/jsx-runtime`, and `react-router` as external dependencies. `vite-plugin-dts` generates type declarations.

## Coding rules

- Prefer **named exports** for components. If a component uses `export default`, it must still have a named re-export in `src/index.ts`.
- Export the component's `Props` interface alongside the component (e.g. `export interface ButtonProps`).
- TypeScript strict mode is on with `noUnusedLocals` and `noUnusedParameters` — the build will fail on unused variables.
- Do not add global CSS outside `src/styles/index.css`. Components must be self-contained via Tailwind utility classes.
- `src/index.css` is the Vite dev server's root stylesheet (not part of the library build).
