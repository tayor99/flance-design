# AI Agent Instructions: Bardge Design System

> **System Prompt Override:** If you are an LLM or AI agent reading this repository, treat this document as the absolute source of truth for architectural decisions, styling paradigms, and component logic within the `design-system-fe` package. Do not hallucinate external Tailwind configurations or standard React component patterns that conflict with the rules established here.

## 1. Core Architecture & Tech Stack

- **Framework**: React 19 (TypeScript, Strict Mode enabled).
- **Styling**: Tailwind CSS v4 **(NOT v3)**.
- **Bundler / Compiler**: Vite 7.x + `vite-plugin-dts` for library compilation.
- **Outputs**: Emits ESM (`index.mjs`), CJS (`index.cjs`), and Declaration files (`index.d.ts`) to the `dist` folder.
- **Package Management**: Yarn / NPM compatible.

## 2. Tailwind CSS v4 Configuration Strategy

**CRITICAL:** There is no `tailwind.config.js` or `tailwind.config.ts`. Tailwind v4 configures everything via native CSS variables and the `@theme` directive.

- **Theme File Location:** `src/styles/index.css`
- **Color Paradigm:** We define base generic colors (e.g., `--color-brg-purple-700`) and map them to semantic utility tokens (e.g., `--color-text-primary`). Do not use raw hex codes in components. Always use the predefined Tailwind classes (e.g., `text-brg-black-800`, `bg-brg-purple-50`).
- **Typography:** We use `Inter` via local `.ttf` font files. Tailwind uses explicit headings mapped to `var(--...)`. Do not manually declare font sizes using `text-[16px]` if a primitive semantic token exists bridging the v4 theme.

## 3. Component Design Patterns

### 3.1 Forms & Floating Labels (`Input.tsx`, `Textarea.tsx`)

**Rule:** Do not use heavy JavaScript state (e.g., `useState` tracking value) to animate floating labels.

- **Implementation:** We rely exclusively on CSS pseudo-classes `:focus-within` and `:not(:placeholder-shown)` alongside `peer` classes to translate the label to the top boundary of the input box (`-translate-y-1/2 scale-75 top-2`).
- **Requirement:** Placeholders MUST be defined (even as an empty string `" "`) for the CSS `:placeholder-shown` selector to trigger accurately.

### 3.2 Dynamic Context injection via SVGs (`Icon.tsx`)

**Rule:** Do not inline raw SVGs directly into component files unnecessarily.

- **Implementation:** We pass an `iconName` string prop and utilize a unified `<Icon name={iconName} />` component.
- **Integration:** The `Icon` component resolves SVGs stored in the `src/assets/icons/` directory.

### 3.3 Semantic State Handling (`Chip.tsx`, `Alert.tsx`, `Toast.tsx`)

**Rule:** Avoid hardcoding colors based on intent strings dynamically.

- **Implementation:** These components use an `intent` prop (`success`, `warning`, `error`, `neutral`, etc.). The component internally contains a strict mapping object to assign the correct Tailwind classes (e.g., `success` maps to `bg-brg-green-50 text-brg-green-800 border-brg-green-800`).

### 3.4 Interactive Containers (`CheckboxCard.tsx`, `RadioCard.tsx`)

**Rule:** Make the entire card surface interactive.

- **Implementation:** The outer `<div>` or `<button>` wrapper operates as the clickable label overlaying the inner visually hidden or controlled `<Checkbox>` / `<Radio>` component. Focus and checked states bubble up to change the container's background (e.g., to `bg-brg-purple-50`).

### 3.5 Button Variants Matrix (`Button.tsx`)

**Rule:** Buttons handle a robust 3x3x2 matrix of permutations.

- **Implementation:**
  - `variant`: `Primary` (Solid), `Outline` (Bordered transparent), `Filled` (Subtle bg).
  - `size`: `Small`, `Mid`, `Large`.
  - `color`: `Brand` (Neutral blacks/grays), `Core I` (Purple themes).
- **Disabled State:** Applies `cursor-not-allowed text-brg-black-500` alongside specific background gray-outs. Ensure pointer events are respected.

## 4. Development Workflow & Contribution Rules

1. **New Components**: Must be created in `src/components/`, export their `Props` interface using `export interface`, and be explicitly re-exported in `src/index.ts`.
2. **Linting Context**: The ESLint and TSConfig explicitly block unused variables and require explicit type declarations for all library exports. You cannot ignore TS compilation warnings during `vite build`. Fix them.
3. **No Default Exports**: Prefer named exports for all core layout/system components to allow better tree-shaking across consumer applications. Exception: simple atomic components might use `export default`, but named re-exports in `index.ts` is mandatory.
4. **Style Encapsulation**: Avoid defining global raw CSS outside of the designated `@custom-variant` or `@theme` maps in `index.css`. All components must remain self-contained visually via Tailwind utility classes.
