---
shaping: true
---

# Daily Todo — Slices

Ground truth for vertical implementation order. Affordance IDs from [shaping.md](./shaping.md) Detail A. Shape **A** selected.

**Status:** Slices V1–V8 LGTM (2026-08-01).

## Slice Summary

| # | Slice | Mechanism | Affordances | Demo |
|---|-------|-----------|-------------|------|
| **V1** | Login + session gate | A1 | U1, U2, U9, U10, U22, N1–N4, S2 | “GitHub/Google → app; logout → login” |
| **V2** | Hoy: crear y listar | A2.1, A3.1, A4.2 (grupo Hoy), A4.4 (ES mínimo) | U3, U13–U15, U16 (display), N5, N6 (solo `createdOn=today`), N9, N15, N20, S1, S3, S4 | “Creo un todo hoy y lo veo en Hoy” |
| **V3** | Hoy: done / editar / borrar | A3.2, A3.3, A4.2 (done tachado) | U16 (edit), U17, U18, N21, N22, N23 | “Click done, edito texto, borro” |
| **V4** | Navegación de días | A4.1 | U4–U8, N10–N14 | “−1 / −7 / −14 / Hoy; +1 disabled en hoy; `?day=` sobrevive refresh” |
| **V5** | Vista pasado | A2.2, A4.3 | U19–U21, N7, N22 (desde pasado) | “Día pasado: lista o empty; texto no editable; toggle done” |
| **V6** | Pendientes (carry-over) | A2.3, A4.2 (Pendientes) | U11, U12, N6 (full queue), N8 | “Incompleto de ayer aparece en Pendientes hoy; done lo saca” |
| **V7** | Soft Pastel polish | A4.4 / R6.5 | (restyle U3–U21; no new N) | “UI ES + look Soft Pastel del visual reference” |
| **V8** | Ship gate | A5.1 | (ops; checklist spike-a5) | “Vercel+Neon+OAuth; lint/build; checklist manual verde” |

---

## V1: Login + session gate

**Demo:** Continuar con GitHub o Google aterriza en el journal; Cerrar sesión vuelve a login; sin sesión no se ve el journal.

| # | Place | Affordance | Control | Wires Out | Returns To |
|---|-------|------------|---------|-----------|------------|
| U1 | P1 | Continuar con GitHub | click | → N1 | — |
| U2 | P1 | Continuar con Google | click | → N2 | — |
| U9 | P2.1 | nombre/avatar | render | — | — |
| U10 | P2.1 | Cerrar sesión | click | → N3 | — |
| U22 | P2 | redirect gate | render | → P1 | — |
| N1 | P3 | `signIn.social(github)` | call | → S2, → P2 | — |
| N2 | P3 | `signIn.social(google)` | call | → S2, → P2 | — |
| N3 | P3 | `signOut()` | call | → S2, → P1 | — |
| N4 | P3 | `getSession()` | call | — | → U9, → U22 |
| S2 | P3 | Better Auth session | — | — | → N4 |

**Stub wires to later:** P2 shell vacío hasta V2.

---

## V2: Hoy — crear y listar

**Demo:** En hoy, escribo un todo, submit, aparece en sección Hoy (append).

| # | Place | Affordance | Control | Wires Out | Returns To |
|---|-------|------------|---------|-----------|------------|
| U3 | P2.1 | etiqueta día | render | — | — |
| U13 | P2.2 | sección Hoy | render | — | — |
| U14 | P2.2 | input Nuevo todo | type | — | — |
| U15 | P2.2 | submit crear | click | → N20 | — |
| U16 | P2.2 | fila hoy (display) | render | — | — |
| N5 | P2 | `loadDayPage` | call | → N6 | → U3 |
| N6 | P3 | `listTodayQueue` (MVP V2: solo `createdOn=today`) | call | → S1 | → N9 |
| N9 | P2.2 | `splitToday` | call | — | → U13, → U16 |
| N15 | P2 | `resolveTodayCivilDate` | call | → S4 | → N5, → N20 |
| N20 | P3 | `createTodo` | call | → S1, → N5 | — |
| S1 | P3 | `todos` | — | — | → N6 |
| S3 | P2 | URL `?day=` | — | — | → N5 |
| S4 | P2 | civil today | — | — | → N15, → N20 |

**Stub:** Pendientes (U11/U12/N8) → V6. Edit/delete/done → V3.

---

