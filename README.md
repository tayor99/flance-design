# Bardge Design System

The Bardge Design System is a modern, responsive React UI component library built with Tailwind CSS v4. It provides a cohesive set of accessible and reusable components configured to match the Flance-Inc brand guidelines.

## Installation & Setup

```bash
# Install dependencies
yarn install

# Start Dev Server to test components locally
yarn dev

# Emit types and build bundled scripts for distribution
yarn build
```

---

## Design Tokens

### Colors

Our core palette leverages custom nested scales defined via Tailwind v4 CSS variables (`@theme` in `src/styles/index.css`):

- **brg-black**: 20, 50, 100, 200, 300, 400, 500, 600, 700, 800 (base: `#0D1620`)
- **brg-orange**: 20, 25, 50, 100, 200, 300, 400, 500, 600 (base: `#FF6B35`), 700, 800, 900
- **brg-pink**: 20, 25, 50, 100, 200, 300, 400, 500, 600 (base: `#E0186B`), 700, 800, 900
- **brg-purple**: 20, 25, 50, 100, 200, 300, 400, 500, 600, 700 (base: `#581AA2`), 800, 900
- **brg-yellow**: 20, 50, 100, 200, 300, 400, 500, 600 (base: `#FFED66`), 800, 900
- **brg-red**: 20, 50, 100, 200, 400, 500, 600, 700, 800 (base: `#EE0000`), 900
- **brg-blue**: 20, 25, 50, 100, 300, 400, 500, 700 (base: `#086AF4`), 800, 900
- **brg-green**: 20, 25, 50, 100, 600 (base: `#409D54`)

**Semantic Color Maps:**
We abstract colors based on intent to allow theming without touching structural code:

- `--color-text-primary`: `var(--color-brg-black-800)`
- `--color-text-secondary`: `var(--color-brg-black-600)`
- `--color-text-disabled`: `var(--color-brg-black-300)`
- `--color-text-placeholder`: `var(--color-brg-black-400)`
- `--color-background-page`: `var(--color-brg-black-20)`

### Typography

Built exclusively on the **Inter** typeface (Regular, Medium, SemiBold, Bold).

- **Heading XXL**: `font-size: 4rem; line-height: 4.75rem;`
- **Heading XL**: `font-size: 3.5rem; line-height: 4.25rem;`
- **Heading LG**: `font-size: 2.5rem; line-height: 3rem;`
- **Heading MD**: `font-size: 2.25rem; line-height: 2.75rem;`
- **Heading SM**: `font-size: 2rem; line-height: 2.5rem;`
- **Heading XS**: `font-size: 1.5rem; line-height: 2rem;`
- **Body XL**: `font-size: 1.25rem; line-height: 1.875rem;`
- **Body LG**: `font-size: 1.125rem; line-height: 1.75rem;`
- **Body MD**: `font-size: 1rem; line-height: 1.5rem;`
- **Body SM**: `font-size: 0.875rem; line-height: 1.25rem;`
- **Body XS**: `font-size: 0.75rem; line-height: 1.125rem;`

---

## Component Architecture Reference

### Button (`Button.tsx`)

A reusable `Button` component exactly mirroring the Figma component properties.

**Props API:**

- `variant`: `'Primary' | 'Outline' | 'Filled'` (default: `'Primary'`)
- `size`: `'Large' | 'Mid' | 'Small'` (default: `'Large'`)
- `color`: `'Brand' | 'Core I'` (default: `'Brand'`)
- `leadingIcon`: `ReactNode` (optional)
- `trailingIcon`: `ReactNode` (optional)
- `disabled`: `boolean` (optional)

**Styling Logic:**

- **Base:** `font-medium flex items-center justify-center gap-2 rounded-lg transition-colors`
- **Sizes:** Small (`px-8 py-3 text-body-sm`), Mid (`px-8 py-4 text-body-md`), Large (`px-8 py-4 text-body-lg`)
- **Variant x Color (Brand):**
  - `Primary`: `bg-brg-black-800 text-brg-white hover:bg-brg-black-700`
  - `Outline`: `border border-brg-black-800 text-brg-black-800 hover:bg-[#f3f3f4]`
  - `Filled`: `bg-brg-black-100 text-brg-black-800 hover:bg-brg-black-200`
- **Disabled State:** Applies `cursor-not-allowed opacity-100 text-brg-black-500` overlays depending on variant mapping.

### Input (`Input.tsx`) & Textarea (`Textarea.tsx`)

Implements a strict Floating Label architecture.

