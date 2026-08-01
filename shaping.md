---
shaping: true
---

# Daily Todo — Shaping

## Requirements (R)

| ID | Requirement | Status |
|----|-------------|--------|
| **R0** | Un usuario autenticado gestiona sus todos personales en **una sola página**, organizados por día civil | Core goal |
| **R1** | **Identidad y aislamiento** | Must-have |
| R1.1 | Login con GitHub o Google | Must-have |
| R1.2 | Cada usuario solo ve y muta sus propios todos | Must-have |
| 🟡 R1.3 | Logout visible desde la app | Must-have |
| **R2** | **Pertenencia al día de creación** | Must-have |
| R2.1 | Un todo pertenece al día civil en que se creó; no se puede crear en pasado ni futuro | Must-have |
| R2.2 | “Hoy” se resuelve con la zona horaria del usuario; MVP asume TZ estable | Must-have |
| **R3** | **Cola de hoy vs registro del día** | Must-have |
| R3.1 | Los incompletos de días anteriores reaparecen en la lista de hoy | Must-have |
| R3.2 | Ese mismo registro sigue existiendo en el día en que se creó | Must-have |
| 🟡 R3.3 | Si se desmarca done en el pasado, el todo vuelve a aparecer en hoy | Must-have |
| 🟡 R3.4 | Un arrastrado marcado done desaparece de hoy y permanece en su día de origen | Must-have |
| **R4** | **Reglas de mutación** | Must-have |
| R4.1 | Hoy: crear, editar texto y borrar solo todos **creados hoy** | Must-have |
| R4.2 | Cualquier día (hoy o pasado): marcar/desmarcar done con un click | Must-have |
| R4.3 | En hoy, los arrastrados de otros días: solo toggle done (sin editar/borrar texto) | Must-have |
| R4.4 | En días pasados: texto no editable (sin crear/editar/borrar) | Must-have |
| 🟡 R4.5 | Borrado duro sin papelera ni undo (solo aplicables a creados hoy) | Must-have |
| **R5** | **Navegación temporal** | Must-have |
| R5.1 | Ver los todos de un día pasado concreto con saltos fáciles (−1 día, −1 semana, −2 semanas) | Must-have |
| 🟡 R5.2 | Controles: flechas día a día, saltos −7/−14, botón “Hoy”; sin navegar a fechas futuras | Must-have |
| 🟡 R5.3 | Día pasado sin todos creados ese día muestra estado vacío claro | Must-have |
| 🟡 **R6** | **Presentación en hoy** | Must-have |
| 🟡 R6.1 | En hoy, separar visualmente “Pendientes” (arrastrados + fecha origen) y “Hoy” (creados hoy) | Must-have |
| 🟡 R6.2 | Dentro de cada grupo: append (más nuevos abajo); done al final del grupo | Must-have |
| 🟡 R6.3 | Creados hoy ya done siguen visibles tachados en el grupo “Hoy” | Must-have |
| 🟡 R6.4 | UI en español | Must-have |
| R6.5 | Look & feel alineado a Soft Pastel Productivity (`visual-style-reference.md`) | Nice-to-have |
| 🟡 **R7** | **Persistencia y entorno** | Must-have |
| 🟡 R7.1 | Estado sobrevive refresh y es online-only (sin offline MVP) | Must-have |
| 🟡 R7.2 | Auth + DB + deploy listos para OAuth real (Better Auth + Neon + Vercel) | Must-have |
| 🟡 R7.3 | Verificación MVP: `bun run lint`, `bun run build`, checklist manual en browser (sin suite de tests automatizados) | Must-have |
| **R8** | **Fuera de alcance MVP** | Out |
| R8.1 | Colaboración multi-usuario, notificaciones, recurrencia | Out |
| R8.2 | App móvil nativa, calendario de mes completo, tags/prioridades | Out |
| R8.3 | Datepicker, papelera, multi-timezone edge cases | Out |

---

## CURRENT: Stock Next.js starter