## V3: Hoy — done / editar / borrar

**Demo:** Toggle done (tachado al final); edito texto; hard delete.

| # | Place | Affordance | Control | Wires Out | Returns To |
|---|-------|------------|---------|-----------|------------|
| U16 | P2.2 | fila hoy (edit) | edit | → N21 | — |
| U17 | P2.2 | borrar | click | → N23 | — |
| U18 | P2.2 | fila done tachada | render / click | → N22 | — |
| N21 | P3 | `updateTodoText` | call | → S1, → N5 | — |
| N22 | P3 | `toggleTodoDone` | call | → S1, → N5 | — |
| N23 | P3 | `deleteTodo` | call | → S1, → N5 | — |

---

## V4: Navegación de días

**Demo:** −1d, −7d, −14d, Hoy; +1 disabled en hoy; refresh conserva `?day=`.

| # | Place | Affordance | Control | Wires Out | Returns To |
|---|-------|------------|---------|-----------|------------|
| U4 | P2.1 | flecha −1 | click | → N10 | — |
| U5 | P2.1 | flecha +1 | click | → N11 | — |
| U6 | P2.1 | −1 semana | click | → N12 | — |
| U7 | P2.1 | −2 semanas | click | → N13 | — |
| U8 | P2.1 | Hoy | click | → N14 | — |
| N10 | P2 | `shiftDay(-1)` | call | → S3, → N5 | — |
| N11 | P2 | `shiftDay(+1)` | call | → S3, → N5 | — |
| N12 | P2 | `shiftDay(-7)` | call | → S3, → N5 | — |
| N13 | P2 | `shiftDay(-14)` | call | → S3, → N5 | — |
| N14 | P2 | `goToday()` | call | → S3, → N5 | — |
| S3 | P2 | URL `?day=` | — | — | → N5 |

**Stub:** Contenido de días pasados → V5 (puede mostrar vacío genérico).

---

## V5: Vista pasado

**Demo:** En un día pasado veo solo `createdOn=day` o empty state; no creo/edito/borro; click toggle done.

| # | Place | Affordance | Control | Wires Out | Returns To |
|---|-------|------------|---------|-----------|------------|
| U19 | P2.3 | lista del día | render | — | — |
| U20 | P2.3 | fila pasado read-only | click | → N22 | — |
| U21 | P2.3 | empty state | render | — | — |
| N5 | P2 | `loadDayPage` → branch past | call | → N7 | — |
| N7 | P3 | `listDay` | call | → S1 | → U19 o → U21 |
| N22 | P3 | `toggleTodoDone` | call | → S1, → N5 | — |

---

## V6: Pendientes (carry-over)

**Demo:** Dejo incompleto ayer; hoy aparece bajo Pendientes con fecha origen; solo toggle done; al marcar done desaparece de Pendientes y sigue en el día origen.

| # | Place | Affordance | Control | Wires Out | Returns To |
|---|-------|------------|---------|-----------|------------|
| U11 | P2.2 | sección Pendientes | render | — | — |
| U12 | P2.2 | fila pendiente | click | → N22 | — |
| N6 | P3 | `listTodayQueue` full | call | → S1 | → N8, → N9 |
| N8 | P2.2 | `splitPending` | call | — | → U11, → U12 |
| N22 | P3 | `toggleTodoDone` | call | → S1, → N5 | — |

---

## V7: Soft Pastel polish

**Demo:** Copy ES completo; superficies/pasteles/FAB-or-chrome según `visual-style-reference.md` (sin timeline/tags).

| # | Affordance | Notes |
|---|------------|-------|
| U3–U21 | restyle | No new mechanisms; visual + copy only |

---

## V8: Ship gate

**Demo:** Deployed on Vercel with Neon + OAuth; `bun run lint` + `bun run build`; manual checklist in [spike-a5-ship.md](./spike-a5-ship.md) A5-Q3 all green.

| Item | Source |
|------|--------|
| Env matrix + callbacks | spike-a5 |
| Checklist OAuth → CRUD → nav → Pendientes → logout | spike-a5 A5-Q3 |

---

## Implementation notes

- Each slice must leave **demo-able UI**; do not ship schema-only PRs.
- Wires to later slices may stub (e.g. V4 past content until V5).
- Prefer implementing in order V1→V8; V7 can partially overlap earlier if cheap.
- Individual slice plans (`V1-plan.md`, …) optional when starting each slice.
