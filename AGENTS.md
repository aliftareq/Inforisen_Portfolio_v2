<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project Overview

This is the portfolio website for **Inforisen UG**, a software company. It primarily serves marketing and portfolio pages (home, about, and related static pages) and rarely talks to an external backend API (e.g. the blog).

Stack and design workflow:

- Tailwind CSS and shadcn/ui are the component library and design system.
- Custom color variables live in `globals.css` so tokens can match the Figma design.
- Frontend UI is built from Figma frames created by the design team; use the Figma MCP to reference those frames when implementing components.

## Image Assets

Images from Figma (backgrounds, graphics, icons) are manually downloaded into `public/images/pages/{page}/` on a per-page basis (e.g. `public/images/pages/home/`).

When the app supports dark mode, each page folder may contain at most these three subfolders:

- `white/` — light-mode assets
- `dark/` — dark-mode assets
- `shared/` — assets used in both themes

When the app does not support dark mode, store all images directly under the page directory (e.g. `public/images/pages/home/`) with no theme subfolders.

## Global Rules

- Always use the custom `LinkTo` component instead of importing `Link` from `next/link` directly. `LinkTo` is a wrapper around `next/link` and supports the same props (`href` etc.). If it's missing a prop or behavior you need, extend `LinkTo` itself rather than falling back to `next/link` directly.

## Project Directory Structure (Next.js App Router)

This project follows a strict, opinionated folder structure. Always adhere to it when creating, moving, or refactoring files. Do not deviate from this structure without explicit instruction. Note that the project has **no `src/` folder** — all top-level folders live at the repository root.

### Rules

1. **`app/` is routing-only.** Only place `page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`, `route.ts`, and route groups/segments here. Never put business logic, data-fetching utilities, or reusable components directly in `app/` outside of colocated private folders.

2. **Colocate route-specific components** in a `_components/` private folder inside the relevant route segment (e.g. `app/(pages)/about/_components/`). The underscore prefix opts the folder out of routing — never omit it.

3. **All public-facing pages live in the `app/(pages)/` route group.** Route groups `(groupName)` organize routes without affecting the URL. Create new pages (home sections, about, services, portfolio/projects, contact, blog, etc.) as segments inside `(pages)`. Only introduce another route group if explicitly instructed.

4. **Shared, reusable components** go in `components/`:
   - `components/ui/` — low-level design-system primitives (shadcn/ui buttons, inputs, etc.)
   - `components/shared/` — higher-level components composed from `ui/` and used across multiple pages (e.g. header, footer, section wrappers, `LinkTo`)

5. **Framework-agnostic logic** (API wrappers, validation schemas, utility functions, constants/config) goes in `lib/`.

6. **Shared TypeScript types** go in `types/` (e.g. `types/shared/` for cross-page types such as navbar).

7. **Static content/data** (nav items, copy maps, mock lists) goes in `data/` (e.g. `data/shared/`).

8. **Custom hooks** go in `hooks/`.

9. **React context and app-wide providers** (theme provider, etc.) go in `providers/`.

10. **Static assets imported from code** (fonts, SVGs, or images imported as modules) go in `assets/`. Figma-exported page images still follow the `public/images/pages/{page}/` rules above; shared chrome assets (navbar, footer) go in `public/images/shared/`, and anything served by URL goes in `public/`.

11. **Additional stylesheets** beyond `app/globals.css` go in `styles/`. Design tokens and Tailwind theme variables stay in `globals.css`.

12. **Build/maintenance scripts** (one-off or CI helpers, not part of the app runtime) go in `scripts/`.

13. **Route handlers** live under `app/api/<resource>/route.ts`. The `app/health/` route is reserved for health checks.

14. When deciding where a new file goes, ask: "Is this routing, a route-specific UI piece, a shared UI piece, app-wide logic, a type, static data, a provider, or a static asset?" — then place it in the corresponding location above.

### Reference structure

```
.cursor/
app/
├── (pages)/
├── api/
├── health/
├── favicon.ico
├── globals.css
├── layout.tsx
├── not-found.tsx
└── page.tsx
assets/
components/
├── ui/
└── shared/
data/
├── shared/
hooks/
lib/
providers/
public/
├── images/
│   ├── pages/
│   └── shared/
scripts/
styles/
types/
├── shared/
.gitignore
components.json
README.md
```

If a new file doesn't clearly fit one of these locations, ask before creating it rather than guessing.

## Component Creation Policy (shadcn/ui)

Before creating any new UI component, always check whether a shadcn/ui component already covers the need. Never build a component from scratch if a suitable shadcn/ui equivalent exists.

### Rules

1. **Check shadcn/ui first.** Before writing a new component, check whether a shadcn/ui component already installed in the project covers the need, and if not, check whether shadcn/ui offers one (e.g. `button`, `input`, `dialog`, `select`, `dropdown-menu`, `form`, `card`, `table`, etc.).

2. **If it exists and fits as-is, use it directly.** Import and use the shadcn/ui component without wrapping or duplicating it.

3. **If it exists but needs visual or behavioral changes, extend it — don't fork it.** Create a new custom component that wraps/composes the shadcn/ui primitive rather than copy-pasting its source and modifying it in place.

   Example: needing a `Button` with a built-in loading spinner → create a `LoadingButton` component that renders and extends the shadcn/ui `Button`, rather than duplicating its source or building a new button from scratch.

4. **If the shadcn/ui component isn't installed yet but exists in the library**, install it via the shadcn CLI (`npx shadcn@latest add <component>`) before using or extending it. Do not hand-write a component that shadcn/ui already provides.

5. **Only build a component fully from scratch** if no shadcn/ui equivalent exists for the use case.

6. **Never modify shadcn/ui base component files directly** to add custom/one-off behavior. Treat installed shadcn/ui components as an untouched base layer — always extend via composition instead. This keeps future `shadcn add` updates safe and non-destructive.

7. When unsure whether a shadcn/ui component covers the need or how to extend it correctly, ask before building a custom component from scratch.

Follow the project's existing directory structure rules for where new and custom components should be placed.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
