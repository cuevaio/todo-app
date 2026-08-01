# Daily Todo — Product Specification

## Problem Statement

People need a calm, day-centered way to manage personal work without turning their todo list into a complex project-management system. A todo belongs to the civil day on which it was created, but unfinished work should not disappear when that day ends. Users need unfinished items to resurface today while preserving an accurate record of their original day.

The application must make the difference between today's working queue and a past day's record clear. Users should be able to create and revise work only when it was created today, review past text without changing history, and still update completion from any day. Their data must persist across refreshes, remain isolated from other users, and be available after signing in with GitHub or Google.

## Solution

Build a single-page Daily Todo journal in Spanish. An authenticated user views one civil day at a time, with the selected day represented in the URL. The Today view contains two groups:

- **Pendientes:** incomplete todos created before today, including their origin date.
- **Hoy:** todos created today, including completed items.

Users can create todos only on Today. Todos created today can be edited, hard-deleted, or marked done. Carry-over todos and todos displayed on past days have read-only text, but their done state can be toggled with one click. Marking a carry-over todo done removes it from Pendientes while retaining it on its origin day. Marking a todo incomplete from a past day returns it to today's Pendientes.

The journal supports previous-day, next-day, one-week-back, two-weeks-back, and Today navigation without allowing future dates. Authentication and data are persistent, owner-scoped, and deployed with real OAuth and a shared database.

## User Stories

1. As a new user, I want to continue with GitHub, so that I can use the journal without creating another password.
2. As a new user, I want to continue with Google, so that I can use my preferred identity provider.
3. As an unauthenticated visitor, I want to see only the login experience, so that personal journal data is not exposed.
4. As an authenticated user, I want to be sent directly to the journal, so that I do not have to sign in again unnecessarily.
5. As an authenticated user, I want to see my name or avatar, so that I know which account is active.
6. As an authenticated user, I want a visible way to close my session, so that I can safely leave the application.
7. As a signed-out user, I want the journal to become inaccessible immediately, so that my data remains private.
8. As a user, I want to see only my own todos, so that another user's data can never appear in my journal.
9. As a user, I want every todo mutation to be restricted to my own records, so that account isolation holds for writes as well as reads.
10. As a user, I want the journal to open on my civil Today, so that the displayed day matches my local calendar.
11. As a user, I want the selected day to be visible in the page chrome, so that I always know which day I am reviewing.
12. As a user, I want the selected day encoded in the URL, so that refresh and browser history preserve my place.
13. As a user, I want an invalid or missing day selection to resolve safely, so that I do not land in a broken journal state.
14. As a user, I want to move back one day, so that I can quickly review yesterday.
15. As a user, I want to move forward one day while reviewing the past, so that I can step back toward Today.
16. As a user, I want forward navigation disabled on Today, so that I cannot browse into unsupported future dates.
17. As a user, I want to jump back one week, so that I can review recent history efficiently.
18. As a user, I want to jump back two weeks, so that I can inspect older work without repeated clicks.
19. As a user, I want a Today control, so that I can return to the current working queue immediately.
20. As a user, I want navigation to survive a refresh, so that I can continue reviewing the same day.
21. As a user viewing Today, I want a clear input for a new todo, so that capturing work is quick.
22. As a user viewing Today, I want to submit a todo with Enter or an obvious control, so that creation works with keyboard or pointer.
23. As a user, I want blank todo text rejected, so that the journal does not accumulate meaningless records.
24. As a user, I want a newly created todo to appear at the bottom of the Hoy group, so that the list reflects capture order.
25. As a user, I want a todo's origin day fixed when it is created, so that the journal remains an accurate historical record.
26. As a user, I want creation rejected while viewing a past day, so that I cannot rewrite that day's history.
27. As a user, I want creation rejected for future dates, so that todos cannot be preassigned outside the MVP rules.
28. As a user, I want the server to enforce Today-only creation, so that changing the URL or request cannot bypass the interface.
29. As a user, I want to edit the text of a todo created today, so that I can correct or clarify it.
30. As a user, I want text edits rejected for todos created before today, so that past records remain read-only.
31. As a user, I want to hard-delete a todo created today, so that accidental or irrelevant entries can be removed.
32. As a user, I want deletion rejected for todos created before today, so that history cannot be erased later.
33. As a user, I want deletion to be permanent and immediate, so that the behavior is predictable without a trash workflow.
34. As a user, I want to mark a todo done with one click, so that completion requires little effort.
35. As a user, I want to mark a todo incomplete with one click, so that I can correct an accidental completion.
36. As a user, I want completion toggling available on Today and past days, so that status can be corrected wherever I encounter the todo.
37. As a user, I want completed todos created today to stay visible in Hoy, so that I can see what I accomplished.
38. As a user, I want completed todos shown with struck-through text, so that their state is recognizable at a glance.
39. As a user, I want completed todos placed after incomplete todos within their group, so that active work remains prominent.
40. As a user, I want incomplete todos from earlier days to reappear under Pendientes today, so that unfinished work is not forgotten.
41. As a user, I want each Pendiente to show its origin date, so that I know how long it has been open.
42. As a user, I want Pendiente text to remain read-only, so that carry-over does not change the historical record.
43. As a user, I want Pendientes to offer only completion toggling, so that edit and delete rules are unambiguous.
44. As a user, I want a completed Pendiente to disappear from today's queue, so that Today contains only active carry-over.
45. As a user, I want a completed Pendiente to remain visible on its origin day, so that the day record is preserved.
46. As a user, I want a todo made incomplete on a past day to return to today's Pendientes, so that reopened work becomes actionable again.
47. As a user, I want Pendientes and Hoy visually separated, so that carry-over and newly captured work are easy to distinguish.
48. As a user, I want todos within each group to retain append order apart from done items moving to the end, so that ordering stays stable and understandable.
49. As a user reviewing a past day, I want to see only todos created on that day, so that the page represents that day's record rather than today's queue.
50. As a user reviewing a past day, I want todo text to be read-only, so that historical content is protected.
51. As a user reviewing a past day, I want creation, editing, and deletion controls absent, so that unavailable actions are not misleading.
52. As a user reviewing a past day, I want completion toggling to remain available, so that I can correct status without changing text.
53. As a user reviewing a day with no creations, I want a clear empty state, so that I know the page loaded successfully.
54. As a user, I want my session to survive refresh, so that routine browser use does not repeatedly interrupt me.
55. As a user, I want my todos and completion states to survive refresh, so that the journal is dependable.
56. As a user, I want changes reflected immediately after an action, so that the interface stays consistent with stored data.
57. As a Spanish-speaking user, I want all product copy and controls in Spanish, so that the experience feels coherent.
58. As a user, I want calm pastel surfaces, generous whitespace, and clear typography, so that the journal feels approachable and remains scannable.
59. As a user on a narrow screen, I want the single-column journal to remain usable, so that I can manage todos from mobile web.
60. As a keyboard user, I want visible focus states and operable controls, so that the main flows do not require a pointer.
61. As a user, I want text and control contrast to remain legible on pastel surfaces, so that visual styling does not reduce usability.
62. As a user, I want production OAuth to work with both providers, so that the deployed app matches local behavior.
63. As a user, I want logout to return me to login, so that the end of a session is obvious.
64. As a product owner, I want the app delivered in demoable vertical slices, so that each stage proves user-visible behavior.
65. As a product owner, I want lint, production build, and the complete browser journey to pass before release, so that the MVP has a clear ship gate.