| Part | Mechanism | Flag |
|------|-----------|:----:|
| CUR1 | `create-next-app` App Router + Tailwind; página marketing default | |
| CUR2 | Sin auth, sin persistencia de todos, sin navegación por día | |

---

## A: App Router + Better Auth + Neon (day searchParam) — **SELECTED**

Monolito Next.js: sesión server-side, Postgres en Neon, un home con `?day=YYYY-MM-DD`.

**Status:** Selected. Detail A breadboard LGTM (2026-08-01). Spikes A1 / A3.1 / A5.1 **answered** — flags cleared.

| Part | Mechanism | Flag |
|------|-----------|:----:|
| **A1** | **Auth session** | |
| 🟡 A1.1 | Better Auth + Drizzle + Neon; `lib/auth.ts`; `app/api/auth/[...all]/route.ts` via `toNextJsHandler`; client `createAuthClient` + GitHub/Google `signIn.social` (see spike-a1) | |
| 🟡 A1.2 | Gate via `auth.api.getSession` in layout/page; unauth → `/login`; logout via `authClient.signOut` in day-chrome | |
| **A2** | **Todo record + queries** | |
| A2.1 | Tabla `todos`: id, userId, text, done, createdOn (DATE civil), createdAt; scoped by session userId | |
| A2.2 | Query día pasado/seleccionado: `createdOn = day` (solo ese día) | |
| A2.3 | Query hoy: `createdOn = today` UNION incompletos `done = false AND createdOn < today` | |
| **A3** | **Mutations con reglas** | |
| 🟡 A3.1 | Create: client sends `today`+`day` civil `YYYY-MM-DD`; reject unless equal; store `createdOn = today` (spike-a3) | |
| A3.2 | Update text / hard delete: solo si `createdOn === today` y owner | |
| A3.3 | Toggle done: cualquier `createdOn` del owner; server action + revalidate | |
| **A4** | **Day shell UI** | |
| A4.1 | Single page `/` con `day` searchParam; nav −1 / +1 ( +1 disabled on today), −7, −14, “Hoy” | |
| A4.2 | Vista hoy: grupos “Pendientes” (fecha origen) + “Hoy”; sort append; done al final; done tachado | |
| A4.3 | Vista pasado: lista `createdOn = day` read-only texto; click toggle done; empty state | |
| A4.4 | Copy ES; estilo Soft Pastel según `visual-style-reference.md` (sin timeline/tags MVP) | |
| **A5** | **Ship gate** | |
| 🟡 A5.1 | Vercel env + Neon `DATABASE_URL` + OAuth callbacks local/prod; lint/build + checklist en spike-a5 | |

---

## B: Clerk + Supabase client SDK

Auth en Clerk; datos en Supabase Postgres vía client SDK / RLS.

| Part | Mechanism | Flag |
|------|-----------|:----:|
| **B1** | **Auth** | |
| B1.1 | Clerk GitHub + Google; ClerkProvider; sign-out in chrome | ⚠️ |
| B1.2 | Sync/JWT a Supabase RLS por `user_id` | ⚠️ |
| **B2** | **Todo CRUD in browser** | |
| B2.1 | Tabla `todos` + RLS; same createdOn/done fields as A2.1 | |
| B2.2 | Client queries for day vs today-queue (same predicates as A2.2/A2.3) | |
| B2.3 | Client mutations enforcing create/edit/delete/toggle rules in app code (+ RLS where possible) | ⚠️ |
| **B3** | **Day shell UI** | |
| B3.1 | Same single-page day nav + Pendientes/Hoy grouping as A4 | |
| **B4** | **Ship gate** | |
| B4.1 | Vercel + Clerk + Supabase project; lint/build + manual checklist | ⚠️ |

---

## C: localStorage journal (no real OAuth)

Prototipo local: “login” simulado; todos en `localStorage`.

| Part | Mechanism | Flag |
|------|-----------|:----:|
| C1 | UI day nav + Pendientes/Hoy + mutation rules in React state | |
| C2 | Persist JSON in localStorage keyed by fake user | |
| C3 | Botones “GitHub/Google” no hacen OAuth real | |

