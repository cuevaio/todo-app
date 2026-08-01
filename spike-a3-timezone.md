---
shaping: true
spike: true
part: A3.1
status: answered
---

# A3.1 Spike: Client civil date / timezone for `createdOn`

### Context

Shape A flags A3.1 ⚠️. Detail A uses N15 `resolveTodayCivilDate(timeZone)` and N20 `createTodo({ createdOn: today })`, with S4 holding client civil today. We must not invent past/future `createdOn`, and MVP assumes stable user TZ.

### Goal

Identify how the client sends “today” (and optionally IANA TZ) and how the server validates create-only-for-today without drifting across UTC midnight.

### Questions

| # | Question |
|---|----------|
| **A3-Q1** | What is the source of truth for civil today: client-computed `YYYY-MM-DD`, `Intl`/`Temporal`, or server + `Time-Zone` header? |
| **A3-Q2** | How does `createTodo` reject creates when the selected `day` ≠ client today? |
| **A3-Q3** | How do day-nav “today” and `+1` disabled stay consistent with the same civil date used at create time? |
| **A3-Q4** | What do we store persistently (only `createdOn` DATE, or also `timeZone` string) for MVP? |

### Answers

| # | Answer |
|---|--------|
| **A3-Q1** | **Client civil date is source of truth for MVP.** Client computes `today = formatInTimeZone(now, Intl.DateTimeFormat().resolvedOptions().timeZone, "yyyy-MM-dd")` (or equivalent `Intl` parts). Optionally send IANA TZ string for server logging/validation. Server may recompute “expected today” from `Time-Zone` header as a soft check, but stored `createdOn` comes from the client `today` passed into create (trusted under R2.2 stable-TZ assumption). |
| **A3-Q2** | `createTodo` server action args: `{ text, today, day }`. Reject if `day !== today`. Reject if URL/selected day is not today. Set `createdOn = today` (never from wall-clock UTC alone). |
| **A3-Q3** | Single helper `getClientCivilToday()` feeds: (1) default `?day=` when missing, (2) disable U5 +1 when `day >= today`, (3) “Hoy” button target, (4) create payload. Nav writes `?day=` only; does not invent server UTC dates. |
| **A3-Q4** | Persist **`createdOn DATE` only** on `todos`. Do **not** store `timeZone` in MVP (R8.3). `createdAt timestamptz` optional for ordering append. |

### Acceptance

Spike is complete when we can describe the client→server contract for civil dates, validation rules on create, and what is stored on `todos` for MVP.

**Status: complete** — contract: client `today` + `day`; create iff equal; store DATE only.
