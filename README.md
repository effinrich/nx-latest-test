# nx-latest-test

Nx workspace that contains a small Next.js “dashboard” app and a shared UI component library used by the app and Storybook.

## What’s in this repo

- **`apps/dashboard`**: Next.js (App Router) application.
- **`libs/ui`**: Shared component library published/consumed as `@tidy/ui`.
- **`apps/dashboard-e2e`**: Playwright E2E tests for the dashboard.

## Tech stack (high level)

- **Monorepo/build system**: Nx (`nx.json`, `@nx/*` plugins)
- **App**: Next.js `~16.1.x` + React `^19`
- **UI library**: React components (Radix UI primitives + `lucide-react`)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/postcss`) + `tw-animate-css`
- **Component dev**: Storybook `10.x` (Next.js framework)

## Getting started

Install dependencies:

```bash
npm install
```

Run the dashboard app:

```bash
npm run dev
```

Then open `http://localhost:3000`.

## Common commands

All root scripts delegate to Nx targets.

- **Dashboard dev**: `npm run dev`
- **Dashboard prod start**: `npm run start`
- **UI build**: `npm run build`
- **Storybook (UI)**: `npm run storybook`
- **Build Storybook (UI)**: `npm run build-storybook`
- **Lint**: `npm run lint`
- **Typecheck**: `npm run check`
- **Unit tests**: `npm run test`
- **E2E tests**: `npm run e2e`

## Notes / repo conventions

### `@tidy/ui` package shape

The `libs/ui/package.json` export map exposes:

- **`@tidy/ui`**: main UI entrypoint
- **`@tidy/ui/styles`**: global styles entrypoint (Tailwind v4 + tokens)
- **`@tidy/ui/server`**: server-only entrypoint for Next.js Server Components

### Tailwind v4 in this repo

Tailwind v4 is configured via CSS imports (see `libs/ui/src/styles/globals.css`) and uses CSS-first tokens via `tokens-theme.css`.

### Storybook MDX blocks (Storybook 10)

Storybook 10 no longer uses `@storybook/blocks` as a separately-installable package. MDX files should import blocks from:

```ts
import { Canvas, Meta, ArgTypes } from '@storybook/addon-docs/blocks';
```

## Project layout

```text
apps/
  dashboard/          # Next.js app
  dashboard-e2e/      # Playwright tests
libs/
  ui/                 # UI library + Storybook
```