---

## Fit Check

| Req | Requirement | Status | A | B | C |
|-----|-------------|--------|:-:|:-:|:-:|
| R0 | Un usuario autenticado gestiona sus todos personales en **una sola página**, organizados por día civil | Core goal | ✅ | ❌ | ❌ |
| R1 | **Identidad y aislamiento** | Must-have | ✅ | ❌ | ❌ |
| R1.1 | Login con GitHub o Google | Must-have | ✅ | ❌ | ❌ |
| R1.2 | Cada usuario solo ve y muta sus propios todos | Must-have | ✅ | ❌ | ❌ |
| R1.3 | Logout visible desde la app | Must-have | ✅ | ❌ | ❌ |
| R2 | **Pertenencia al día de creación** | Must-have | ✅ | ✅ | ✅ |
| R2.1 | Un todo pertenece al día civil en que se creó; no se puede crear en pasado ni futuro | Must-have | ✅ | ✅ | ✅ |
| R2.2 | “Hoy” se resuelve con la zona horaria del usuario; MVP asume TZ estable | Must-have | ✅ | ✅ | ✅ |
| R3 | **Cola de hoy vs registro del día** | Must-have | ✅ | ✅ | ✅ |
| R3.1 | Los incompletos de días anteriores reaparecen en la lista de hoy | Must-have | ✅ | ✅ | ✅ |
| R3.2 | Ese mismo registro sigue existiendo en el día en que se creó | Must-have | ✅ | ✅ | ✅ |
| R3.3 | Si se desmarca done en el pasado, el todo vuelve a aparecer en hoy | Must-have | ✅ | ✅ | ✅ |
| R3.4 | Un arrastrado marcado done desaparece de hoy y permanece en su día de origen | Must-have | ✅ | ✅ | ✅ |
| R4 | **Reglas de mutación** | Must-have | ✅ | ❌ | ✅ |
| R4.1 | Hoy: crear, editar texto y borrar solo todos **creados hoy** | Must-have | ✅ | ❌ | ✅ |
| R4.2 | Cualquier día (hoy o pasado): marcar/desmarcar done con un click | Must-have | ✅ | ✅ | ✅ |
| R4.3 | En hoy, los arrastrados de otros días: solo toggle done (sin editar/borrar texto) | Must-have | ✅ | ✅ | ✅ |
| R4.4 | En días pasados: texto no editable (sin crear/editar/borrar) | Must-have | ✅ | ✅ | ✅ |
| R4.5 | Borrado duro sin papelera ni undo (solo aplicables a creados hoy) | Must-have | ✅ | ✅ | ✅ |
| R5 | **Navegación temporal** | Must-have | ✅ | ✅ | ✅ |
| R5.1 | Ver los todos de un día pasado concreto con saltos fáciles (−1 día, −1 semana, −2 semanas) | Must-have | ✅ | ✅ | ✅ |
| R5.2 | Controles: flechas día a día, saltos −7/−14, botón “Hoy”; sin navegar a fechas futuras | Must-have | ✅ | ✅ | ✅ |
| R5.3 | Día pasado sin todos creados ese día muestra estado vacío claro | Must-have | ✅ | ✅ | ✅ |
| R6 | **Presentación en hoy** | Must-have | ✅ | ✅ | ✅ |
| R6.1 | En hoy, separar visualmente “Pendientes” (arrastrados + fecha origen) y “Hoy” (creados hoy) | Must-have | ✅ | ✅ | ✅ |
| R6.2 | Dentro de cada grupo: append (más nuevos abajo); done al final del grupo | Must-have | ✅ | ✅ | ✅ |
| R6.3 | Creados hoy ya done siguen visibles tachados en el grupo “Hoy” | Must-have | ✅ | ✅ | ✅ |
| R6.4 | UI en español | Must-have | ✅ | ✅ | ✅ |
| R6.5 | Look & feel alineado a Soft Pastel Productivity (`visual-style-reference.md`) | Nice-to-have | ✅ | ✅ | ✅ |
| R7 | **Persistencia y entorno** | Must-have | ✅ | ❌ | ❌ |
| R7.1 | Estado sobrevive refresh y es online-only (sin offline MVP) | Must-have | ✅ | ✅ | ❌ |
| R7.2 | Auth + DB + deploy listos para OAuth real (Better Auth + Neon + Vercel) | Must-have | ✅ | ❌ | ❌ |
| R7.3 | Verificación MVP: `bun run lint`, `bun run build`, checklist manual en browser (sin suite de tests automatizados) | Must-have | ✅ | ❌ | ✅ |
| R8 | **Fuera de alcance MVP** | Out | ✅ | ✅ | ✅ |
| R8.1 | Colaboración multi-usuario, notificaciones, recurrencia | Out | ✅ | ✅ | ✅ |
| R8.2 | App móvil nativa, calendario de mes completo, tags/prioridades | Out | ✅ | ✅ | ✅ |
| R8.3 | Datepicker, papelera, multi-timezone edge cases | Out | ✅ | ✅ | ✅ |

