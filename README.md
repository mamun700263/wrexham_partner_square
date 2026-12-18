# Partner Website Compliance & Monitoring Tool: frontend

Next.js (App Router) + Tailwind CSS v4. Frontend only; the backend is built by the rest of the team.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Where things are

| Folder | What goes there |
| --- | --- |
| `src/app/(auth)` | Login, uses a layout with no sidebar |
| `src/app/(app)` | Every signed-in page, wrapped in the sidebar and top bar (`AppShell`) |
| `src/components/ui` | Generic parts: Button, Badge, StatCard, Tabs, Dialog (Modal, Drawer), Toast, EmptyState, SearchInput |
| `src/components/data-table` | DataTable and Pagination |
| `src/components/layout` | Sidebar, Topbar, AppShell, PlaceholderPage |
| `src/features/<area>` | Pieces that belong to one screen (the dashboard has `AttentionTable`) |
| `src/lib/api` | The only place that calls the backend (empty for now) |
| `src/lib/constants` | Nav items, status and severity labels and colours |
| `src/types` | Shared types. Placeholder until the API contract exists |
| `src/mocks` | Sample data to use until the API is ready |

## Theme

Design tokens from the Stitch design system (`northbridge_compliance_design_system.md`) are in `src/app/globals.css` under `@theme`.
Tailwind v4 has no `tailwind.config` file. Use the token names directly:
`bg-surface`, `text-on-surface-variant`, `border-outline-variant`, `text-body-sm`, `font-label`, `p-gutter-lg`,
and `border-status-red-border bg-status-red-bg text-status-red-text` for status colours.

Icons are Material Symbols (`<Icon name="dashboard" />`). Inter and the icons are installed from npm, so nothing loads from Google at runtime.

## Adding a page

Replace the `PlaceholderPage` in the route's `page.tsx` with the real screen. Keep `page.tsx` thin and put screen parts in `src/features/<area>`.
