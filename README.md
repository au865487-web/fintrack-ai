# FinTrack AI

FinTrack AI is the **foundation phase** of a personal finance application. It provides a dark, responsive financial workspace, platform-managed authentication, a protected dashboard with truthful empty states, and a persisted profile preference for the user’s display name and currency. Transaction entry, account connections, budgets, analytics, forecasting, AI features, and import workflows are intentionally out of scope for this release.

## Stack and architecture

The project uses React, TypeScript, Vite, Tailwind CSS, shadcn/ui primitives, Lucide icons, Express, tRPC, Drizzle ORM, and the platform’s managed OAuth and database services. The client speaks to the server through typed tRPC procedures; no separate backend service or client-managed credential flow is introduced.

| Layer | Responsibility |
|---|---|
| `client/src/pages` | Public landing page, secure-entry pages, dashboard, and settings routes. |
| `client/src/components` | Shared brand, layout, empty-state, summary-card, and UI components. |
| `server/routers.ts` | Public authentication/logout and protected profile procedures. |
| `server/db.ts` | Database access helpers that scope profile records to the authenticated user. |
| `server/profileSchemas.ts` | Shared Zod validation for profile updates and the exact supported currencies. |
| `drizzle/schema.ts` | User and profile database schema; notes define the deferred future financial tables. |

## Authentication and route protection

The foundation uses the supplied **platform-managed OAuth** integration, which manages authentication state and persistent sessions. The `/dashboard` and `/settings` routes require a session, while authenticated users are redirected away from `/login` and `/signup` to `/dashboard`. The login and signup pages are entry points into the managed identity flow rather than local email/password forms; the application never receives or stores a user password.

## Database and data isolation

The initial `profiles` table contains a unique `user_id` foreign key to the platform user table, `full_name`, optional `avatar_url`, a currency enum restricted to `USD`, `PKR`, `EUR`, and `GBP`, and timestamps. A profile is created lazily on the first authenticated profile read. Every profile procedure obtains the user identity from the trusted server session and applies it to the database query; the client cannot submit a user identifier.

The managed template uses a MySQL-compatible database rather than Supabase PostgreSQL, so Supabase Row Level Security policies are not applicable. Equivalent isolation in this foundation is enforced by **server-only protected procedures**, session-derived user identity, a unique profile owner key, and owner-scoped database queries. Future finance tables must retain the same ownership and authorization pattern.

## Local development

Install dependencies with `pnpm install`, then use the commands below.

| Task | Command |
|---|---|
| Start development | `pnpm dev` |
| Type check | `pnpm check` |
| Run automated tests | `pnpm test` |
| Create a production build | `pnpm build` |
| Generate a Drizzle migration | `pnpm drizzle-kit generate` |

The managed environment injects the platform OAuth and database values. For a separate compatible environment, copy `.env.example` to a private `.env` file and supply `DATABASE_URL`, `JWT_SECRET`, `OAUTH_SERVER_URL`, `VITE_APP_ID`, and `VITE_OAUTH_PORTAL_URL`. Do not expose server secrets to browser code and do not commit populated environment files.

## Current scope and next phase

The dashboard deliberately shows no balances or other fabricated financial figures. Its empty-state panels explain that accounts, transactions, spending overview, and budget progress become meaningful only after those future systems exist. The recommended next development phase is an account and transaction system with the same per-user authorization model; it should precede calculations, budget features, reporting, or AI assistance.