**Notes:**
- 🟡 **A** passes all Must-have / Core after spikes cleared A1 / A3.1 / A5.1 flags.
- **B** fails R0/R1/R1.x/R4/R4.1/R7/R7.2 (Clerk+Supabase ≠ R7.2; remaining ⚠️ on B).
- **C** fails R0/R1/R1.x, R7.1, R7.2.

**Spikes (answered):**
- [spike-a1-auth.md](./spike-a1-auth.md) — A1
- [spike-a3-timezone.md](./spike-a3-timezone.md) — A3.1
- [spike-a5-ship.md](./spike-a5-ship.md) — A5.1

**Slices:** [slices.md](./slices.md) — V1…V8 (vertical implementation order)

---

## Detail A: Breadboard

Diseñado desde parts A1–A4 (A5 ship queda fuera del breadboard de producto). CURRENT aporta solo el shell Next App Router.

### Places

| # | Place | Description |
|---|-------|-------------|
| P1 | Login | Unauthenticated; GitHub/Google sign-in |
| P2 | Day Journal | Authenticated single page `/`; day via `?day=`; today vs past = local state (same chrome) |
| P2.1 | Day chrome | Nav temporal + user/logout |
| P2.2 | Today lists | Grupos Pendientes + Hoy (cuando `day === today`) |
| P2.3 | Past list | Lista del día seleccionado (cuando `day < today`) |
| P3 | Backend | Better Auth handlers + Neon Postgres + server actions |

### UI Affordances

| # | Place | Component | Affordance | Control | Wires Out | Returns To |
|---|-------|-----------|------------|---------|-----------|------------|
| U1 | P1 | login | botón “Continuar con GitHub” | click | → N1 | — |
| U2 | P1 | login | botón “Continuar con Google” | click | → N2 | — |
| U3 | P2.1 | day-chrome | etiqueta día seleccionado (`YYYY-MM-DD` / copy ES) | render | — | — |
| U4 | P2.1 | day-chrome | flecha día anterior (−1) | click | → N10 | — |
| U5 | P2.1 | day-chrome | flecha día siguiente (+1; disabled si hoy) | click | → N11 | — |
| U6 | P2.1 | day-chrome | salto “−1 semana” | click | → N12 | — |
| U7 | P2.1 | day-chrome | salto “−2 semanas” | click | → N13 | — |
| U8 | P2.1 | day-chrome | botón “Hoy” | click | → N14 | — |
| U9 | P2.1 | day-chrome | nombre/avatar usuario | render | — | — |
| U10 | P2.1 | day-chrome | botón “Cerrar sesión” | click | → N3 | — |
| U11 | P2.2 | today-view | sección “Pendientes” (arrastrados + fecha origen) | render | — | — |
| U12 | P2.2 | today-view | fila pendiente (texto + fecha origen; no edit) | click | → N22 | — |
| U13 | P2.2 | today-view | sección “Hoy” | render | — | — |
| U14 | P2.2 | today-view | input “Nuevo todo” | type | — | — |
| U15 | P2.2 | today-view | submit crear (Enter / botón) | click | → N20 | — |
| U16 | P2.2 | today-view | fila de hoy (texto editable) | click / edit | → N21 o → N22 | — |
| U17 | P2.2 | today-view | borrar todo de hoy | click | → N23 | — |
| U18 | P2.2 | today-view | fila done tachada (grupo Hoy) | render / click | → N22 | — |
| U19 | P2.3 | past-view | lista del día (`createdOn = day`) | render | — | — |
| U20 | P2.3 | past-view | fila pasado (texto read-only) | click | → N22 | — |
| U21 | P2.3 | past-view | empty state “Nada creado este día” | render | — | — |
| U22 | P2 | day-journal | redirect gate (si no sesión → P1) | render | → P1 | — |

