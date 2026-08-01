# 04 — Navigate the Day Journal

**What to build:** Let a user move through the Day Journal using previous-day, next-day, one-week-back, two-weeks-back, and Today controls. Navigation must retain the selected civil day in the URL and never allow a future date.

**Blocked by:** 02 — Capture and list todos in Hoy.

**Status:** ready-for-agent

- [ ] The selected day and an unambiguous Spanish day label are visible in the journal chrome.
- [ ] The user can move back one day.
- [ ] The user can move forward one day while the selected day is before Today.
- [ ] The user can jump back seven and fourteen days.
- [ ] The Hoy control returns to the current civil day.
- [ ] Forward navigation is disabled on Today.
- [ ] Navigation never produces a day later than Today.
- [ ] Refresh and browser history preserve the selected `day`.
- [ ] Past days may display a temporary empty state until their records are delivered.
