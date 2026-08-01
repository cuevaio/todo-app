# 02 — Capture and list todos in Hoy

**What to build:** Give an authenticated user a persistent Hoy group where they can capture personal todos on their current civil day and see them in stable append order. The selected day must live in the URL, and server rules must prevent creation outside Today or for another owner.

**Blocked by:** 01 — Authenticate into an empty Day Journal.

**Status:** ready-for-agent

- [ ] The journal resolves the user's client civil Today and opens that day by default.
- [ ] The selected civil day is represented as `YYYY-MM-DD` in the URL and survives refresh.
- [ ] A user can submit non-empty todo text while viewing Today.
- [ ] A created todo is persisted with an immutable origin day and the authenticated owner.
- [ ] Newly created todos appear at the bottom of the Hoy group.
- [ ] Blank text is rejected without creating a record.
- [ ] Creation is rejected when the selected day differs from client Today.
- [ ] A user can neither see nor create todos for another owner.