### Code Affordances

| # | Place | Component | Affordance | Control | Wires Out | Returns To |
|---|-------|-----------|------------|---------|-----------|------------|
| N1 | P3 | better-auth | `signIn.social({ provider: "github" })` | call | → S2, → P2 | — |
| N2 | P3 | better-auth | `signIn.social({ provider: "google" })` | call | → S2, → P2 | — |
| N3 | P3 | better-auth | `signOut()` | call | → S2, → P1 | — |
| N4 | P3 | better-auth | `getSession()` / middleware session | call | — | → N5, → U9, → U22 |
| N5 | P2 | day-journal | `loadDayPage(day, today)` | call | → N6 o → N7 | → U3 |
| N6 | P3 | todos | `listTodayQueue(userId, today)` — `createdOn = today` OR (`done = false` AND `createdOn < today`) | call | → S1 | → N8, → N9 |
| N7 | P3 | todos | `listDay(userId, day)` — `createdOn = day` | call | → S1 | → U19 o → U21 |
| N8 | P2.2 | today-view | `splitPending(rows)` — `createdOn < today && !done` | call | — | → U11, → U12 |
| N9 | P2.2 | today-view | `splitToday(rows)` — `createdOn = today`; sort append; done al final | call | — | → U13, → U16, → U18 |
| N10 | P2 | day-nav | `shiftDay(-1)` | call | → S3, → N5 | — |
| N11 | P2 | day-nav | `shiftDay(+1)` si `day < today` | call | → S3, → N5 | — |
| N12 | P2 | day-nav | `shiftDay(-7)` | call | → S3, → N5 | — |
| N13 | P2 | day-nav | `shiftDay(-14)` | call | → S3, → N5 | — |
| N14 | P2 | day-nav | `goToday()` | call | → S3, → N5 | — |
| N15 | P2 | day-nav | `resolveTodayCivilDate(timeZone)` | call | → S4 | → N5, → N20 |
| N20 | P3 | todos | `createTodo({ text, createdOn: today })` — reject si day ≠ today | call | → S1, → N5 | — |
| N21 | P3 | todos | `updateTodoText(id, text)` — reject si `createdOn ≠ today` | call | → S1, → N5 | — |
| N22 | P3 | todos | `toggleTodoDone(id)` — owner any day | call | → S1, → N5 | — |
| N23 | P3 | todos | `deleteTodo(id)` — hard delete; reject si `createdOn ≠ today` | call | → S1, → N5 | — |

### Data Stores

| # | Place | Store | Description |
|---|-------|-------|-------------|
| S1 | P3 | `todos` (Neon) | id, userId, text, done, createdOn (DATE), createdAt |
| S2 | P3 | Better Auth session/user/account | Sesión OAuth; isolation por userId |
| S3 | P2 | Browser URL `?day=` | Día seleccionado; sobrevive refresh / back |
| S4 | P2 | Client civil `today` + IANA TZ | “Hoy” del usuario; alimenta create + nav disable |

### Wiring notes (flows)

1. **Auth:** U1/U2 → N1/N2 → S2 → P2; U10 → N3 → P1; N4 feeds U9 + U22.
2. **Nav:** U4–U8 → N10–N14 → S3 → N5 → N6/N7 → UI lists.
3. **Today data:** N6 → N8/N9 → U11–U18; create U15 → N20 (uses S4) → S1 → reload.
4. **Done anywhere:** U12/U16/U18/U20 → N22 → S1 → N5 (pending leave/reenter today vía N6/N8).
5. **Past:** N7 → U19/U20/U21; no U14–U17.

