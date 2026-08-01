---
shaping: true
spike: true
part: A5.1
status: answered
---

# A5.1 Spike: Vercel + Neon + OAuth ship gate

### Context

Shape A flags A5.1 ⚠️. R7.2/R7.3 require Better Auth + Neon + Vercel and verification via `bun run lint`, `bun run build`, plus a manual browser checklist.

### Goal

Identify the deploy/env/OAuth steps and the manual checklist that prove the MVP ship gate.

### Questions

| # | Question |
|---|----------|
| **A5-Q1** | What Neon + Vercel linkage is needed (`DATABASE_URL`, pooled vs direct) for Better Auth and todos? |
| **A5-Q2** | Which OAuth callback URLs must exist for preview vs production hosts? |
| **A5-Q3** | What is the ordered manual browser checklist covering OAuth, today CRUD, carry-over done, past read-only, and −1/−7/−14 nav? |
| **A5-Q4** | What local `.env` vs Vercel env split keeps secrets out of git while unblocking `bun run build`? |

### Answers

| # | Answer |
|---|--------|
| **A5-Q1** | Create Neon project; copy connection string into Vercel env as `DATABASE_URL`. For serverless/Next on Vercel + `@neondatabase/serverless` / HTTP drizzle driver, use Neon’s **pooled** connection string when recommended by Neon for serverless; run migrations/`drizzle-kit push` against the same DB (direct URL locally if pooler blocks DDL). Same DB holds Better Auth tables + `todos`. |
| **A5-Q2** | **Minimum MVP:** localhost + production. Callbacks: `http://localhost:3000/api/auth/callback/{github\|google}` and `https://<prod-domain>/api/auth/callback/{github\|google}`. Set `BETTER_AUTH_URL` per environment. Preview deployments: either add each preview URL to OAuth apps (painful) or skip OAuth testing on previews and only verify prod + local (acceptable MVP). |
| **A5-Q3** | Manual checklist: (1) Login GitHub (2) Login Google on fresh/incognito if needed (3) Land on hoy; create 2 todos (4) Edit text; hard delete one (5) Toggle done/undone on today row (6) Jump −1 day; confirm empty or prior creations; text not editable; toggle done works (7) −7 and −14 jumps; “Hoy” returns (8) +1 disabled on hoy (9) Leave an incomplete yesterday; on hoy see it under Pendientes with origin date; cannot edit/delete text; toggle done removes from Pendientes (10) Refresh page; session + todos persist (11) Logout → login page (12) `bun run lint` + `bun run build` green. |
| **A5-Q4** | Gitignore `.env` / `.env.local`. Local: all secrets in `.env.local`. Vercel Project Settings → Environment Variables for Production (and Development if used): `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, GitHub/Google IDs/secrets. `bun run build` must not require live OAuth; only require env present at runtime for auth routes. Document required env names in README (no values). |

### Acceptance

Spike is complete when we can describe the env matrix (local/Vercel), OAuth callback matrix, and a concrete manual checklist that satisfies R7.3.

**Status: complete** — env/callback/checklist defined above.
