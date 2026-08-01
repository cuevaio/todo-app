# 01 — Authenticate into an empty Day Journal

**What to build:** Let a user enter the Day Journal with GitHub or Google, see which account is active, and close the session. Visitors without a valid session must see only the login experience, while authenticated users reach a demoable empty journal.

**Blocked by:** None — can start immediately.

**Status:** ready-for-agent

- [ ] A visitor can continue with GitHub and land in the Day Journal.
- [ ] A visitor can continue with Google and land in the Day Journal.
- [ ] An unauthenticated request to the journal redirects to login.
- [ ] An authenticated request to login redirects to the journal.
- [ ] The journal displays the active user's name or avatar.
- [ ] Closing the session returns to login and prevents access to the journal.
- [ ] Authentication data and sessions persist in Neon through Better Auth.
