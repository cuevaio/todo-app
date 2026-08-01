# 08 — Deploy and pass the MVP ship gate

**What to build:** Ship the complete Daily Todo journal on Vercel with Neon persistence and working production GitHub and Google OAuth. Document the required configuration and verify the integrated product through lint, production build, and the approved end-to-end browser journey.

**Blocked by:** 07 — Apply Spanish Soft Pastel polish.

**Status:** ready-for-agent

- [ ] The application is deployed on Vercel and connected to the production Neon database.
- [ ] Better Auth and todo records use the provisioned database successfully.
- [ ] GitHub OAuth works on localhost and the production domain.
- [ ] Google OAuth works on localhost and the production domain.
- [ ] Required environment-variable names and callback URLs are documented without secret values.
- [ ] Environment and secret files remain outside version control.
- [ ] `bun run lint` succeeds.
- [ ] `bun run build` succeeds without requiring a live OAuth interaction.
- [ ] The manual browser checklist verifies authentication, owner isolation, Today CRUD, completion, day navigation, past read-only text, Pendientes behavior, refresh persistence, and logout.
- [ ] The production deployment passes the same browser journey, including both OAuth providers.
