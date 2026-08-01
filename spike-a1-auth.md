---
shaping: true
spike: true
part: A1
status: answered
---

# A1 Spike: Better Auth + GitHub/Google + Neon session gate

### Context

Shape A flags A1.1 / A1.2 ⚠️. Detail A wires N1–N4 (`signIn.social`, `signOut`, `getSession`, middleware gate) but we have not proven the concrete Better Auth + Neon + Next.js App Router setup in this repo (`next@16`, bun).

### Goal

Identify the concrete packages, files, env vars, and DB tables needed so GitHub/Google login, session persistence, and logout work with Neon.

### Questions

| # | Question |
|---|----------|
| **A1-Q1** | Which Better Auth packages/APIs fit Next.js App Router (route handler path, `auth` export, client helpers)? |
| **A1-Q2** | How are Better Auth tables provisioned on Neon (drizzle/prisma/SQL), and what is the minimal schema for user/session/account/verification? |
| **A1-Q3** | How does middleware/layout read the session to gate `/` vs login, and where does `signOut` live in the UI chrome? |
| **A1-Q4** | What env vars and OAuth app callback URLs are required for GitHub and Google in local + Vercel? |

### Answers

| # | Answer |
|---|--------|
| **A1-Q1** | Packages: `better-auth`, `drizzle-orm`, `@neondatabase/serverless`, `drizzle-kit` (dev). Server: `lib/auth.ts` exports `auth = betterAuth({ database: drizzleAdapter(db, { provider: "pg", schema }), socialProviders: { github, google } })`. Route: `app/api/auth/[...all]/route.ts` → `export const { GET, POST } = toNextJsHandler(auth)` from `better-auth/next-js`. Client: `lib/auth-client.ts` → `createAuthClient` from `better-auth/react`; UI calls `authClient.signIn.social({ provider: "github" \| "google" })` and `authClient.signOut()`. |
| **A1-Q2** | Prefer Drizzle + Neon HTTP (`drizzle-orm/neon-http` + `neon()`). Generate Better Auth core tables with `bunx auth@latest generate` (or document core schema: `user`, `session`, `account`, `verification`), merge into `db/schema.ts`, push with `bunx drizzle-kit push`. Todos table is separate (A2) in same schema/migrations. |
| **A1-Q3** | Gate: server layout/page on `/` and `/login` call `auth.api.getSession({ headers: await headers() })`. Unauthenticated on app → redirect `/login`; authenticated on `/login` → `/`. Optional `proxy.ts`/`middleware` cookie check for early redirect (Better Auth Next cookie helpers / `nextCookies` plugin if needed for server actions). Logout: U10 in day-chrome calls `authClient.signOut()` then navigate to `/login`. |
| **A1-Q4** | Env: `BETTER_AUTH_SECRET` (≥32 chars), `BETTER_AUTH_URL` (local `http://localhost:3000`, prod `https://<vercel-domain>`), `DATABASE_URL` (Neon), `GITHUB_CLIENT_ID/SECRET`, `GOOGLE_CLIENT_ID/SECRET`. OAuth callback (Better Auth default): `{BETTER_AUTH_URL}/api/auth/callback/github` and `.../callback/google`. Register both localhost and production (and preview hosts if used) in GitHub OAuth App + Google Cloud Console. |

### Acceptance

Spike is complete when we can describe the exact file/layout touchpoints, Neon schema approach, and env/callback checklist to implement A1 without guessing package APIs.

**Status: complete** — touchpoints and checklist above are sufficient to implement A1.