- **Props**: `label`, `type`, `state` (isEnabled, isFocused, isError, isDisabled), `leadingIcon`, `trailingIcon`, `helperText`.
- **Logic**: Uses pure CSS `:focus-within` and `:not(:placeholder-shown)` to transform the label to the top (12px text) when the input is filled or active, avoiding heavy JavaScript tracking.
- **Styling**: Borders map to `border-brg-black-200` (Enabled), `border-brg-purple-700` (Focused), and `border-[#ee0000]` (Error).

### Selection Controls (`Checkbox.tsx`, `Radio.tsx`, `Toggle.tsx`)

- **Checkbox**: `size-[20px] rounded-[4px]` with custom SVG checkmark on checked state, uses `bg-brg-black-800`.
- **Radio**: `size-[20px] rounded-[10px]` (full rounded) with inner circle representation.
- **Toggle**: `w-[24px]` rounded pill with custom on/off transitions.

### Selection Cards (`CheckboxCard.tsx`, `RadioCard.tsx`)

Outer containers acting as interactive labels, expanding the touch/click radius of embedded selection controls.

- **API**: `checked`, `title`, `subtext` (optional), `disabled`
- **CheckboxCard Logic**: Outer container changes background to `bg-brg-purple-50` and border to `border-brg-purple-700` when checked.
- **RadioCard Logic**: Outer container changes background to `bg-brg-purple-25` and border to `border-brg-purple-700` when checked.

### Feedback & Status (`Banner.tsx`, `Chip.tsx`, `Toast.tsx`, `Alert.tsx`)

- **Banner**: For informational messages. Props: `heading`, `text`, `actionButton`, `actionLink`, `onClose`. Employs dashed `border-brg-blue-700` strokes.
- **Chip**: Highly flexible status tags supporting 10 underlying states.
  - _Intents_: `neutral`, `onTrack`, `success`, `pending`, `danger`, `extra`
  - _Variants_: `status` (colored dot), `input` / `filter` (removable cross icon), `label` (pink solid bg).
- **Toast**: Fixed width (`327px`) floating alerts. Props: `intent` (`success` | `error`).
- **Alert**: Static page warnings or errors taking full-width container blocks. Props: `intent`, `heading`, `text`, `actionButton`, `bottomLinks`. `Warning` applies `bg-brg-yellow-50` while `Error` applies `bg-brg-red-50`.

### Navigation (`NavSideWeb.tsx`, `TopNavWeb.tsx`, `BtnGradient.tsx`, `DropdownLink.tsx`)

- **BtnGradient**: Reusable CTA button featuring specific linear gradient overlays built on `bg-brg-purple-700` combined with `Inter:Medium` typography.
- **DropdownLink**: Multi-state links for dropdowns (`Default`, `onHover`, `Selected`). Injects checkboxes automatically if `isMultiple` is set to true.
- **NavSideWeb**: Left-sidebar layout wrapper implementing role-based (`Provider`, `Reseller/Business`) grouped routing lists and static brand Logotypes.
- **TopNavWeb**: Main App bar managing document headers, user profile dropdowns, and notification badging logic.

### Pagination (`Pagination.tsx`)

A suite of components to handle paginated responses natively tailored to the brand spacing.

- **PaginationControl**: Action buttons (Back, Next, First, Last).
- **PaginationResultPerPage**: Formatted Chevron dropdown trigger displaying items-per-page.
- **Pagination**: Grid layout wrapper combining both control clusters alongside stringified counts.

### Data Dashboard Widgets (`StatCard.tsx`, `ActivityItem.tsx`, `FileUploader.tsx`)

- **StatCard**: Metric grids (e.g., "Expired Passes: 8934") that integrate a background masking layered graphic utilizing branded color injections via the `theme` prop (`red`, `brand`, `green`).
- **ActivityItem**: Flex row component representing items in client lifecycle histories. Displays formatted currency, relational timestamps, and integrates dynamic mapped `Chip` components to denote status (`success`, `warning`, `error`, `default`).
- **FileUploader**: Advanced, fully specified visual drag-and-drop zone with internal UI mapping for precise interactions (`default`, `uploading`, `uploaded`, `error`), along with distinct action triggers (`Change file`, `Replace file`).

---

## Technical Export Maps

By consuming this library in any standard React scaffold, modern bundlers automatically resolve the appropriate file type via the `package.json` exports block:

```json
{
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.mjs",
      "require": "./dist/index.cjs"
    },
    "./style.css": "./dist/style.css"
  }
}
```

**⚠️ Integration Requirement:** Make sure your target application imports the bundled styles file into the root entry point (e.g., `main.tsx` or `_app.tsx`):

```typescript
import "@flance/bardge-design-system/style.css";
```
