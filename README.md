# RO Toolbox

Fast, focused reference tools for Ragnarok Online players (iRO / Landverse / Renewal). Built with Next.js 15 (App Router), React 19, TypeScript, TailwindCSS v4, and shadcn/ui.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts: `npm run build`, `npm run start` (production, required for service worker / PWA testing), `npm run lint`.

## Stack

- Next.js 15 (App Router) + React 19 + strict TypeScript
- TailwindCSS v4 (CSS-first config, no `tailwind.config.ts`) + shadcn/ui (Base UI primitives)
- Zustand for feature-local state, Fuse.js for fuzzy search, TanStack Table for the data grid
- Framer Motion for animation, recharts for the race distribution charts
- next-themes (dark by default), manual PWA (hand-rolled `public/sw.js` + `public/manifest.json`, no Workbox)

## Architecture

```
app/                 routes (App Router)
components/          shared, reusable, non-feature-specific UI (ui/, layout/, shared/, command-palette/, pwa/)
features/<name>/     one folder per tool — components/, data/, hooks/, utils/ as needed
hooks/                cross-feature hooks (clipboard, media query, reduced motion)
lib/                  generic utilities (cn, csv, motion variants, constants)
store/                Zustand stores
types/                shared TypeScript types
```

**Adding a new tool**: create `features/<name>/` with its own `components/`, and any `data/`, `hooks/`, `utils/` it needs, plus a Zustand store in `store/<name>-store.ts` if it needs shared UI state. Add a route under `app/<name>/`, and flip its dashboard card from disabled to active in `app/page.tsx`. Existing features are never touched.

## Live tools

- **Race Finder** (`/race`) — fuzzy-search 58 MVP/Boss monsters by name, filter/sort by race, view distribution charts, copy or export results.
- **Binary Switch Calculator** (`/binary`) — convert a 0-255 decimal socket value to/from its 8-bit switch representation.

Planned (disabled on the home dashboard): Element Finder, Size Finder, MVP Respawn, Damage Calculator, Card Encyclopedia.
