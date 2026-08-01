# Goal

En el repo `todo`, entregar una app Next.js de una sola página donde el usuario inicia sesión con GitHub o Google, ve los todos del día seleccionado, crea/edita/borra solo en **hoy**, marca/desmarca **done** con un click en cualquier día (incluido el pasado), navega fácil al pasado (día anterior y saltos de 1 y 2 semanas) con el **texto** de días pasados en solo lectura, y se verifica con `bun run lint`, `bun run build` y un checklist manual en browser: OAuth, CRUD de hoy, toggle done, past text read-only, navegación −1/−7/−14 días.

## Scope

**In**

- Auth con GitHub o Google
- Todos asociados a una fecha, una página, un día a la vez
- Hoy: crear, editar, borrar
- Cualquier día: marcar/desmarcar done con un click
- Pasado: texto no editable (sin crear/editar/borrar)
- Navegación rápida: día anterior, −1 semana, −2 semanas
- Persistencia por usuario

**Out**

- Colaboración multi-usuario
- Notificaciones
- Recurrencia
- App móvil nativa
- Calendario de mes completo
- Tags / prioridades

## Stop and ask

- Si falta decidir el provider concreto de auth o la DB para el entorno local
- Si “solo lectura” del pasado entra en conflicto con algún flujo nuevo de done
