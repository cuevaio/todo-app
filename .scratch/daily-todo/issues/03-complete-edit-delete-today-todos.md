# 03 — Complete, edit, and delete Today todos

**What to build:** Let a user manage todos created Today from the Hoy group: toggle completion with one click, revise text, and permanently delete an entry. The server must enforce ownership and origin-day rules even if interface restrictions are bypassed.

**Blocked by:** 02 — Capture and list todos in Hoy.

**Status:** ready-for-agent

- [ ] A Today todo can be marked done and incomplete with one click.
- [ ] Completed todos remain visible in Hoy with struck-through text.
- [ ] Incomplete todos appear before completed todos while stable append order is retained within each state.
- [ ] The text of a todo created Today can be edited and persists after refresh.
- [ ] A todo created Today can be permanently deleted.
- [ ] Text edits and deletion are rejected for records not owned by the active user.
- [ ] Text edits and deletion are rejected when the todo's origin day is not Today.
- [ ] Each successful mutation refreshes the visible Hoy group.