## Implementation Decisions

- The application will use a Next.js App Router monolith with a single authenticated journal at `/` and a dedicated unauthenticated login experience.
- The selected day will be represented by a `day=YYYY-MM-DD` search parameter. Day navigation will update this value so refresh, links, and browser history preserve temporal context.
- Better Auth will provide GitHub and Google OAuth, session persistence, account records, and logout.
- Authentication will be checked on the server. Unauthenticated journal requests will redirect to login, while authenticated login requests will redirect to the journal.
- Neon Postgres will store Better Auth records and todos. Drizzle will define and access the database schema.
- Every todo will contain an identifier, owner identifier, text, done state, immutable civil creation date (`createdOn`), and creation timestamp (`createdAt`) for stable append ordering.
- All todo reads and mutations will be scoped by the authenticated user's identifier. A client-provided owner identifier will never be trusted.
- A past-day query will return only records whose `createdOn` equals the selected day.
- The Today queue will return records created today plus incomplete records created before today. Completed records from prior days will not appear in Today.
- Today will be split into Pendientes and Hoy after loading the queue. Pendientes are incomplete records whose origin precedes today; Hoy contains records created today.
- Within each group, incomplete records will precede completed records. Stable creation order will be preserved within each state, with newer captures appearing lower in the group.
- The client civil date is the MVP source of truth for Today. One shared civil-date resolver will drive the default day, Today navigation target, forward-navigation guard, and create request.
- The create contract will include todo text, selected day, and client Today. The server will reject creation unless the selected day equals Today, then store Today as `createdOn`.
- The MVP assumes a stable user timezone. It will persist the civil creation date but not the user's timezone.
- Text updates and hard deletion will require ownership and `createdOn` equal to Today. These rules will be enforced by server-side mutation logic rather than only by hidden controls.
- Completion toggling will require ownership but will be allowed regardless of `createdOn`.
- Successful mutations will refresh the active day data so that carry-over items enter or leave Pendientes immediately.
- Past-day text will be presented as read-only. Creation, text-edit, and deletion affordances will not be rendered there.
- Deletion will be permanent. The MVP will not implement trash, restoration, or undo.
- The interface will be in Spanish.
- The visual direction will use Soft Pastel Productivity principles: a light mist background, white or pastel surfaces, near-black primary text, restrained purple interaction accents, large rounded corners, generous whitespace, and light or absent elevation.
- The MVP will adapt the visual reference to the journal's actual domain. It will not introduce category colors, tags, a timeline, progress summary, bottom navigation, or a floating action button merely to imitate the reference.
- The layout will prioritize a responsive single column, readable hierarchy, keyboard operation, visible focus, and adequate contrast.
- Local and production environments will use separate secrets. Required configuration will include the database connection, Better Auth secret and base URL, and GitHub and Google client credentials.
- OAuth applications will register localhost and production callback URLs. OAuth verification on arbitrary preview domains is optional for the MVP.
- Vercel will host the application, and Neon will provide the production database. The same database will hold authentication and todo records.
- Delivery will follow vertical slices: authentication, Today creation/listing, Today mutations, day navigation, past-day view, Pendientes, visual polish, and the ship gate. Every slice must leave demonstrable user-facing behavior.