### Mermaid

```mermaid
flowchart TB
  subgraph P1["P1: Login"]
    U1["U1: GitHub"]
    U2["U2: Google"]
  end

  subgraph P2["P2: Day Journal"]
    subgraph P2_1["P2.1: Day chrome"]
      U3["U3: day label"]
      U4["U4: -1d"]
      U5["U5: +1d"]
      U6["U6: -7d"]
      U7["U7: -14d"]
      U8["U8: Hoy"]
      U9["U9: user"]
      U10["U10: logout"]
    end
    subgraph P2_2["P2.2: Today lists"]
      U11["U11: Pendientes"]
      U12["U12: pending row"]
      U14["U14: new input"]
      U15["U15: create"]
      U16["U16: today row"]
      U17["U17: delete"]
      U18["U18: done row"]
    end
    subgraph P2_3["P2.3: Past list"]
      U19["U19: day list"]
      U20["U20: past row"]
      U21["U21: empty"]
    end
    N5["N5: loadDayPage"]
    N8["N8: splitPending"]
    N9["N9: splitToday"]
    N10["N10: -1"]
    N14["N14: goToday"]
    N15["N15: resolveToday"]
    S3["S3: URL ?day="]
    S4["S4: today+TZ"]
  end

  subgraph P3["P3: Backend"]
    N1["N1: GitHub OAuth"]
    N2["N2: Google OAuth"]
    N3["N3: signOut"]
    N4["N4: getSession"]
    N6["N6: listTodayQueue"]
    N7["N7: listDay"]
    N20["N20: createTodo"]
    N21["N21: updateText"]
    N22["N22: toggleDone"]
    N23["N23: deleteTodo"]
    S1["S1: todos"]
    S2["S2: session"]
  end

  U1 --> N1
  U2 --> N2
  N1 --> S2
  N2 --> S2
  N1 --> P2
  N2 --> P2
  U10 --> N3
  N3 --> P1
  N4 -.-> U9
  N4 -.-> U22["U22: gate"]
  U22 --> P1

  U4 --> N10
  U8 --> N14
  N10 --> S3
  N14 --> S3
  S3 --> N5
  N15 --> S4
  S4 -.-> N5
  N5 --> N6
  N5 --> N7
  N6 --> S1
  N7 --> S1
  N6 -.-> N8
  N6 -.-> N9
  N8 -.-> U11
  N8 -.-> U12
  N9 -.-> U16
  N9 -.-> U18
  N7 -.-> U19
  N7 -.-> U21

  U15 --> N20
  U16 --> N21
  U12 --> N22
  U20 --> N22
  U17 --> N23
  N20 --> S1
  N21 --> S1
  N22 --> S1
  N23 --> S1
  N20 --> N5
  N22 --> N5

  classDef ui fill:#ffb6c1,stroke:#d87093,color:#000
  classDef nonui fill:#d3d3d3,stroke:#808080,color:#000
  classDef store fill:#e6e6fa,stroke:#9370db,color:#000
  class U1,U2,U3,U4,U5,U6,U7,U8,U9,U10,U11,U12,U14,U15,U16,U17,U18,U19,U20,U21,U22 ui
  class N1,N2,N3,N4,N5,N6,N7,N8,N9,N10,N14,N15,N20,N21,N22,N23 nonui
  class S1,S2,S3,S4 store
```

### Completeness checks

| Check | Result |
|-------|--------|
| Every display U has a data source | ✅ via N4/N5/N6/N7/N8/N9 → Us |
| Every N has Wires Out or Returns To | ✅ |
| Mutation rules encoded | ✅ N20–N23 reject paths |
| Today queue vs day list | ✅ N6 vs N7 |
| Flags | ✅ cleared via spikes A1 / A3.1 / A5.1 |
