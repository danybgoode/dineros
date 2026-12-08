# Ideas

- `BUILD-ORDER.md`: el tablero generado (`npx -y @golden-frijoles/kit@1.17.6 build-order`). No se edita a mano.
- `seeds/`: un archivo por idea. `audits/`: hallazgos de referencia, no seeds.

## Frontmatter de seed

```yaml
---
title: "Mi lugar: estado y municipio"
slug: mi-lugar-municipios         # igual al nombre del archivo
status: raw                       # raw | ready | queued | scaffolded | in-progress | shipped | archived
area: "04"                        # número de área de Roadmap/README.md
type: feature                     # feature | spike | chore | epic
appetite: null                    # S | M | L; obligatorio antes de `queued`
underwritten_by: null             # la wave que la pagó
risk: low                         # low | high
epic: null                        # carpeta del epic cuando se financia
build_order: null
updated: 2026-11-22
---
```

Luego un párrafo `## Problem`: qué es y por qué importa. Cuando se financia, se pone `epic:` y `status: scaffolded`; desde ahí el README del epic manda sobre el estado.
