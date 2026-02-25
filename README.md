# Bardge Design System

The Bardge Design System is a modern, responsive React UI component library built with Tailwind CSS v4. It provides a cohesive set of accessible and reusable components configured to match the Flance-Inc brand guidelines.

## Features

- **Tailwind CSS v4 Native Variables:** All design tokens (colors, typography) are built into our customized `@theme` configuration without the need for an external config file.
- **Robust Component Architecture:** Includes Buttons, Form controls, Feedback/Status (Banners, Alerts, Chips, Toasts), Navigation menus, Pagination, and Statistical Cards.
- **TypeScript Support out of the box:** Shipped with comprehensive `.d.ts` types via `vite-plugin-dts`.
- **Flexible Modules:** Escapes vendor-lock by shipping both standard ES modules and CommonJS formats.

## Table of Contents

- [Typography](#typography)
- [Colors](#colors)
- [Components](#components)
  - [Buttons](#buttons)
  - [Form Controls](#form-controls)
  - [Feedback & Status](#feedback--status)
  - [Navigation & Pagination](#navigation--pagination)
  - [Cards](#cards)

---

## Typography

Built exclusively on the **Inter** typeface (Regular, Medium, SemiBold, Bold).

- **Headings (XXL to XS)**: Scaled from `4rem` down to `1.5rem` with matching logical line heights.
- **Body Text (XL to XS)**: Scaled from `1.25rem` down to `0.75rem` for readable interface text.

## Colors

Our core palette leverages custom nested scales:

- **Primary / Brand**: `brg-purple` (base: `#581AA2`)
- **Action**: `brg-pink` (base: `#E0186B`) and `brg-blue` (base: `#086AF4`)
- **Neutrals**: `brg-black` (base: `#0D1620`) and generic Whites.
- **Semantic Intents**:
  - Success/OnTrack: `brg-green`
  - Warning/Pending: `brg-yellow` and `brg-orange`
  - Danger/Failed: `brg-red`

---

## Components

### Buttons

A reusable `Button` component exactly mirroring the Figma component properties.

**Props API:**

- `variant`: `Primary` | `Outline` | `Filled` (default: `Primary`)
- `size`: `Large` | `Mid` | `Small` (default: `Large`)
- `color`: `Brand` | `Core I` (default: `Brand`)
- `leadingIcon`: `ReactNode` (optional)
- `trailingIcon`: `ReactNode` (optional)
- `disabled`: `boolean` (optional)

### Form Controls

#### Input / Textarea

Implements a Floating Label architecture.

- **Props**: `label`, `type` (text, email, password, search, tel), `state` (isEnabled, isFocused, isError, isDisabled), `leadingIcon`, `trailingIcon`, `helperText`.

#### Selection Controls

- **`Checkbox`**: Standard multi-select box.
- **`Radio`**: Standard single-select circle with inner dot.
- **`Toggle`**: On/off pill switch with smooth layout transitions.
- **`CheckboxCard` / `RadioCard`**: Outer container acting as an interactive label that changes background/border styles upon selection.

### Feedback & Status

- **`Banner`**: Useful for informational messages with actionable buttons and an `x` close utility.
- **`Alert`**: Static page warnings or errors (`warning` | `error` intents) taking full-width container blocks.
- **`Toast`**: Floating success/error fixed-width alerts (`success` | `error` intents).
- **`Chip`**: Highly flexible tags.
  - **intents**: `neutral`, `onTrack`, `success`, `pending`, `danger`, `extra`
  - **variants**: `status` (colored dot), `input` / `filter` (removable cross icon), `label` (pink solid bg).

### Navigation & Pagination

- **`NavSideWeb`**: Advanced left-sidebar implementing role-based (`Provider`, `Reseller/Business`) routing lists and logotypes.
- **`TopNavWeb`**: Main sticky app bar displaying headers, profile actions, and notification bells.
- **`Pagination`**: Contains suite wrapping `PaginationControl` functionality (Next, Prev, First, Last) alongside a `PaginationResultPerPage` selector.
- **`DropdownLink`**: Intended for overlay menus, handles active/hover states and optional multiple selection logic (injects Checkboxes transparently).

### Cards

- **`StatCard`**: Dashboard metric grid cells integrating background masking graphics dynamically with specific target themes (`red`, `brand`, `green`).
- **`ActivityItem`**: Row-based list interface (e.g., transaction history) integrating formatted currency, timestamps, and dynamically mapped `Chip` status tokens.
- **`FileUploader`**: Robust interactive drag-and-drop zone managing upload lifecycle states (`default`, `uploading`, `uploaded`, `error`).

---

## Development & Publishing

The repository runs using **Vite**.

```bash
# Install dependencies
yarn install

# Start Dev Server to test components
yarn dev

# Emit types and build bundled scripts
yarn build
```

**Export Formats:**
Exports mapped in `package.json` for seamless ESM/CJS usage pathing:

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
