# Learnings

Una línea por lección que debe cambiar cómo trabajamos, la más nueva arriba. Se lee al empezar una sesión de construcción.

- 2026-11-22 · «Tinta de fondo + texto lima» se invierte en modo oscuro y queda ilegible: esos bloques usan negro fijo (#121210), no `var(--tinta)`.
- 2026-11-22 · Los nombres de estados cambian entre fuentes («Estado de México», «Mexico», «Coahuila de Zaragoza»): normalizar sin acentos y sin «estado de» antes de cruzar.
- 2026-11-22 · Un SVG escalado por viewBox agranda también su texto: las gráficas toman su ancho real del contenedor.

- 2026-11-22 · Las páginas de diseño locales que se abren con `file://` no pueden hacer `fetch` de JSON: los datos van en un `<script src>` (ver `docs/diseno/datos.js`).
- 2026-11-22 · Codrops (tympanus.net) rechaza clientes automatizados; las referencias de ahí se guardan como captura en `references/`.
- 2026-11-22 · Bastardica no es una tipografía: es una herramienta para cruzar glifos de dos fuentes; el resultado hereda las licencias de las fuentes de origen.
