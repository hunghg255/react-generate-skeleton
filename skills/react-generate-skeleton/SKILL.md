---
name: react-generate-skeleton
description: Guide for using react-generate-skeleton — a tool that auto-generates pixel-perfect skeleton loading screens from your real React DOM. Use when user asks to add skeleton loading to a React component, generate skeleton screens automatically from DOM, use react-generate-skeleton CLI, wrap a component with Skeleton, or set up a bones registry for loading placeholders.
license: MIT
metadata:
  author: hunghg255
  source: https://github.com/hunghg255/react-generate-skeleton
---

# react-generate-skeleton

Generates pixel-perfect skeleton loading screens by snapshotting your real DOM — no manual measurement or hand-tuned placeholders needed.

## How It Works

1. Wrap your component with `<Skeleton name="..." loading={...}>`
2. Run `npx react-generate-skeleton build` — snapshots the DOM and generates "bones" (position data)
3. Import the registry once — every skeleton auto-resolves from that point on

## Install

```bash
npm install react-generate-skeleton
# or
pnpm add react-generate-skeleton
```

## Step-by-Step Setup

### Step 1: Wrap your component

```tsx
import { Skeleton } from 'react-generate-skeleton'

function BlogPage() {
  const { data, isLoading } = useFetch('/api/post')

  return (
    <Skeleton name="blog-card" loading={isLoading}>
      {data && <BlogCard data={data} />}
    </Skeleton>
  )
}
```

### Step 2: Run the CLI to generate bones

Make sure your dev server is running first, then:

```bash
npx react-generate-skeleton build
# auto-detects dev server

# or specify URL explicitly:
npx react-generate-skeleton build http://localhost:3000

# custom breakpoints and output path:
npx react-generate-skeleton build --breakpoints 390,820,1440 --out ./public/bones
```

### Step 3: Import the registry once (e.g. in `app/layout.tsx`)

```ts
import './bones/registry'
```

Done — every `<Skeleton name="...">` now shows a pixel-perfect skeleton on load.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `name` | `string` | required | Unique identifier for this skeleton — must match what the CLI captured |
| `loading` | `boolean` | required | When `true`, shows skeleton; when `false`, shows real content |
| `color` | `string` | `#e0e0e0` | Fill color for the skeleton bones |
| `animate` | `boolean` | `true` | Enable pulse shimmer animation |
| `snapshotConfig` | `object` | — | Control which elements are included in the snapshot |

## CLI Options

```bash
npx react-generate-skeleton build [url] [options]
```

| Option | Description |
|---|---|
| `[url]` | Dev server URL (auto-detected if omitted) |
| `--breakpoints` | Comma-separated widths in px (default: `375,768,1280`) |
| `--out` | Output directory for generated bones (default: `./bones`) |

## Gotchas

- **Run the dev server before the CLI** — `react-generate-skeleton build` needs the app running to snapshot the DOM via `getBoundingClientRect()`. It will fail or produce empty bones if no server is reachable.
- **`name` must be unique per skeleton** — duplicate names cause skeletons to overwrite each other in the registry.
- **Import the registry exactly once** — importing it multiple times in different files is harmless but unnecessary. Best placed in the root layout file.
- **Bones are generated per breakpoint** — if you skip the `--breakpoints` flag, the default breakpoints (375, 768, 1280) are used. Skeletons will look wrong on screen sizes not captured.
- **Re-run the CLI after layout changes** — bones are snapshots of your DOM at build time. If you change the layout of a wrapped component, re-run the build command to update the bones.
- **`snapshotConfig` controls element inclusion** — by default all visible elements are included. Use `snapshotConfig` to exclude elements like ads, tooltips, or dynamic content that shouldn't appear in the skeleton.
- **`color` affects the base color; animation shimmers to a lighter shade** — pick a color that matches your app's background tone for a natural look.

See `references/patterns.md` for usage patterns.
