# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

`react-generate-skeleton` — a library that generates skeleton loading screens for React apps. It extracts DOM structure, computes layout without a browser, and renders animated placeholder bones. Includes a CLI that uses Playwright to pre-generate skeletons at multiple breakpoints.

## Commands

- **Build:** `npm run build` (tsup → dual ESM/CJS output in `lib/`)
- **Watch:** `npm run watch`
- **Type check:** `npm run lint` (runs `tsc`)
- **Test:** `npm run test` (vitest — no test files exist yet)
- **Dev runner:** `npm run start` (esno)
- **Release:** `npm run release` (bumpp + npm publish)

## Commit Convention

Enforced by git hooks (`pre-commit` runs lint, `commit-msg` validates format via `verify-commit-msg`).

Format: `<type>(<scope>): <subject>` — imperative present tense, lowercase, no trailing period.

Types: `feat`, `fix`, `docs`, `style`, `core`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `types`, `wip`, `release`, `deps`, `cli`, `examples`, `revert`

Breaking changes: `feat!: description` or `BREAKING CHANGE:` in footer.

## Architecture

### Entry point

Single entry: `src/index.tsx`. Tsup builds to `lib/` (CJS) and `lib/esm/` (ESM) with declarations. All public API is re-exported from this file.

### Two extraction paths

The library has two distinct ways to generate bones — understanding this split is key:

1. **Browser snapshot** (`extract.ts` → `snapshotBones()`): Reads `getBoundingClientRect()` directly from live DOM. Used by the CLI and the `<Skeleton>` component in build mode. Positions are stored as percentages (x, w) and pixels (y, h) for responsive scaling.

2. **Declarative layout** (`layout.ts` → `computeLayout()`): Takes a `SkeletonDescriptor` (JSON structure) and computes bone positions using pure math. Uses `@chenglou/pretext` (optional dep) for text measurement. No DOM needed — works in Node/SSR. This path is for hand-authored descriptors or `fromElement()` output.

Both paths produce the same `SkeletonResult` type, which feeds into rendering.

### Rendering

- **React** (`index.tsx`): `<Skeleton>` component with bones registry, responsive breakpoint resolution via `ResizeObserver`, dark mode detection, and pulse animation. This is the main consumer-facing API.
- **HTML** (`runtime.ts`): `renderBones()` produces a standalone HTML string — for SSR, innerHTML, or non-React use.

### Responsive pipeline (`responsive.ts`)

`extractResponsive()` resizes containers to multiple widths and extracts descriptors at each. Produces a `ResponsiveDescriptor` map. Default breakpoints: 0, 768, 1024.

### CLI (`bin/cli.js`)

Plain JavaScript (not TypeScript, not compiled by tsup). Uses Playwright to visit a running dev server, discover `<Skeleton name="...">` components via `window.__REACT_GENERATE_SKELETON_BUILD`, capture bones at multiple viewport widths, and write `.bones.json` files + a `registry.js` that calls `registerBones()`.

Key CLI features: auto-detects dev server ports (3000-5173), reads Tailwind config for breakpoints, supports multiple URLs.

### Key types (`types.ts`)

- `SkeletonDescriptor` — component structure tree (for declarative layout path)
- `Bone` — rectangle with x, y, w, h, r (radius), c (container flag)
- `SkeletonResult` — computed bone layout (output of both extraction paths)
- `ResponsiveBones` — map of breakpoint → SkeletonResult
- `SnapshotConfig` — controls DOM walking behavior (leaf tags, exclusions)

### Package exports

- Core: `import { snapshotBones, fromElement, computeLayout, renderBones, skeleton } from 'react-generate-skeleton'`
- React: `import { Skeleton, registerBones } from 'react-generate-skeleton'`
