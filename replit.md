# Portfolio Website

A modern, premium, fully dynamic developer portfolio website where all content is served from a PostgreSQL database via a REST API.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port assigned by workflow)
- `pnpm --filter @workspace/portfolio run dev` — run the frontend (port assigned by workflow)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite, Tailwind CSS v4, Framer Motion, shadcn/ui
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `lib/api-spec/openapi.yaml` — OpenAPI spec (source of truth for all API contracts)
- `lib/db/src/schema/portfolio.ts` — all database table definitions
- `artifacts/api-server/src/routes/portfolio.ts` — all portfolio API route handlers
- `artifacts/portfolio/src/pages/` — frontend page components
- `artifacts/portfolio/src/index.css` — theme variables (colors, fonts)

## Architecture decisions

- Contract-first: OpenAPI spec drives both Zod validators (server) and React Query hooks (client)
- All portfolio content (profile, skills, projects, experiences, blog, etc.) stored in PostgreSQL
- Frontend fetches all data via generated hooks — no hardcoded content
- Dark/light mode via next-themes, default dark
- Framer Motion for all animations (scroll-triggered, typing effect, counters, progress bars)

## Product

A single-page portfolio with scrollable sections: Hero, Stats, About, Skills, Experience, Education, Services, Featured Projects, Testimonials, Blog Preview, Contact. Separate pages for /projects, /projects/:slug, /blog, /blog/:slug. AJAX contact form stores messages to DB.

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- After any OpenAPI spec change, always run codegen before building the frontend
- `pnpm --filter @workspace/db run push` must be run after schema changes in `lib/db/src/schema/`
- The API server must be running for any frontend data to load

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
