# Cómo trabajamos (versión ligera)

Golden Frijoles, la parte pequeña: un roadmap en Markdown y un tablero generado. El resto del kit es opcional y queda apagado hasta que lo pidamos.

## El flujo

1. **Idea** → `00-ideas/seeds/<slug>.md` con `status: raw` y un párrafo `## Problem`.
2. **Financiarla** → una fila en `bets/wave-YYYY-MM.md`, se crea `<NN-area>/<slug>/README.md` (frontmatter abajo y un párrafo `## Why`) y los `sprint-N.md`, y se pone en la seed `epic:` y `status: scaffolded`.
3. **Construir** → un sprint a la vez; una historia se marca con ✅ en su encabezado (`### ✅ S1.2`); el `**Status:**` del sprint pasa por 🏗 In progress, 🟦 In review y ✅ Shipped.
4. **Terminado significa producción:** en `main`, desplegado en Cloudflare (`npx wrangler@4 deploy`, ver README), verificado en la URL pública con un smoke en navegador y cerrado aquí con `status: shipped`.
5. **Sincronizar** después de cualquier cambio al roadmap:
   ```
   npx -y @golden-frijoles/kit@1.17.6 build-order   # regenera 00-ideas/BUILD-ORDER.md
   ```
   Espejo en Notion: apagado por ahora. Si se quiere, pídele a Claude «sincroniza el roadmap con Notion».

## Frontmatter de epic

```yaml
---
status: scaffolded        # scaffolded | in-progress | shipped | archived  (el tablero lee esto)
phase: Shaping            # Shaping | Building | Verifying | Shipped (para humanos)
slug: sigue-el-dinero
title: "Sigue el dinero: el zoom"
area: Sigue el dinero
type: feature             # feature | spike | bug | chore
sprints_total: 2
stories_total: 8
underwritten_by: wave-2026-11   # obligatorio mientras no se entregue
build_order: 3            # una sola secuencia global
---
```

## Reglas

- El Markdown es la verdad.
- **Diseño primero, en local:** todo prototipo, maqueta o interactivo es un archivo en `docs/diseno/` que se abre con doble clic (D1). Se valida con un render headless antes de darlo por bueno.
- **Plataforma primero:** si una historia necesita una fuente de datos nueva, primero va el conector de Cifra (`../matadero/cifra`), luego la pantalla (D2).
- **Las cifras salen de los datos.** Ninguna historia acepta un número escrito por un modelo.
- **Canon:** las historias enlazan a `docs/DISENO.md`, `VOZ.md` y `UX.md` en vez de repetirlos. Si una historia contradice el canon, se cambia el canon primero.
- Las lecciones que cambian cómo trabajamos van en `LEARNINGS.md`, una línea cada una.
