<!-- nx configuration start-->
<!-- Leave the start & end comments to automatically receive updates. -->

# General Guidelines for working with Nx

- For navigating/exploring the workspace, invoke the `nx-workspace` skill first - it has patterns for querying projects, targets, and dependencies
- When running tasks (for example build, lint, test, e2e, etc.), always prefer running the task through `nx` (i.e. `nx run`, `nx run-many`, `nx affected`) instead of using the underlying tooling directly
- Prefix nx commands with the workspace's package manager (e.g., `pnpm nx build`, `npm exec nx test`) - avoids using globally installed CLI
- You have access to the Nx MCP server and its tools, use them to help the user
- For Nx plugin best practices, check `node_modules/@nx/<plugin>/PLUGIN.md`. Not all plugins have this file - proceed without it if unavailable.
- NEVER guess CLI flags - always check nx_docs or `--help` first when unsure

## Scaffolding & Generators

- For scaffolding tasks (creating apps, libs, project structure, setup), ALWAYS invoke the `nx-generate` skill FIRST before exploring or calling MCP tools

## When to use nx_docs

- USE for: advanced config options, unfamiliar flags, migration guides, plugin configuration, edge cases
- DON'T USE for: basic generator syntax (`nx g @nx/react:app`), standard commands, things you already know
- The `nx-generate` skill handles generator discovery internally - don't call nx_docs just to look up generator syntax

<!-- nx configuration end-->

## Learned User Preferences

- When Storybook mirrors the Next.js dashboard, import framework types from `@storybook/nextjs` (e.g. `Meta`, `StoryObj`, `Preview`) rather than `@storybook/react-vite` unless the library is intentionally Vite-only.

## Learned Workspace Facts

- In `libs/ui`, `tsconfig.lib.json` excludes `**/*.stories.tsx`, `**/*.stories.jsx`, and `**/*.stories.mdx` (not only `*.stories.ts` / `*.stories.js`) so story files are type-checked via `tsconfig.storybook.json` with modern module resolution for Storybook 10 `package.json` exports.
- Storybook cannot render async React Server Components as the story `component`; stories should target a synchronous view component, with the async RSC remaining for Next.js via `@tidy/ui/server`.
- `libs/ui/src/lib/chart.tsx` must be a Client Component (`"use client"`) because `recharts` uses `createContext`; it must not be `"use server"`.
- When a page is a Server Component, it can’t pass function props into Client Components (e.g. a `formatter` callback); either move the function into the client component or make the caller a Client Component.
- Tailwind v4 in this repo uses `@tailwindcss/postcss`, `@import 'tailwindcss'` with CSS-first tokens (`@theme`, `@source`, shared `libs/ui/src/styles/tokens-theme.css`), and `tw-animate-css` for animation utilities.
- Root `biome.json` should set `css.parser.tailwindDirectives: true` so Biome accepts Tailwind v4 at-rules in CSS.
- `@storybook/addon-docs` must appear in `libs/ui/.storybook/main.ts` `addons` (not only in `package.json`) for Docs tab and sidebar docs routes.
- On Windows, Nx errors like `EPERM` when cleaning `.nx/workspace-data` usually mean a lock on the workspace DB—run `pnpm exec nx daemon --stop`, stop other `nx`/dev processes and IDE integrations, then delete `.nx/workspace-data` or run `pnpm exec nx reset`.