## Testing Decisions

- A good MVP test observes behavior at the highest available seam: a real user journey in the browser against the integrated application. It should assert outcomes visible to the user and durable data rules, not internal component structure or implementation details.
- The primary verification seam will be one ordered manual browser checklist covering the complete journal. No automated test suite will be introduced for this MVP.
- Static and production compilation checks will support the browser seam:
  - `bun run lint`
  - `bun run build`
- The manual browser journey will verify:
  1. GitHub login reaches the journal.
  2. Google login reaches the journal using a fresh session when needed.
  3. An unauthenticated request cannot access the journal.
  4. Today opens by default and displays the active user's identity.
  5. Two todos can be created and appear in append order under Hoy.
  6. A Today todo can be edited and another can be hard-deleted.
  7. A Today todo can be marked done and incomplete; completed presentation and ordering update correctly.
  8. Moving back one day shows only that day's creations or the explicit empty state.
  9. Past text cannot be created, edited, or deleted, while done can still be toggled.
  10. One-week and two-week jumps work, and Today returns to the current civil day.
  11. Forward navigation is disabled on Today, and no control reaches a future date.
  12. The selected `day` survives refresh and browser navigation.
  13. An incomplete todo from yesterday appears under Pendientes today with its origin date.
  14. A Pendiente cannot be edited or deleted.
  15. Marking a Pendiente done removes it from Today but leaves it on its origin day.
  16. Marking that todo incomplete on its origin day returns it to Pendientes today.
  17. Refresh preserves the session, todos, edits, deletion, and done states.
  18. A second authenticated user cannot see or mutate the first user's todos.
  19. Logout returns to login and the journal is no longer accessible without authentication.
  20. The production deployment completes both OAuth flows using its registered callbacks.
- Existing prior art is the vertical slice demos and the shipping checklist defined during shaping. There are no existing unit, integration, component, or end-to-end test conventions in the codebase to preserve.
- Verification should be repeated against the production deployment after database schema provisioning and OAuth callback configuration.

## Out of Scope

- Multi-user collaboration or shared todos
- Notifications or reminders
- Recurring todos
- Native mobile applications
- Offline support or synchronization
- Full-month calendar views
- Datepicker-based navigation
- Creating todos for past or future days
- Moving a todo to another origin day
- Tags, categories, or priorities
- Timeline or time-of-day scheduling
- Progress dashboards or productivity analytics
- Bottom tab navigation or a floating action button
- Trash, restoration, or undo for deletion
- Persisted timezone history or multi-timezone edge-case handling
- Automated unit, integration, component, or end-to-end test infrastructure
- Guaranteed OAuth support on arbitrary Vercel preview URLs

## Further Notes

- **Día civil / civil day** means a calendar date formatted as `YYYY-MM-DD` in the user's current timezone.
- **createdOn** is the todo's immutable civil origin day.
- **Hoy / Today** is the civil date resolved by the client and reused consistently across navigation and creation.
- **Pendientes** are incomplete todos created before Today that resurface in the Today queue.
- **Arrastrado / carry-over** refers to one such todo; it remains part of its origin-day record.
- **Today queue** and **day record** are intentionally different projections of the same stored todos. The Today queue combines today's creations with active carry-over, while a past-day record contains only that day's creations.
- Past-day “read-only” applies to todo text and destructive operations, not to completion state. Done remains mutable on every day by design.
- Client civil Today is trusted under the stable-timezone MVP assumption. This is a conscious scope boundary, not a complete defense against a manipulated client date.
- The Soft Pastel reference guides tone, spacing, geometry, typography, and restrained accent use. Features depicted in the reference that are not part of the Daily Todo domain must not expand MVP scope.
- Required environment-variable names should be documented without values. Secrets and local environment files must remain outside version control.
